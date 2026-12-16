// Смета: строки из корзины, печать, PDF и Excel.
// Одна и та же смета используется в корзине и на странице «Сохранённые сметы».
import { getDealerPrice } from "@/lib/dealer/price";
import { getUnit } from "@/lib/cart/api/guestOrder";
import { isMeterProduct } from "@/lib/cart/units";

const toNumber = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Строка сметы из товара корзины: цена, сумма, за деньги или за баллы
export const buildRow = (item, articles = {}, meterUnit = "м") => {
  const product = item.product || {};
  const price = toNumber(getDealerPrice(product) ?? product.price ?? item.price);
  const quantity = toNumber(item.quantity);
  const bonusPrice = toNumber(product.bonus_price);
  const hasPrice = price > 0;
  // За баллы — только если цены нет, а баллы указаны
  const isBonusOnly = !hasPrice && bonusPrice > 0;
  // Нет ни цены, ни баллов — цена по запросу
  const isNoPrice = !hasPrice && !isBonusOnly;
  const sum = toNumber(item.total_price ?? price * quantity);
  // Цена из суммы сервера (скидка/дилер), чтобы «цена × кол-во = сумма»
  const serverUnitPrice = toNumber(item.unit_price);
  const unitPrice =
    serverUnitPrice > 0
      ? serverUnitPrice
      : item.total_price != null && quantity > 0
        ? Math.round((sum / quantity) * 100) / 100
        : price;
  return {
    id: item.id,
    productId: product.id ?? item.product_id ?? null,
    name: product.name || "-",
    article: product.article || item.article || articles[product.id] || "",
    // Единица — по той же проверке, что и в корзине: патчкорд с ошибочным
    // «m» с бэка в смете идёт штуками
    unit: isMeterProduct(product)
      ? meterUnit
      : /^(м|m|метр)/i.test(getUnit(product, item))
        ? ""
        : getUnit(product, item),
    quantity,
    isBonusOnly,
    isNoPrice,
    price: isBonusOnly ? bonusPrice : unitPrice,
    sum: isNoPrice ? 0 : isBonusOnly ? bonusPrice * quantity : sum,
  };
};

// Итоги сметы: деньги и баллы
export const smetaTotals = (rows) => ({
  money: rows
    .filter((r) => !r.isBonusOnly && !r.isNoPrice)
    .reduce((s, r) => s + r.sum, 0),
  bonus: rows.filter((r) => r.isBonusOnly).reduce((s, r) => s + r.sum, 0),
});

// Сколько пустых строк в разделе «Услуги» (заполняются вручную)
const SERVICE_ROWS = 6;

// Все подписи сметы на текущем языке
const labels = (t) => ({
  pcs: t("checkoutModal.form.pcs"),
  ball: t("ball"),
  article: t("cartItem.article"),
  docTitle: t("cart.smeta.docTitle", {
    defaultValue: "Смета на поставку и установку оборудования",
  }),
  siteNote: t("cart.smeta.siteNote", {
    defaultValue: "Смета сформирована с помощью сайта БайТех — baitech.kg",
  }),
  date: t("cart.smeta.date", { defaultValue: "Дата" }),
  number: t("cart.smeta.number", { defaultValue: "№ П/П" }),
  equipment: t("cart.smeta.equipment", {
    defaultValue: "Наименование оборудования",
  }),
  service: t("cart.smeta.service", { defaultValue: "Наименование услуги" }),
  unit: t("cart.smeta.unit", { defaultValue: "Ед.изм" }),
  quantity: t("cart.smeta.quantity", { defaultValue: "Кол-во" }),
  price: t("cart.smeta.price", { defaultValue: "Цена" }),
  sum: t("cart.smeta.sum", { defaultValue: "Сумма" }),
  materialsTotal: t("cart.smeta.materialsTotal", {
    defaultValue: "Итого стоимость материалов",
  }),
  servicesTotal: t("cart.smeta.servicesTotal", {
    defaultValue: "Итого стоимость услуг",
  }),
  grandTotal: t("cart.smeta.grandTotal", {
    defaultValue: "Итого стоимость по смете",
  }),
  bonusTotal: t("cart.smeta.bonusTotal", { defaultValue: "За баллы" }),
  customer: t("cart.smeta.customer", { defaultValue: "Заказчик" }),
});

// Числа как в Excel-образце: без пробелов (5270, 21080)
const fmt = (n) => String(Math.round(Number(n || 0) * 100) / 100);

// Смета: общий HTML для печати и для PDF.
// Сверху пусто (место под фирменный бланк), внизу — подпись, что смета
// сделана на сайте. Все стили внутри .smeta-doc, чтобы не задеть сайт.
const buildSmetaHtml = ({ rows, t, customerName = "", date, grandTotal }) => {
  const L = labels(t);
  const { money, bonus } = smetaTotals(rows);
  const total = grandTotal ?? money;
  const priceCell = (r, value) =>
    r.isNoPrice ? "—" : `${fmt(value)}${r.isBonusOnly ? ` ${escapeHtml(L.ball)}` : ""}`;

  const tableRows = rows
    .map(
      (r, i) => `
        <tr>
          <td class="c">${i + 1}</td>
          <td>${escapeHtml(r.name)}</td>
          <td class="c">${escapeHtml(r.article || "—")}</td>
          <td class="c">${escapeHtml(r.unit || L.pcs)}</td>
          <td class="c">${r.quantity}</td>
          <td class="c">${priceCell(r, r.price)}</td>
          <td class="c">${priceCell(r, r.sum)}</td>
        </tr>`,
    )
    .join("");

  // Раздел услуг — пустые строки, менеджер заполняет вручную
  const serviceRows = Array.from(
    { length: SERVICE_ROWS },
    (_, i) => `
        <tr>
          <td class="c">${i + 1}</td>
          <td>&nbsp;</td>
          <td></td>
          <td class="c">${escapeHtml(L.pcs)}</td>
          <td></td><td></td><td></td>
        </tr>`,
  ).join("");

  // Водяной знак: 5 крупных надписей по диагонали на весь лист
  const watermark = Array.from(
    { length: 5 },
    () => "<span>baitech.kg · БайТех</span>",
  ).join("");

  const css = `
      .smeta-doc, .smeta-doc * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .smeta-doc { position: relative; font-family: Calibri, Carlito, Arial, sans-serif; color: #000; font-size: 14px; background: #fff; width: 100%; }
      .smeta-doc > *:not(.wm-wrap) { position: relative; z-index: 1; }
      .smeta-doc .top-space { height: 30mm; display: flex; align-items: flex-end; padding-bottom: 8px; }
      .smeta-doc .date { font-weight: bold; font-family: 'Times New Roman', serif; font-size: 16px; }
      .smeta-doc .wm-wrap { position: absolute; inset: 0; overflow: hidden; z-index: 0; pointer-events: none; }
      .smeta-doc .wm { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: space-evenly; font-family: Arial, sans-serif; font-size: 46px; font-weight: 700; letter-spacing: 2px; color: rgba(14, 46, 91, 0.08); white-space: nowrap; }
      .smeta-doc .wm span { display: block; transform: rotate(-30deg); }
      .smeta-doc table { width: 100%; border-collapse: collapse; }
      .smeta-doc td, .smeta-doc th { border: 1px solid #000; padding: 4px 6px; vertical-align: middle; font-weight: normal; }
      .smeta-doc .blue { background: #b4c6e7; }
      .smeta-doc .title td { text-align: center; font-weight: bold; font-size: 18px; padding: 5px; }
      .smeta-doc .cols th { font-weight: bold; text-align: left; font-size: 14px; white-space: nowrap; }
      .smeta-doc .cols th.c { text-align: center; }
      .smeta-doc .scols th { font-weight: bold; text-align: center; font-family: 'Times New Roman', serif; font-size: 15px; white-space: nowrap; }
      .smeta-doc .c { text-align: center; }
      .smeta-doc .sum td { font-weight: bold; text-align: right; font-family: 'Times New Roman', serif; font-size: 15px; }
      .smeta-doc .sum td.v { text-align: center; font-size: 17px; }
      .smeta-doc .note { margin-top: 8px; font-size: 13px; color: #444; }
      .smeta-doc .sign { margin-top: 40px; display: flex; justify-content: flex-start; align-items: flex-end; font-weight: bold; font-family: 'Times New Roman', serif; font-size: 16px; }
      .smeta-doc .sign .line { display: inline-block; min-width: 200px; border-bottom: 1px solid #000; margin-left: 6px; font-weight: normal; }
      .smeta-doc .site-note { margin-top: 40px; text-align: center; font-size: 12px; color: #666; }
      .smeta-doc col.n { width: 8%; } .smeta-doc col.a { width: 11%; } .smeta-doc col.u { width: 8%; }
      .smeta-doc col.q { width: 8%; } .smeta-doc col.p { width: 10%; } .smeta-doc col.s { width: 10%; }
    `;

  const name = String(customerName || "").trim();
  const body = `
      <div class="smeta-doc">
        <div class="wm-wrap"><div class="wm">${watermark}</div></div>
        <div class="top-space">
          <span class="date">${escapeHtml(L.date)}: ${escapeHtml(date)} г.</span>
        </div>
        <table>
          <colgroup><col class="n"/><col/><col class="a"/><col class="u"/><col class="q"/><col class="p"/><col class="s"/></colgroup>
          <tr class="title blue"><td colspan="7">${escapeHtml(L.docTitle)}</td></tr>
          <tr class="cols blue">
            <th>${escapeHtml(L.number)}</th>
            <th>${escapeHtml(L.equipment)}</th>
            <th class="c">${escapeHtml(L.article)}</th>
            <th>${escapeHtml(L.unit)}</th>
            <th class="c">${escapeHtml(L.quantity)}</th>
            <th class="c">${escapeHtml(L.price)}</th>
            <th class="c">${escapeHtml(L.sum)}</th>
          </tr>
          ${tableRows}
          <tr class="sum"><td colspan="6">${escapeHtml(L.materialsTotal)}:</td><td class="v">${fmt(money)}</td></tr>
          <tr class="scols blue">
            <th>${escapeHtml(L.number)}</th>
            <th>${escapeHtml(L.service)}</th>
            <th></th>
            <th>${escapeHtml(L.unit)}</th>
            <th>${escapeHtml(L.quantity)}</th>
            <th>${escapeHtml(L.price)}</th>
            <th>${escapeHtml(L.sum)}</th>
          </tr>
          ${serviceRows}
          <tr class="sum"><td></td><td colspan="5">${escapeHtml(L.servicesTotal)}:</td><td class="v"></td></tr>
          <tr class="sum"><td colspan="6">${escapeHtml(L.grandTotal)}:</td><td class="v">${fmt(total)}</td></tr>
        </table>
        ${bonus > 0 ? `<div class="note">${escapeHtml(L.bonusTotal)}: ${fmt(bonus)} ${escapeHtml(L.ball)}</div>` : ""}
        <div class="sign">
          <span>${escapeHtml(L.customer)}:${
            name ? ` ${escapeHtml(name)}` : '<span class="line">&nbsp;</span>'
          }</span>
        </div>
        <div class="site-note">${escapeHtml(L.siteNote)}</div>
      </div>`;

  return { css, body, docTitle: L.docTitle };
};

const fileDate = () => new Date().toISOString().slice(0, 10);
// Кириллицу в латиницу: браузеры не всегда принимают русское имя файла
const TRANSLIT = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z",
  и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", ң: "n", о: "o", ө: "o",
  п: "p", р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "h", ц: "ts",
  ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};
const safeFileName = (name) =>
  String(name || "")
    .trim()
    .toLowerCase()
    .replace(/[а-яёңөү]/g, (ch) => TRANSLIT[ch] ?? "")
    .replace(/[^a-z0-9\s._-]+/g, "")
    .replace(/[\\/:*?"<>|]+/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 60);
const fileBase = (title) =>
  `smeta-baitech-${safeFileName(title) || fileDate()}`;

// Печать: смета в скрытом окне, сразу открывается окно печати
export const printSmeta = (opts) => {
  const { css, body, docTitle } = buildSmetaHtml(opts);
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8" />
      <title>${escapeHtml(docTitle)}</title>
      <style>
        /* margin: 0 — браузер не печатает свою строку с датой и адресом сверху */
        @page { size: A4; margin: 0; }
        body { margin: 0; padding: 12mm; }
        ${css}
        @media print {
          /* водяной знак — на весь лист (и на каждый лист, если их несколько) */
          .smeta-doc .wm-wrap { position: fixed; inset: 0; }
          /* подпись сайта — в самом низу листа */
          .smeta-doc .site-note { position: fixed; left: 0; right: 0; bottom: 5mm; margin: 0; }
        }
      </style></head><body>${body}</body></html>`;

  const iframe = document.createElement("iframe");
  Object.assign(iframe.style, {
    position: "fixed",
    right: "0",
    bottom: "0",
    width: "0",
    height: "0",
    border: "0",
  });
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(html);
  doc.close();

  setTimeout(() => {
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
    setTimeout(() => iframe.remove(), 1000);
  }, 250);
};

// Скачать PDF: файл сразу сохраняется, без окна печати
export const downloadSmetaPdf = async (opts) => {
  const { css, body } = buildSmetaHtml(opts);
  // Временный блок шириной с лист A4 — далеко за левым краем экрана.
  // Раньше он стоял «за страницей» (z-index: -9999) и на 1–3 секунды
  // просвечивал белым листом там, где у блоков прозрачный фон.
  const holder = document.createElement("div");
  holder.setAttribute("aria-hidden", "true");
  Object.assign(holder.style, {
    position: "fixed",
    left: "-100000px",
    top: "0",
    width: "210mm",
    padding: "0",
    background: "#fff",
    pointerEvents: "none",
  });
  // PDF = точная копия печати: лист A4, поля 12 мм, водяной знак на весь
  // лист, подпись сайта в 5 мм от нижнего края
  holder.innerHTML = `<style>${css}
      .smeta-doc { padding: 12mm; min-height: 296.5mm; }
      .smeta-doc .site-note { position: absolute; left: 0; right: 0; bottom: 5mm; margin: 0; }
      /* Программа для PDF рисует общую линию двух соседних ячеек дважды —
         поэтому каждая ячейка рисует только правую и нижнюю линию */
      .smeta-doc table { border-collapse: separate; border-spacing: 0; border-top: 1px solid #000; border-left: 1px solid #000; }
      .smeta-doc td, .smeta-doc th { border: 0; border-right: 1px solid #000; border-bottom: 1px solid #000; }
    </style>${body}`;
  document.body.appendChild(holder);

  // Tailwind делает у всех <img> display: block — из-за этого html2canvas
  // сдвигает текст вниз. Возвращаем inline-block только копии листа для PDF
  // (html2pdf кладёт её в .html2pdf__container), картинки сайта не трогаем.
  const textFix = document.createElement("style");
  textFix.innerHTML =
    ".html2pdf__container img, .smeta-doc img { display: inline-block !important; }";
  document.head.appendChild(textFix);

  try {
    // Библиотека грузится только по нажатию кнопки
    const html2pdf = (await import("html2pdf.js")).default;
    await html2pdf()
      .set({
        margin: 0,
        filename: `${fileBase(opts.title)}.pdf`,
        // Лист сохраняется картинкой: водяной знак нельзя удалить в PDF
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 3, useCORS: true, backgroundColor: "#ffffff" },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"] },
      })
      .from(holder.querySelector(".smeta-doc"))
      .save();
  } finally {
    textFix.remove();
    holder.remove();
  }
};

// ---------- Excel (.xlsx) ----------
// Файл собирается прямо в браузере: таблица как в смете (синие заголовки,
// рамки, итоги), числа — настоящие числа, их можно считать в Excel.

const xmlEscape = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    // Excel не принимает управляющие символы
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");

const colName = (i) => String.fromCharCode(65 + i); // A..G

// Стили ячеек (номера из styles.xml ниже)
const S = {
  text: 1, // рамка, слева
  center: 2, // рамка, по центру
  num: 3, // рамка, число по центру
  head: 4, // синий фон, жирный, рамка
  title: 5, // синий фон, жирный, крупный, по центру
  sumLabel: 6, // жирный, справа, рамка
  sumValue: 7, // жирный число, по центру, рамка
  plain: 8, // без рамки
  bold: 9, // жирный без рамки
};

const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.##"/></numFmts>
<fonts count="3">
<font><sz val="11"/><name val="Calibri"/></font>
<font><b/><sz val="11"/><name val="Calibri"/></font>
<font><b/><sz val="14"/><name val="Calibri"/></font>
</fonts>
<fills count="3">
<fill><patternFill patternType="none"/></fill>
<fill><patternFill patternType="gray125"/></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFB4C6E7"/><bgColor indexed="64"/></patternFill></fill>
</fills>
<borders count="2">
<border><left/><right/><top/><bottom/><diagonal/></border>
<border><left style="thin"><color auto="1"/></left><right style="thin"><color auto="1"/></right><top style="thin"><color auto="1"/></top><bottom style="thin"><color auto="1"/></bottom><diagonal/></border>
</borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="10">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="1" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
<xf numFmtId="164" fontId="1" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
</cellXfs>
</styleSheet>`;

const buildSheetXml = ({ rows, t, customerName = "", date, grandTotal }) => {
  const L = labels(t);
  const { money, bonus } = smetaTotals(rows);
  const total = grandTotal ?? money;
  const sheetRows = [];
  const merges = [];
  let r = 0;

  // Ячейки одной строки: [значение, стиль]; число — настоящее число в Excel
  const cell = (ref, value, style) => {
    if (value === null || value === undefined || value === "")
      return `<c r="${ref}" s="${style}"/>`;
    if (typeof value === "number")
      return `<c r="${ref}" s="${style}"><v>${value}</v></c>`;
    return `<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${xmlEscape(value)}</t></is></c>`;
  };
  const addRow = (cells, height) => {
    r += 1;
    const xml = cells
      .map(([v, s], i) => cell(`${colName(i)}${r}`, v, s))
      .join("");
    sheetRows.push(
      `<row r="${r}"${height ? ` ht="${height}" customHeight="1"` : ""}>${xml}</row>`,
    );
    return r;
  };
  const head = (second) => [
    [L.number, S.head],
    [second, S.head],
    [second === L.equipment ? L.article : "", S.head],
    [L.unit, S.head],
    [L.quantity, S.head],
    [L.price, S.head],
    [L.sum, S.head],
  ];
  const money2 = (row, v) => (row.isNoPrice ? "—" : v);

  addRow([[`${L.date}: ${date} г.`, S.bold]]);
  addRow([]);
  const titleRow = addRow(
    Array.from({ length: 7 }, (_, i) => [i ? "" : L.docTitle, S.title]),
    24,
  );
  merges.push(`A${titleRow}:G${titleRow}`);
  addRow(head(L.equipment), 20);
  rows.forEach((row, i) => {
    addRow([
      [i + 1, S.center],
      [row.name, S.text],
      [row.article || "—", S.center],
      [row.unit || L.pcs, S.center],
      [row.quantity, S.num],
      [money2(row, row.price), row.isNoPrice ? S.center : S.num],
      [money2(row, row.sum), row.isNoPrice ? S.center : S.num],
    ]);
  });
  const sumRow = (label, value, from = "A") => {
    const n = addRow([
      ...Array.from({ length: 6 }, () => ["", S.sumLabel]),
      [value, S.sumValue],
    ]);
    // Подпись в первой ячейке объединённого блока
    sheetRows[sheetRows.length - 1] = sheetRows[sheetRows.length - 1].replace(
      `<c r="${from}${n}" s="${S.sumLabel}"/>`,
      cell(`${from}${n}`, `${label}:`, S.sumLabel),
    );
    merges.push(`${from}${n}:F${n}`);
  };
  sumRow(L.materialsTotal, money);
  addRow(head(L.service), 20);
  for (let i = 0; i < SERVICE_ROWS; i++) {
    addRow([
      [i + 1, S.center],
      ["", S.text],
      ["", S.center],
      [L.pcs, S.center],
      ["", S.num],
      ["", S.num],
      ["", S.num],
    ]);
  }
  sumRow(L.servicesTotal, "", "B");
  sumRow(L.grandTotal, total);
  if (bonus > 0) {
    addRow([]);
    addRow([[`${L.bonusTotal}: ${fmt(bonus)} ${L.ball}`, S.plain]]);
  }
  addRow([]);
  const name = String(customerName || "").trim();
  addRow([[`${L.customer}: ${name || "____________________"}`, S.bold]]);
  addRow([]);
  addRow([[L.siteNote, S.plain]]);

  const widths = [8, 52, 13, 9, 9, 12, 13];
  const cols = widths
    .map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`)
    .join("");

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
<sheetViews><sheetView workbookViewId="0"/></sheetViews>
<sheetFormatPr defaultRowHeight="15"/>
<cols>${cols}</cols>
<sheetData>${sheetRows.join("")}</sheetData>
<mergeCells count="${merges.length}">${merges.map((m) => `<mergeCell ref="${m}"/>`).join("")}</mergeCells>
<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/>
<pageSetup paperSize="9" orientation="portrait" fitToHeight="0"/>
</worksheet>`;
};

export const downloadSmetaExcel = async (opts) => {
  const { zipSync, strToU8 } = await import("fflate");
  const sheetName = xmlEscape(
    opts.t("cart.smeta.sheetName", { defaultValue: "Смета" }),
  );
  const files = {
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`,
    "xl/workbook.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets><sheet name="${sheetName}" sheetId="1" r:id="rId1"/></sheets>
</workbook>`,
    "xl/_rels/workbook.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`,
    "xl/styles.xml": STYLES_XML,
    "xl/worksheets/sheet1.xml": buildSheetXml(opts),
  };
  const zipped = zipSync(
    Object.fromEntries(
      Object.entries(files).map(([path, text]) => [path, strToU8(text)]),
    ),
  );
  const blob = new Blob([zipped], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${fileBase(opts.title)}.xlsx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
