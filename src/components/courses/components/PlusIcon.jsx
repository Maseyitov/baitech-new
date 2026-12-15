// Значок «плюс» для раскрывающихся блоков; при открытии вертикальная линия
// плавно убирается и получается «минус» (без поворота — линии не дрожат)
export default function PlusIcon({ className }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path className="pi-h" d="M5.5 12h13" />
        <path className="pi-v" d="M12 5.5v13" />
      </svg>
    </span>
  );
}
