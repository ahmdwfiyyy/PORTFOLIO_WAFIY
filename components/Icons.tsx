export type IconName = "arr" | "down" | "chev" | "pin" | "code" | "spark" | "box" | "sun" | "moon" | "mail" | "whatsapp" | "github" | "linkedin" | "api" | "bot" | "tool" | "cap" | "briefcase";

type IconProps = { name: IconName; size?: number; className?: string };

export function Icon({ name, size, className = "i" }: IconProps) {
  return (
    <svg
      className={className}
      style={size ? { width: size, height: size } : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <use href={`#${name}`} />
    </svg>
  );
}

const s = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Rendered once in the layout; <Icon> references these symbols. */
export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="arr" viewBox="0 0 16 16"><path d="M5 11 11 5M6 5h5v5" {...s} strokeWidth={1.6} /></symbol>
      <symbol id="down" viewBox="0 0 16 16"><path d="M8 3v10M4 9l4 4 4-4" {...s} strokeWidth={1.6} /></symbol>
      <symbol id="chev" viewBox="0 0 16 16"><path d="m4 6 4 4 4-4" {...s} strokeWidth={1.6} /></symbol>
      <symbol id="pin" viewBox="0 0 16 16">
        <path d="M8 14s5-4.4 5-8A5 5 0 0 0 3 6c0 3.6 5 8 5 8Z" {...s} strokeWidth={1.4} />
        <circle cx="8" cy="6" r="1.7" {...s} strokeWidth={1.4} />
      </symbol>
      <symbol id="code" viewBox="0 0 20 20"><path d="m7 6-4 4 4 4M13 6l4 4-4 4M11 4 9 16" {...s} strokeWidth={1.6} /></symbol>
      <symbol id="spark" viewBox="0 0 20 20"><path d="M10 2.5 11.8 8l5.7 2-5.7 2L10 17.5 8.2 12l-5.7-2 5.7-2Z" {...s} strokeWidth={1.5} /></symbol>
      <symbol id="box" viewBox="0 0 20 20"><path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5Zm0 0 7 3.5 7-3.5M10 10v7" {...s} strokeWidth={1.5} /></symbol>
      <symbol id="sun" viewBox="0 0 20 20">
        <circle cx="10" cy="10" r="3.5" {...s} strokeWidth={1.5} />
        <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4" {...s} strokeWidth={1.5} />
      </symbol>
      <symbol id="moon" viewBox="0 0 20 20"><path d="M16 12.5A6.5 6.5 0 0 1 7.5 4 6.5 6.5 0 1 0 16 12.5Z" {...s} strokeWidth={1.5} /></symbol>
      <symbol id="mail" viewBox="0 0 20 20">
        <rect x="2.5" y="4.5" width="15" height="11" rx="2" {...s} strokeWidth={1.5} />
        <path d="m3 5.5 7 5.5 7-5.5" {...s} strokeWidth={1.5} />
      </symbol>
      {/* Degree: graduation cap */}
      <symbol id="cap" viewBox="0 0 24 24">
        <path d="M2 9.5 12 5l10 4.5-10 4.5Z" {...s} strokeWidth={1.6} />
        <path d="M6 11.3V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.7M22 9.5V15" {...s} strokeWidth={1.6} />
      </symbol>
      {/* Work: briefcase */}
      <symbol id="briefcase" viewBox="0 0 24 24">
        <rect x="3" y="7" width="18" height="13" rx="2" {...s} strokeWidth={1.6} />
        <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" {...s} strokeWidth={1.6} />
      </symbol>
      {/* REST APIs: two endpoints joined through a hub */}
      <symbol id="api" viewBox="0 0 24 24">
        <rect x="9" y="3" width="6" height="5" rx="1.2" {...s} strokeWidth={1.6} />
        <rect x="3" y="16" width="6" height="5" rx="1.2" {...s} strokeWidth={1.6} />
        <rect x="15" y="16" width="6" height="5" rx="1.2" {...s} strokeWidth={1.6} />
        <path d="M12 8v4M6 16v-2h12v2" {...s} strokeWidth={1.6} />
      </symbol>
      {/* LLM agents: a small robot head */}
      <symbol id="bot" viewBox="0 0 24 24">
        <rect x="4" y="8" width="16" height="11" rx="3" {...s} strokeWidth={1.6} />
        <path d="M12 8V4.5M12 4.5h.01M2 13v2M22 13v2" {...s} strokeWidth={1.6} />
        <circle cx="9" cy="13" r="1.2" fill="currentColor" />
        <circle cx="15" cy="13" r="1.2" fill="currentColor" />
        <path d="M9.5 16.2h5" {...s} strokeWidth={1.6} />
      </symbol>
      {/* Tool calling: a wrench */}
      <symbol id="tool" viewBox="0 0 24 24">
        <path d="M14.7 6.3a4 4 0 0 0 5 5L21 12.6a6 6 0 0 1-7.6 1.3l-6.6 6.6a2 2 0 0 1-2.8-2.8l6.6-6.6A6 6 0 0 1 11.9 3.5l1.3 1.3a4 4 0 0 0 1.5 1.5Z" {...s} strokeWidth={1.6} />
      </symbol>
      <symbol id="github" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
        />
      </symbol>
      <symbol id="linkedin" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM8.7 7.4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM5.9 9.8h2.6v8.4H5.9ZM10.6 9.8h2.4v1.2c.4-.8 1.4-1.4 2.8-1.4 2.5 0 3.1 1.6 3.1 3.8v4.8h-2.6v-4.3c0-1-.2-2-1.4-2s-1.7.9-1.7 2v4.3h-2.6Z"
        />
      </symbol>
      <symbol id="whatsapp" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35ZM12.04 21.5h-.01a9.47 9.47 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46Zm8.06-17.53A11.3 11.3 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2.01.52 3.97 1.52 5.69L.55 23.6l6.03-1.58a11.4 11.4 0 0 0 5.45 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05Z"
        />
      </symbol>
    </svg>
  );
}
