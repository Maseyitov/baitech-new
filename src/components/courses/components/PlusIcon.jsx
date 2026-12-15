// Значок «плюс» для раскрывающихся блоков; при открытии поворачивается в «крестик»
export default function PlusIcon({ className }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path d="M12 5.5v13M5.5 12h13" />
      </svg>
    </span>
  );
}
