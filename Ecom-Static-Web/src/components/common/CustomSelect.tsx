import { type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface CustomSelectProps {
  readonly id: string;
  readonly name: string;
  readonly labelId?: string;
  readonly value: string;
  readonly placeholder: string;
  readonly options: readonly string[];
  readonly hasError?: boolean;
  readonly onChange: (value: string) => void;
}

export function CustomSelect({
  id,
  name,
  labelId,
  value,
  placeholder,
  options,
  hasError = false,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleOutsideClick = (event: MouseEvent): void => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [open]);

  const toggleOpen = (): void => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const selectedIdx = options.indexOf(value);
        setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : 0);
      }
      return next;
    });
  };

  const selectOption = (option: string): void => {
    onChange(option);
    setOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    if (event.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(0);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(options.length - 1);
      } else {
        setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
      }
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      if (open && highlightedIndex >= 0) {
        event.preventDefault();
        const chosen = options[highlightedIndex];
        if (chosen) {
          selectOption(chosen);
        }
      }
    }
  };

  return (
    <div ref={wrapperRef} className={`custom-select ${open ? 'custom-select-open' : ''}`}>
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        className={`custom-select-trigger form-control ${hasError ? 'form-control-error' : ''} ${
          value ? '' : 'custom-select-placeholder'
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelId}
        onClick={toggleOpen}
        onKeyDown={handleKeyDown}
      >
        <span className="custom-select-value">{value || placeholder}</span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={`custom-select-chevron ${open ? 'custom-select-chevron-open' : ''}`}
        />
      </button>

      {open ? (
        <ul className="custom-select-menu" role="listbox" aria-labelledby={labelId}>
          {options.map((option, index) => {
            const isSelected = option === value;
            const isHighlighted = index === highlightedIndex;
            return (
              <li key={option} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`custom-select-option ${
                    isSelected ? 'custom-select-option-selected' : ''
                  } ${isHighlighted ? 'custom-select-option-highlighted' : ''}`}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => selectOption(option)}
                >
                  <span>{option}</span>
                  {isSelected ? <Check size={16} aria-hidden="true" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
