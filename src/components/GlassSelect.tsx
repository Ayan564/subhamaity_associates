"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface GlassSelectOption<T extends string | number> {
  value: T;
  label: string;
}

interface GlassSelectProps<T extends string | number> {
  id: string;
  label: string;
  value: T;
  options: GlassSelectOption<T>[];
  onChange: (value: T) => void;
  className?: string;
}

export default function GlassSelect<T extends string | number>({
  id,
  label,
  value,
  options,
  onChange,
  className = "",
}: GlassSelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const selectedOption =
    options.find((opt) => opt.value === value) ?? options[0];

  const openDropdown = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const bottomOffset = window.innerWidth < 768 ? 96 : 20;
      const spaceBelow = window.innerHeight - rect.bottom - bottomOffset;
      const spaceAbove = rect.top - 84;
      const estimatedHeight = Math.min(options.length * 46 + 16, 256);
      setOpenUp(spaceBelow < estimatedHeight && spaceAbove > spaceBelow);
    }
    const currentIdx = options.findIndex((opt) => opt.value === value);
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
    setIsOpen(true);
  };

  const toggleDropdown = () => {
    if (isOpen) {
      setIsOpen(false);
    } else {
      openDropdown();
    }
  };

  const selectOption = (optValue: T) => {
    onChange(optValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!isOpen) {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "Enter" ||
        e.key === " "
      ) {
        e.preventDefault();
        openDropdown();
      }
      return;
    }

    switch (e.key) {
      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        break;
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % options.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex(
          (prev) => (prev - 1 + options.length) % options.length,
        );
        break;
      case "Home":
        e.preventDefault();
        setHighlightedIndex(0);
        break;
      case "End":
        e.preventDefault();
        setHighlightedIndex(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (options[highlightedIndex]) {
          selectOption(options[highlightedIndex].value);
        }
        break;
      case "Tab":
        setIsOpen(false);
        break;
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className={`relative min-w-0 ${isOpen ? "z-40" : "z-10"} ${className}`}
    >
      <label
        id={`${id}-label`}
        htmlFor={id}
        className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
      >
        {label}
      </label>

      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        aria-labelledby={`${id}-label ${id}`}
        aria-activedescendant={
          isOpen ? `${id}-option-${highlightedIndex}` : undefined
        }
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
        className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 text-left transition-all duration-150 focus:outline-none cursor-pointer ${
          isOpen
            ? "bg-white dark:bg-[#0D213A] border-[#0E4D7B] dark:border-sky-400 ring-4 ring-[#0E4D7B]/12 dark:ring-sky-400/20 shadow-sm"
            : "bg-white/80 dark:bg-[#061325]/72 border-[#0B2545]/12 dark:border-white/14 hover:bg-white dark:hover:bg-[#0A1B31] hover:border-[#0B2545]/25 dark:hover:border-white/25 focus-visible:border-[#0E4D7B] dark:focus-visible:border-sky-400 focus-visible:ring-4 focus-visible:ring-[#0E4D7B]/12 dark:focus-visible:ring-sky-400/20"
        }`}
      >
        <span className="text-base sm:text-sm font-semibold text-[#0B2545] dark:text-slate-100 truncate">
          {selectedOption?.label}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#0E4D7B] dark:text-sky-300 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <ul
          id={`${id}-listbox`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className={`absolute left-0 right-0 z-[80] bg-white/95 dark:bg-[#0B1B31]/96 backdrop-blur-2xl rounded-2xl border border-[#0B2545]/12 dark:border-white/14 shadow-[0_20px_48px_-14px_rgba(11,37,69,0.28)] dark:shadow-[0_20px_48px_-14px_rgba(2,6,23,0.75)] p-1.5 max-h-64 overflow-y-auto overscroll-contain space-y-0.5 ${
            openUp ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === highlightedIndex;

            return (
              <li key={String(opt.value)} role="none">
                <button
                  id={`${id}-option-${idx}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => selectOption(opt.value)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 min-h-[42px] rounded-xl text-left text-base sm:text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#0E4D7B]/12 dark:bg-sky-400/18 text-[#0B2545] dark:text-sky-200 font-bold"
                      : isHighlighted
                        ? "bg-[#0B2545]/[0.05] dark:bg-white/[0.08] text-[#0B2545] dark:text-white font-semibold"
                        : "text-slate-700 dark:text-slate-200 font-medium hover:bg-[#0B2545]/[0.05] dark:hover:bg-white/[0.08]"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <Check className="w-4 h-4 text-[#0E4D7B] dark:text-sky-300 shrink-0" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
