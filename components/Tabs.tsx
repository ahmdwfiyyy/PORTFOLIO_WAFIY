"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type TabItem = {
  label: string;
  /** Optional small logo shown before the label. */
  logo?: string;
  logoDark?: boolean;
  /** One line under the tabs describing the open tab. */
  blurb?: string;
  /** What the tab shows. */
  panel: ReactNode;
};

/** Pill tabs with a short description and a panel. Used by Skills and Certifications. */
export default function Tabs({ items, label }: { items: TabItem[]; label: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const current = items[active];

  // Arrow keys move between tabs, as in a standard tab list.
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div className="tab-list" role="tablist" aria-label={label}>
        {items.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => { tabs.current[i] = el; }}
            id={`${id}-tab-${i}`}
            className="tab"
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
          >
            {t.logo && (
              <span className={`tab-logo${t.logoDark ? " dark" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.logo} alt="" width={16} height={16} />
              </span>
            )}
            {t.label}
          </button>
        ))}
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className="tab-panel"
        key={active}
      >
        {current.blurb && <p className="tab-blurb">{current.blurb}</p>}
        {current.panel}
      </div>
    </div>
  );
}
