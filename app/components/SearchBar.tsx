"use client";

import { useState } from "react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  onClear?: () => void;
};

export default function SearchBar({
  value,
  onChange,
  placeholder = "Buscar productos...",
  className = "",
  onClear,
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = () => {
    onChange("");
    if (onClear) onClear();
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        {/* input de busqueda */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`
            w-full pl-10 pr-10 py-2.5 border rounded-lg
            bg-white text-gray-900
            placeholder-gray-400
            transition-all duration-200
            ${
              isFocused
                ? "border-blue-500 ring-2 ring-blue-500/20 shadow-sm"
                : "border-gray-300 hover:border-gray-400"
            }
            focus:outline-none
          `}
        />

        {/* boton para limpiar texto buscado*/}
        {value && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Limpiar búsqueda"
          >
            Limpiar
          </button>
        )}

        {/* actualizar el contador de resultados */}
        {value && (
          <div className="absolute right-12 top-1/2 -translate-y-1/2 text-xs text-gray-400"></div>
        )}
      </div>
    </div>
  );
}
