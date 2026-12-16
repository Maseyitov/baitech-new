"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff, Loader2, Search, Star } from "lucide-react";
import { productApi } from "@/lib/products/api/useProducts";
import {
  RECO_HIDDEN,
  RECO_HOME_LIMIT,
  RECO_NORMAL,
  RECO_TOP,
  recoApi,
} from "@/lib/reco/api";
import { useRecoActions, useRecoModeOf } from "@/lib/reco/hooks";
import styles from "./RecoTab.module.scss";

// Разделы главной — как в HomeContent (по корневой категории)
const SECTION_MATCHERS = {
  video: ["видеонаблюд", "камер", "video surveillance", "cctv", "видеокөз"],
  pc: ["компьютер", "комплектующ", "pc component", "hardware", "компьютердик"],
};

const toList = (data) =>
  Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : [];

const rootKeyOf = (name) => {
  const n = String(name || "").toLowerCase();
  return Object.keys(SECTION_MATCHERS).find((key) =>
    SECTION_MATCHERS[key].some((word) => n.includes(word)),
  );
};

// Название категории (как в админском списке) → раздел главной
const buildSectionByName = (categories) => {
  const roots = categories.filter((c) => c?.parent == null);
  const chosen = {};
  for (const root of roots) {
    const key = rootKeyOf(root?.name);
    if (key && !chosen[key]) chosen[key] = root;
  }
  const map = new Map();
  const walk = (node, key) => {
    if (!node) return;
    if (node.name && !map.has(node.name)) map.set(node.name, key);
    for (const child of node.subcategories || []) walk(child, key);
  };
  for (const [key, root] of Object.entries(chosen)) walk(root, key);
  return map;
};

// Порядок как у блока «Рекомендуем»: в наличии → свежие отметки выше
const byHomeOrder = (a, b) =>
  (b.is_available === true) - (a.is_available === true) ||
  String(b.marked_at || "").localeCompare(String(a.marked_at || ""));

const COLLAPSE_MS = 260;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const priceText = (price) => {
  const n = Number(price);
  return Number.isFinite(n) && n > 0 ? `${n.toLocaleString("ru-RU")} сом` : "—";
};

const dateText = (value, t) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const now = new Date();
  const time = d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  if (d.toDateString() === now.toDateString())
    return t("reco.today", { time, defaultValue: "сегодня, {{time}}" });
  return d.toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
};

function Check({ checked, onChange, label, indeterminate }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = !!indeterminate;
  }, [indeterminate]);
  return (
    <input
      ref={ref}
      type="checkbox"
      className={styles.check}
      checked={checked}
      onChange={onChange}
      aria-label={label}
    />
  );
}

function Thumb({ src, alt }) {
  return (
    <span className={styles.img}>
      {src ? <Image src={src} alt={alt || ""} width={56} height={56} /> : null}
    </span>
  );
}

export default function RecoTab() {
  const { t } = useTranslation();
  const [tab, setTab] = useState("video");
  const [selected, setSelected] = useState(() => new Set());
  const [busy, setBusy] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [leaving, setLeaving] = useState(() => new Set());
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const { setMode, setMany } = useRecoActions();
  const modeOf = useRecoModeOf();

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: productApi.getCategories,
    select: toList,
  });
  const top = useQuery({
    queryKey: ["reco", "list", RECO_TOP],
    queryFn: () => recoApi.listAll(RECO_TOP),
    staleTime: 30 * 1000,
  });
  const hidden = useQuery({
    queryKey: ["reco", "list", RECO_HIDDEN],
    queryFn: () => recoApi.listAll(RECO_HIDDEN),
    staleTime: 30 * 1000,
  });

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const found = useQuery({
    queryKey: ["reco", "search", debounced],
    queryFn: () => recoApi.list({ mode: "all", q: debounced, pageSize: 8 }),
    enabled: tab === "hidden" && debounced.length >= 2,
    select: toList,
    staleTime: 30 * 1000,
  });

  const sectionByName = useMemo(() => buildSectionByName(categories), [categories]);

  const groups = useMemo(() => {
    const res = { video: [], pc: [], other: [] };
    for (const row of top.data || []) {
      if (modeOf(row.id, row.mode) !== RECO_TOP) continue;
      const key = sectionByName.get(row.category) || "other";
      res[key].push(row);
    }
    for (const key of Object.keys(res)) res[key].sort(byHomeOrder);
    return res;
  }, [top.data, sectionByName, modeOf]);

  const hiddenRows = useMemo(
    () =>
      (hidden.data || [])
        .filter((row) => modeOf(row.id, row.mode) === RECO_HIDDEN)
        .sort((a, b) => String(b.marked_at || "").localeCompare(String(a.marked_at || ""))),
    [hidden.data, modeOf],
  );

  const tabs = [
    { id: "video", label: t("navbar.videoSurveillance", { defaultValue: "Видеонаблюдение" }), short: t("reco.shortVideo", { defaultValue: "Видео" }), count: groups.video.length },
    { id: "pc", label: t("navbar.pcComponents", { defaultValue: "Комплектующие ПК" }), short: t("reco.shortPc", { defaultValue: "ПК" }), count: groups.pc.length },
    ...(groups.other.length
      ? [{ id: "other", label: t("reco.other", { defaultValue: "Другие" }), short: t("reco.other", { defaultValue: "Другие" }), count: groups.other.length }]
      : []),
    { id: "hidden", label: t("reco.hiddenTab", { defaultValue: "Скрытые" }), short: t("reco.hiddenTab", { defaultValue: "Скрытые" }), count: hiddenRows.length, danger: true },
  ];
  const activeTab = tabs.some((x) => x.id === tab) ? tab : "video";
  const isHiddenTab = activeTab === "hidden";
  const rows = isHiddenTab ? hiddenRows : groups[activeTab] || [];
  const loading = isHiddenTab ? hidden.isLoading : top.isLoading;
  const failed = isHiddenTab ? hidden.isError : top.isError;

  const visibleIds = rows.map((r) => r.id);
  const picked = visibleIds.filter((id) => selected.has(id));
  const allPicked = picked.length > 0 && picked.length === visibleIds.length;

  const switchTab = (id) => {
    setTab(id);
    setSelected(new Set());
  };

  const toggle = (id) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleAll = () =>
    setSelected(allPicked ? new Set() : new Set(visibleIds));

  const markLeaving = (ids, on) =>
    setLeaving((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => (on ? next.add(id) : next.delete(id)));
      return next;
    });

  // Строка плавно схлопывается, потом товар уходит из списка
  const releaseOne = async (row) => {
    setBusyId(row.id);
    markLeaving([row.id], true);
    await wait(COLLAPSE_MS);
    await setMode(row.id, RECO_NORMAL, row.mode);
    markLeaving([row.id], false);
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(row.id);
      return next;
    });
    setBusyId(null);
  };

  const releasePicked = async () => {
    if (!picked.length) return;
    setBusy(true);
    const ids = [...picked];
    markLeaving(ids, true);
    await wait(COLLAPSE_MS);
    const ok = await setMany(ids, RECO_NORMAL);
    markLeaving(ids, false);
    if (ok) setSelected(new Set());
    setBusy(false);
  };

  const hideOne = async (row) => {
    setBusyId(row.id);
    await setMode(row.id, RECO_HIDDEN, row.mode);
    setBusyId(null);
  };

  const sectionNote =
    activeTab === "other"
      ? t("reco.otherNote", {
          defaultValue: "Эти товары не входят ни в «Видеонаблюдение», ни в «Комплектующие ПК» — на главной их не видно. Они показываются первыми в своих категориях каталога.",
        })
      : null;

  return (
    <div className={styles.tab}>
      <div className={styles.switch} role="tablist">
        {tabs.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={activeTab === x.id}
            className={`${styles.switchBtn} ${activeTab === x.id ? (x.danger ? styles.switchDanger : styles.switchOn) : ""}`}
            onClick={() => switchTab(x.id)}
          >
            {x.danger ? <EyeOff size={16} /> : null}
            <span className={styles.full}>{x.label}</span>
            <span className={styles.short}>{x.short}</span>
            <b className={styles.count}>{x.count}</b>
          </button>
        ))}
      </div>

      <div className={styles.body} key={activeTab}>
        {isHiddenTab ? (
          <>
            <div className={styles.note}>
              <EyeOff size={18} />
              <p>
                <b>{t("reco.hiddenNoteTitle", { defaultValue: "Скрытые товары не видны в каталоге, на главной и в поиске." })}</b>{" "}
                {t("reco.hiddenNoteText", { defaultValue: "Найти их можно только по точному артикулу. Вернуть на сайт — кнопкой «Вернуть»." })}
              </p>
            </div>
            <label className={styles.search}>
              <Search size={17} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("reco.searchToHide", { defaultValue: "Найти товар, чтобы скрыть: название, артикул, модель" })}
              />
              {found.isFetching ? <Loader2 size={16} className={styles.spin} /> : null}
            </label>
            {debounced.length >= 2 && !found.isLoading ? (
              <div className={styles.drop}>
                {(found.data || []).length ? (
                  found.data.map((row) => {
                    const mode = modeOf(row.id, row.mode);
                    const isHidden = mode === RECO_HIDDEN;
                    return (
                      <div key={row.id} className={styles.found}>
                        <Thumb src={row.image} alt={row.name} />
                        <div className={styles.name}>
                          <Link href={`/productdetail/${row.id}/`}>{row.name}</Link>
                          <span>
                            {t("card.article", { defaultValue: "Артикул" })}: {row.article || "—"}
                          </span>
                        </div>
                        {isHidden ? (
                          <span className={styles.tag}>
                            <EyeOff size={14} /> {t("reco.alreadyHidden", { defaultValue: "Уже скрыт" })}
                          </span>
                        ) : (
                          <button
                            type="button"
                            className={`${styles.btn} ${styles.btnHide}`}
                            onClick={() => hideOne({ ...row, mode })}
                            disabled={busyId === row.id}
                          >
                            <EyeOff size={16} />
                            <span>{t("reco.hide", { defaultValue: "Скрыть" })}</span>
                          </button>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <p className={styles.empty}>{t("reco.nothingFound", { defaultValue: "Ничего не найдено" })}</p>
                )}
              </div>
            ) : null}
          </>
        ) : sectionNote ? (
          <div className={styles.infoNote}>{sectionNote}</div>
        ) : null}

        {loading ? (
          <div className={styles.loading}>
            <Loader2 size={20} className={styles.spin} />
            {t("profile.loading", { defaultValue: "Загрузка..." })}
          </div>
        ) : failed ? (
          <p className={styles.empty}>{t("reco.loadError", { defaultValue: "Не удалось загрузить список. Обновите страницу." })}</p>
        ) : rows.length === 0 ? (
          <p className={styles.empty}>
            {isHiddenTab
              ? t("reco.emptyHidden", { defaultValue: "Скрытых товаров нет." })
              : t("reco.emptySection", { defaultValue: "Здесь пока нет товаров. Нажмите ☆ на карточке товара на сайте, чтобы добавить его в рекомендации." })}
          </p>
        ) : (
          <>
            <div className={`${styles.bulk} ${picked.length ? styles.bulkOn : ""}`}>
              <label className={styles.bulkLabel}>
                <Check
                  checked={allPicked}
                  indeterminate={picked.length > 0 && !allPicked}
                  onChange={toggleAll}
                  label={t("reco.selectAll", { defaultValue: "Выбрать все" })}
                />
                {picked.length ? (
                  <b key={`n-${picked.length}`} className={styles.bulkText}>
                    {t("cart.selectedOf", { count: picked.length, total: rows.length, defaultValue: "Выбрано {{count}} из {{total}}" })}
                  </b>
                ) : (
                  <span key="all" className={styles.bulkText}>
                    {t("reco.selectAll", { defaultValue: "Выбрать все" })} ({rows.length})
                  </span>
                )}
              </label>
              <button
                type="button"
                className={`${styles.bulkBtn} ${isHiddenTab ? styles.bulkBack : styles.bulkRemove}`}
                onClick={releasePicked}
                disabled={!picked.length || busy}
              >
                {isHiddenTab ? <Eye size={16} /> : <Star size={16} />}
                <span>
                  {isHiddenTab
                    ? t("reco.returnShort", { defaultValue: "Вернуть" })
                    : t("reco.removeShort", { defaultValue: "Убрать" })}
                  <span className={styles.full}>
                    {" "}
                    {t("reco.picked", { defaultValue: "выбранные" })}
                  </span>
                  {picked.length ? ` (${picked.length})` : ""}
                </span>
              </button>
            </div>

            <ul className={styles.list}>
              {rows.map((row, index) => {
                const showCut =
                  !isHiddenTab && activeTab !== "other" && index === RECO_HOME_LIMIT;
                return (
                  <li
                    key={row.id}
                    className={`${styles.item} ${leaving.has(row.id) ? styles.leaving : ""}`}
                    style={{ "--i": Math.min(index, 12) }}
                  >
                    {showCut ? (
                      <div className={styles.cut}>
                        <span>
                          {t("reco.cut", {
                            count: RECO_HOME_LIMIT,
                            defaultValue: "Не видны на главной — показываются только первые {{count}}",
                          })}
                        </span>
                      </div>
                    ) : null}
                    <div
                      className={`${styles.row} ${!isHiddenTab && activeTab !== "other" && index >= RECO_HOME_LIMIT ? styles.rowOff : ""}`}
                    >
                      <Check
                        checked={selected.has(row.id)}
                        onChange={() => toggle(row.id)}
                        label={row.name}
                      />
                      {!isHiddenTab ? <span className={styles.num}>{index + 1}</span> : null}
                      <Thumb src={row.image} alt={row.name} />
                      <div className={styles.name}>
                        <Link href={`/productdetail/${row.id}/`}>{row.name}</Link>
                        <span>
                          {t("card.article", { defaultValue: "Артикул" })}: {row.article || "—"} ·{" "}
                          {isHiddenTab ? (
                            <i className={styles.bad}>
                              {t("reco.hiddenAt", { date: dateText(row.marked_at, t), defaultValue: "скрыт {{date}}" })}
                            </i>
                          ) : row.is_available ? (
                            <i className={styles.ok}>{t("reco.inStock", { defaultValue: "в наличии" })}</i>
                          ) : (
                            <i className={styles.bad}>{t("reco.outOfStock", { defaultValue: "нет в наличии" })}</i>
                          )}
                        </span>
                      </div>
                      <span className={styles.price}>{priceText(row.price)}</span>
                      <button
                        type="button"
                        className={`${styles.btn} ${isHiddenTab ? styles.btnBack : styles.btnRemove}`}
                        onClick={() => releaseOne(row)}
                        disabled={busyId === row.id || busy}
                      >
                        {isHiddenTab ? <Eye size={16} /> : <Star size={16} fill="currentColor" />}
                        <span>
                          {isHiddenTab
                            ? t("reco.returnShort", { defaultValue: "Вернуть" })
                            : t("reco.removeShort", { defaultValue: "Убрать" })}
                        </span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
