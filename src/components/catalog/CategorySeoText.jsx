// SEO-текст категории (поле seo_text из админки) под списком товаров.
// Рендерится на сервере, чтобы его видели поисковики. Пустой текст — ничего не выводим.
export default function CategorySeoText({ text }) {
  const paragraphs = String(text || "")
    .split(/\n\s*\n|\r\n\s*\r\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (paragraphs.length === 0) return null;

  return (
    <section
      className="xl:p-[0px] p-[20px]"
      style={{ maxWidth: "1279px", margin: "0 auto 50px", color: "#00162acc", fontSize: "15px", lineHeight: 1.6 }}
    >
      {paragraphs.map((p, i) => (
        <p key={i} style={{ marginBottom: "12px", whiteSpace: "pre-line" }}>
          {p}
        </p>
      ))}
    </section>
  );
}
