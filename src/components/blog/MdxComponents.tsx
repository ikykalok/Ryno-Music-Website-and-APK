import React from "react";
import Link from "next/link";

export const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      style={{
        fontSize: "clamp(1.45rem, 2.5vw, 1.85rem)",
        fontWeight: 800,
        letterSpacing: "-0.02em",
        color: "#111111",
        marginTop: "38px",
        marginBottom: "14px",
        lineHeight: 1.25,
        scrollMarginTop: "100px",
      }}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      {...props}
      style={{
        fontSize: "clamp(1.15rem, 2vw, 1.35rem)",
        fontWeight: 800,
        color: "#111111",
        marginTop: "26px",
        marginBottom: "10px",
        lineHeight: 1.3,
        scrollMarginTop: "100px",
      }}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      {...props}
      style={{
        fontSize: "1.02rem",
        fontWeight: 500,
        lineHeight: 1.75,
        color: "#27272A",
        marginTop: 0,
        marginBottom: "18px",
      }}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      {...props}
      style={{
        paddingLeft: "22px",
        marginTop: 0,
        marginBottom: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        fontSize: "1rem",
        lineHeight: 1.65,
        color: "#27272A",
      }}
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      style={{
        paddingLeft: "22px",
        marginTop: 0,
        marginBottom: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        fontSize: "1rem",
        lineHeight: 1.65,
        color: "#27272A",
      }}
    />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      {...props}
      style={{
        margin: "24px 0",
        padding: "18px 22px",
        backgroundColor: "#FEF9E2",
        border: "1.5px solid #111111",
        borderRadius: "16px",
        color: "#111111",
        fontWeight: 600,
      }}
    />
  ),
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div style={{ overflowX: "auto", margin: "24px 0" }}>
      <table
        {...props}
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#FFFFFF",
          border: "1.5px solid #111111",
          borderRadius: "14px",
          overflow: "hidden",
          fontSize: "0.92rem",
        }}
      />
    </div>
  ),
  th: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      {...props}
      style={{
        textAlign: "left",
        padding: "12px 14px",
        backgroundColor: "#EFFBF3",
        borderBottom: "1.5px solid #111111",
        borderRight: "1px solid rgba(17,17,17,0.15)",
        fontWeight: 800,
        color: "#111111",
      }}
    />
  ),
  td: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      {...props}
      style={{
        padding: "11px 14px",
        borderBottom: "1px solid rgba(17,17,17,0.14)",
        borderRight: "1px solid rgba(17,17,17,0.1)",
        color: "#27272A",
        fontWeight: 500,
      }}
    />
  ),
  a: ({ href = "", children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    if (href.startsWith("/")) {
      return (
        <Link
          href={href}
          {...rest}
          style={{
            color: "#111111",
            fontWeight: 700,
            textDecoration: "underline",
            textUnderlineOffset: "3px",
          }}
        >
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
        style={{
          color: "#111111",
          fontWeight: 700,
          textDecoration: "underline",
          textUnderlineOffset: "3px",
        }}
      >
        {children}
      </a>
    );
  },
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      {...props}
      className="np-mono"
      style={{
        backgroundColor: "#F5F1FF",
        border: "1px solid rgba(17,17,17,0.2)",
        borderRadius: "6px",
        padding: "2px 6px",
        fontSize: "0.86em",
        color: "#111111",
      }}
    />
  ),
};
