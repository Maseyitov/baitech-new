"use client";
import { useEffect, useId, useRef, useState } from "react";

/* Выпадающий список «Ваш опыт» в стиле сайта вместо системного <select>.
   Раскрывается внутри формы (не обрезается краем блока), работает мышью,
   пальцем и с клавиатуры: ↑ ↓ Enter Esc. */
export default function ExperienceSelect({
  id,
  label,
  options,
  value,
  onChange,
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(value);
  const rootRef = useRef(null);
  const listId = useId();
  const current = options[value] ?? options[0] ?? "";

  // Закрываем кликом мимо списка
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const toggle = () => {
    setActive(value);
    setOpen((o) => !o);
  };

  const choose = (index) => {
    onChange(index);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      if (!open) {
        setActive(value);
        setOpen(true);
        return;
      }
      setActive((a) => (a + step + options.length) % options.length);
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(active);
    }
  };

  return (
    <div
      className={`xp${open ? " xp-open" : ""}`}
      ref={rootRef}
      onBlur={(e) => {
        // Ушли из списка клавишей Tab — закрываем
        if (!rootRef.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        id={id}
        type="button"
        className="xp-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${current}`}
        onClick={toggle}
        onKeyDown={onKeyDown}
      >
        <span>{current}</span>
        <svg className="xp-arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div className="xp-drop" aria-hidden={!open}>
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="xp-list"
          // Фокус остаётся на кнопке, иначе список закроется раньше выбора
          onMouseDown={(e) => e.preventDefault()}
        >
          {options.map((option, i) => (
            <li
              key={option}
              role="option"
              aria-selected={i === value}
              className={`xp-opt${i === active ? " xp-active" : ""}`}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(i)}
            >
              <span>{option}</span>
              <svg className="xp-check" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
