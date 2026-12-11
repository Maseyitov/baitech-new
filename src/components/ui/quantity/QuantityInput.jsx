"use client";
import { useState } from "react";

// Количество: кнопки − и +, а число можно просто вписать (например 200).
// Новое число применяется по Enter или когда поле теряет фокус.
export default function QuantityInput({
  value,
  onChange,
  min = 1,
  max = 99999,
  disabled = false,
  className = "",
  inputClassName = "",
  minus = "−",
  plus = "+",
  label = "",
}) {
  const [draft, setDraft] = useState(String(value));
  const [shown, setShown] = useState(value);
  // Число поменялось снаружи (например, корзина обновилась) — показываем его
  if (value !== shown) {
    setShown(value);
    setDraft(String(value));
  }

  const clamp = (n) => Math.min(max, Math.max(min, Math.round(n)));
  const commit = (next) => {
    const n = clamp(Number(next));
    if (!Number.isFinite(n)) {
      setDraft(String(value));
      return;
    }
    setDraft(String(n));
    if (n !== value) onChange(n);
  };

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => commit(value - 1)}
        disabled={disabled || value <= min}
        aria-label={label ? `${label}: −1` : "−1"}
      >
        {minus}
      </button>
      <input
        className={inputClassName}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={draft}
        disabled={disabled}
        aria-label={label || undefined}
        onChange={(e) => setDraft(e.target.value.replace(/\D/g, "").slice(0, 5))}
        onFocus={(e) => e.target.select()}
        onBlur={() => commit(draft === "" ? value : draft)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
      />
      <button
        type="button"
        onClick={() => commit(value + 1)}
        disabled={disabled || value >= max}
        aria-label={label ? `${label}: +1` : "+1"}
      >
        {plus}
      </button>
    </div>
  );
}
