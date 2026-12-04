import React from "react";

export type PastelTone =
  | "white"
  | "cream"
  | "yellow"
  | "lavender"
  | "pink"
  | "mint"
  | "peach"
  | "blue";

export function ContentContainer({
  children,
  narrow = false,
  className = "",
}: {
  children: React.ReactNode;
  narrow?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`nb-container ${narrow ? "nb-container--narrow" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export function PastelSection({
  children,
  id,
  tone = "cream",
  className = "",
  ...rest
}: React.HTMLAttributes<HTMLElement> & {
  tone?: "cream" | "white";
}) {
  return (
    <section
      id={id}
      className={`nb-section nb-section--${tone} ${className}`.trim()}
      {...rest}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  badge,
  badgeTone = "yellow",
  title,
  subtitle,
  align = "left",
}: {
  badge?: string;
  badgeTone?: PastelTone;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`nb-heading-wrap ${
        align === "center" ? "nb-heading-wrap--center" : ""
      }`.trim()}
    >
      {badge && (
        <span className={`nb-badge nb-badge--${badgeTone}`}>
          <span className="nb-badge-dot" aria-hidden="true" />
          {badge}
        </span>
      )}
      <h2 className="nb-title">{title}</h2>
      {subtitle && <p className="nb-subtitle">{subtitle}</p>}
    </div>
  );
}

export function NeoBrutalistCard({
  children,
  tone = "white",
  interactive = false,
  className = "",
  style,
}: {
  children: React.ReactNode;
  tone?: PastelTone;
  interactive?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`nb-card nb-card--${tone} ${
        interactive ? "nb-card--interactive" : ""
      } ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}

export function IconContainer({
  children,
  tone = "white",
  className = "",
}: {
  children: React.ReactNode;
  tone?: PastelTone;
  className?: string;
}) {
  const bgMap: Record<PastelTone, string> = {
    white: "var(--nb-white)",
    cream: "var(--nb-cream)",
    yellow: "var(--nb-yellow)",
    lavender: "var(--nb-lavender)",
    pink: "var(--nb-pink)",
    mint: "var(--nb-mint)",
    peach: "var(--nb-peach)",
    blue: "var(--nb-blue)",
  };
  return (
    <div
      className={`nb-icon-box ${className}`.trim()}
      style={{ backgroundColor: bgMap[tone] }}
    >
      {children}
    </div>
  );
}

export function NeoBrutalistButton({
  children,
  href,
  tone = "yellow",
  className = "",
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  tone?: "yellow" | "white" | "lavender" | "mint" | "pink" | "blue" | "black";
}) {
  return (
    <a
      href={href}
      className={`nb-btn nb-btn--${tone} ${className}`.trim()}
      {...rest}
    >
      {children}
    </a>
  );
}

export function FeatureCard({
  number,
  title,
  description,
  pill,
  icon,
  tone = "white",
}: {
  number: string;
  title: string;
  description: string;
  pill: string;
  icon: React.ReactNode;
  tone?: PastelTone;
}) {
  return (
    <NeoBrutalistCard
      tone={tone}
      interactive
      style={{ display: "flex", flexDirection: "column", gap: "16px", height: "100%" }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <IconContainer tone="white">{icon}</IconContainer>
        <span
          style={{
            fontSize: "0.82rem",
            fontWeight: 800,
            padding: "4px 10px",
            borderRadius: "9999px",
            border: "2px solid var(--nb-black)",
            backgroundColor: "var(--nb-white)",
          }}
        >
          {number}
        </span>
      </div>
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: "0 0 8px 0", fontSize: "1.2rem", fontWeight: 800, color: "var(--nb-black)" }}>
          {title}
        </h3>
        <p style={{ margin: 0, fontSize: "0.94rem", fontWeight: 500, lineHeight: 1.55, color: "#222222" }}>
          {description}
        </p>
      </div>
      <div>
        <span
          style={{
            display: "inline-block",
            fontSize: "0.78rem",
            fontWeight: 800,
            padding: "5px 12px",
            borderRadius: "9999px",
            border: "2px solid var(--nb-black)",
            backgroundColor: "var(--nb-white)",
          }}
        >
          {pill}
        </span>
      </div>
    </NeoBrutalistCard>
  );
}

export function InformationCard({
  title,
  value,
  subtext,
  tone = "white",
}: {
  title: string;
  value: React.ReactNode;
  subtext?: string;
  tone?: PastelTone;
}) {
  return (
    <NeoBrutalistCard tone={tone} style={{ padding: "20px 22px" }}>
      <div style={{ fontSize: "0.76rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--nb-muted)", marginBottom: 6 }}>
        {title}
      </div>
      <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--nb-black)", wordBreak: "break-word" }}>
        {value}
      </div>
      {subtext && (
        <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--nb-muted)", marginTop: 4 }}>
          {subtext}
        </div>
      )}
    </NeoBrutalistCard>
  );
}

export function StatusCard({
  icon,
  title,
  description,
  action,
  tone = "mint",
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  tone?: PastelTone;
}) {
  return (
    <NeoBrutalistCard tone={tone} style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        <IconContainer tone="white">{icon}</IconContainer>
        <div style={{ flex: 1, minWidth: 240 }}>
          <h2 style={{ margin: "0 0 6px 0", fontSize: "1.45rem", fontWeight: 800, color: "var(--nb-black)" }}>
            {title}
          </h2>
          <p style={{ margin: 0, fontSize: "0.96rem", fontWeight: 500, lineHeight: 1.55, color: "#222222" }}>
            {description}
          </p>
        </div>
        {action && <div style={{ flexShrink: 0 }}>{action}</div>}
      </div>
    </NeoBrutalistCard>
  );
}
