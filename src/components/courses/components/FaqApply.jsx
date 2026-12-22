"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { WA_PHONE } from "../data";
import { academyApi } from "@/lib/academy/api";
import {
  APPLY_LIMITS,
  canApplyAgainToday,
  checkApplyLimit,
  rememberApply,
} from "../applyLimit";
import { useAcademyText, useCourseText } from "../i18n";
import ExperienceSelect from "./ExperienceSelect";
import PlusIcon from "./PlusIcon";
import Watermark from "./Watermark";

// Если в переводе каких-то строк ещё нет — берём эти (русские)
const DEFAULTS = {
  submit: "Отправить заявку",
  sending: "Отправляем…",
  sentTitle: "Заявка отправлена!",
  sentText: "Спасибо! Менеджер свяжется с вами в течение рабочего дня.",
  errSend:
    "Не удалось отправить заявку. Попробуйте ещё раз или напишите нам в WhatsApp.",
  errTooMany:
    "Слишком много заявок. Попробуйте через 10 минут или напишите нам в WhatsApp.",
  waFallback: "Написать в WhatsApp",
  again: "Отправить ещё одну заявку",
  errNameLetters: "Имя должно содержать буквы",
  errWait: "Подождите {min} мин. перед следующей заявкой.",
  errDuplicate:
    "Заявка с этим номером уже отправлена — менеджер скоро свяжется с вами.",
  errDaily:
    "Сегодня вы уже отправили несколько заявок. Менеджер свяжется с вами, или напишите нам в WhatsApp.",
};

const NAME_MAX = 60;
const PHONE_MAX = 20;

export default function FaqApply() {
  const T = useCourseText();
  const { i18n } = useTranslation();
  const A = { ...DEFAULTS, ...T.apply };
  // Вопросы и варианты «Ваш опыт» — из админки; пока их нет, встроенные
  const academy = useAcademyText();
  // Скрытые в админке вопросы не приходят; встроенные — только без ответа бэка
  const faqItems = academy ? academy.faq : T.faq.items;
  const levels = academy?.options.length ? academy.options : A.levels;
  const levelValues = academy?.options.length ? academy.optionValues : A.levels;
  // Открытые вопросы (первый открыт сразу)
  const [openFaq, setOpenFaq] = useState([0]);
  const toggleFaq = (i) =>
    setOpenFaq((prev) =>
      prev.includes(i) ? prev.filter((k) => k !== i) : [...prev, i],
    );
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const [levelIndex, setLevelIndex] = useState(0);
  const trapRef = useRef(null);
  const [errors, setErrors] = useState({ n: "", p: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [sendError, setSendError] = useState("");
  const [waHref, setWaHref] = useState("");
  const [canAgain, setCanAgain] = useState(true);
  const shownAt = useRef(0);

  // Время появления формы: слишком быстрая отправка — признак бота
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  const validate = () => {
    const n = nameRef.current.value.trim();
    const p = phoneRef.current.value.trim();
    const digits = p.replace(/\D/g, "");
    return {
      n: n.length < 2 ? A.errName : /\p{L}/u.test(n) ? "" : A.errNameLetters,
      p: !p
        ? A.errPhone
        : digits.length < 9 || digits.length > 15
          ? A.errPhoneShort
          : /[^\d\s+()-]/.test(p)
            ? A.errPhoneShort
            : "",
      values: { n, p },
    };
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const { n, p, values } = validate();
    setErrors({ n, p });
    if (n || p) {
      (n ? nameRef : phoneRef).current.focus();
      return;
    }
    const index = levelIndex < levels.length ? levelIndex : 0;
    const level = levels[index] || levels[0] || "";

    // Запасной вариант — ссылка в WhatsApp с готовым текстом (если автоматическая отправка не сработает)
    const text = `${A.wa.intro}\n${A.wa.name}: ${values.n}\n${A.wa.phone}: ${values.p}\n${A.wa.level}: ${level}`;
    setWaHref(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`);

    // Ловушка заполнена — это бот: показываем «отправлено», но ничего не шлём
    const trap = trapRef.current?.value || "";
    if (trap) {
      setCanAgain(false);
      setStatus("sent");
      return;
    }

    const limit = checkApplyLimit(values.p);
    if (limit) {
      setSendError(
        limit.reason === "cooldown"
          ? A.errWait.replace("{min}", limit.minutes)
          : limit.reason === "duplicate"
            ? A.errDuplicate
            : A.errDaily,
      );
      setStatus("error");
      return;
    }

    setStatus("sending");
    setSendError("");
    try {
      // Слишком быструю отправку (типично для ботов) придерживаем до нужного времени
      const early = APPLY_LIMITS.minFillMs - (Date.now() - shownAt.current);
      if (early > 0) await new Promise((r) => setTimeout(r, early));
      // Заявка уходит в админку «Академия: заявки» и на почту
      await academyApi.apply({
        name: values.n,
        phone: values.p,
        experience: levelValues[index] || level,
        website: trap, // ловушка для ботов
      });
      rememberApply(values.p);
      setCanAgain(canApplyAgainToday());
      setStatus("sent");
    } catch (error) {
      const code = error?.response?.status;
      const data = error?.response?.data || {};
      if (code === 400 && (data.name || data.phone)) {
        // Сообщения бэка — на русском, на других языках показываем свои
        const isRu = (
          i18n.resolvedLanguage ||
          i18n.language ||
          "ru"
        ).startsWith("ru");
        const msg = (field, fallback) =>
          data[field] ? (isRu && [].concat(data[field])[0]) || fallback : "";
        const fieldErrors = {
          n: msg("name", A.errName),
          p: msg("phone", A.errPhone),
        };
        setErrors(fieldErrors);
        (fieldErrors.n ? nameRef : phoneRef).current?.focus();
        setStatus("idle");
        return;
      }
      setSendError(code === 429 ? A.errTooMany : A.errSend);
      setStatus("error");
    }
  };

  // Убираем ошибку, как только человек начал исправлять поле
  const clearError = (key) => () =>
    errors[key] && setErrors((prev) => ({ ...prev, [key]: "" }));

  const again = () => {
    setStatus("idle");
    setSendError("");
  };

  return (
    <section className="wm-host grey" id="faq">
      <Watermark area="faq" />
      <div className="wrap">
        <div className="head-c rv rv-blur">
          <span className="eyebrow">{T.faq.eyebrow}</span>
          <h2>{T.faq.title}</h2>
        </div>
        <div className={`ff${faqItems.length ? "" : " solo"}`}>
          {faqItems.length > 0 && (
            <div className="faq rv">
              {faqItems.map(([q, a], i) => {
                const isOpen = openFaq.includes(i);
                return (
                  <div key={i} className={`faq-item${isOpen ? " open" : ""}`}>
                    <button
                      type="button"
                      className="faq-q"
                      id={`fq${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`fa${i}`}
                      onClick={() => toggleFaq(i)}
                    >
                      <span>{q}</span>
                      <PlusIcon className="faq-ic" />
                    </button>
                    <div
                      className="faq-a"
                      id={`fa${i}`}
                      role="region"
                      aria-labelledby={`fq${i}`}
                    >
                      <div className="faq-in">
                        <p>{a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <aside className="apply rv" id="apply">
            {status !== "sent" ? (
              <>
                <h3>{A.title}</h3>
                <p>{A.text}</p>
                <form
                  id="f"
                  noValidate
                  onSubmit={onSubmit}
                  aria-busy={status === "sending"}
                >
                  {/* Ловушка для спам-ботов: людям не видна */}
                  <input
                    ref={trapRef}
                    name="bt_hp_note"
                    type="text"
                    tabIndex={-1}
                    autoComplete="new-password"
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "-9999px",
                      width: 1,
                      height: 1,
                      opacity: 0,
                    }}
                  />
                  <label htmlFor="n">
                    {A.name}
                    <input
                      id="n"
                      ref={nameRef}
                      autoComplete="name"
                      maxLength={NAME_MAX}
                      placeholder={A.namePh}
                      aria-invalid={!!errors.n}
                      onInput={clearError("n")}
                    />
                    {errors.n && <span className="err">{errors.n}</span>}
                  </label>
                  <label htmlFor="ph">
                    {A.phone}
                    <input
                      id="ph"
                      ref={phoneRef}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={PHONE_MAX}
                      placeholder="+996 ___ ___ ___"
                      aria-invalid={!!errors.p}
                      onInput={clearError("p")}
                    />
                    {errors.p && <span className="err">{errors.p}</span>}
                  </label>
                  <div className="xp-field">
                    <label htmlFor="lv">{A.level}</label>
                    <ExperienceSelect
                      id="lv"
                      label={A.level}
                      options={levels}
                      value={levelIndex < levels.length ? levelIndex : 0}
                      onChange={setLevelIndex}
                    />
                  </div>
                  <button
                    className="btn btn-brand"
                    type="submit"
                    disabled={status === "sending"}
                    style={
                      status === "sending"
                        ? { opacity: 0.75, cursor: "wait" }
                        : undefined
                    }
                  >
                    {status === "sending" ? A.sending : A.submit}
                  </button>
                  {status === "error" && (
                    <div role="alert" style={{ display: "grid", gap: 10 }}>
                      <span className="err" style={{ fontSize: 14 }}>
                        {sendError}
                      </span>
                      <a
                        className="btn btn-ghost"
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#fff" }}
                      >
                        {A.waFallback}
                      </a>
                    </div>
                  )}
                  <span className="small">
                    {A.consent[0]}
                    <Link href="/privacy/">{A.consent[1]}</Link>
                    {A.consent[2]}
                  </span>
                </form>
              </>
            ) : (
              <div className="done" id="done" role="status">
                <span className="done-ic" aria-hidden="true">
                  ✓
                </span>
                <h3>{A.sentTitle}</h3>
                <p>{A.sentText}</p>
                <p>
                  {A.call}{" "}
                  <a className="tel" href="tel:+996 505 406 805">
                    +996 505 406 805
                  </a>
                </p>
                {canAgain && (
                  <button type="button" className="again" onClick={again}>
                    {A.again}
                  </button>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
