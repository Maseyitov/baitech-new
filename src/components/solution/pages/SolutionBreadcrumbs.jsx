// Путь «Главная › Решения › Раздел › Страница» — в стиле остального сайта:
// серые ссылки, стрелки между ними, текущая страница — синим.
import Link from "next/link";

function Chevron() {
  return (
    <svg className="bts-crumbs__sep" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 3.5L10.5 8 6 12.5" />
    </svg>
  );
}

export default function SolutionBreadcrumbs({ items }) {
  return (
    <nav className="bts-crumbs" aria-label="breadcrumb">
      <ol>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i}>
              {i > 0 && <Chevron />}
              {last || !it.href ? (
                <span aria-current={last ? "page" : undefined}>{it.label}</span>
              ) : (
                <Link href={it.href}>{it.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
