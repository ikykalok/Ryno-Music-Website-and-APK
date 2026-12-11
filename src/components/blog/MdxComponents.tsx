import React from "react";
import Link from "next/link";

export const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      style={{
        fontSize: "clamp(1.45rem, 2.5vw, 1.85rem)",
        fontWeight: 700,
        letterSpacing: "-0.02em",
        color: "#1F291E",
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
        fontWeight: 700,
        color: "#1F291E",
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
        fontWeight: 400,
        lineHeight: 1.75,
        color: "#4A5848",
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
        lineHeight: 1.68,
        color: "#4A5848",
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
        lineHeight: 1.68,
        color: "#4A5848",
      }}
    />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      {...props}
      style={{
        margin: "24px 0",
        padding: "18px 22px",
        backgroundColor: "#EEF0DC",
        border: "1px solid rgba(120, 149, 117, 0.45)",
        borderLeft: "3px solid #789575",
        borderRadius: "14px",
        color: "#1F291E",
        fontWeight: 500,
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
          backgroundColor: "#F7F8EE",
          border: "1px solid rgba(120, 149, 117, 0.45)",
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
        backgroundColor: "#D4DEC9",
        borderBottom: "1px solid rgba(120, 149, 117, 0.45)",
        borderRight: "1px solid rgba(120, 149, 117, 0.25)",
        fontWeight: 700,
        color: "#1F291E",
      }}
    />
  ),
  td: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      {...props}
      style={{
        padding: "11px 14px",
        borderBottom: "1px solid rgba(120, 149, 117, 0.25)",
        borderRight: "1px solid rgba(120, 149, 117, 0.18)",
        color: "#4A5848",
        fontWeight: 400,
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
            color: "#627E5F",
            fontWeight: 600,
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
          color: "#627E5F",
          fontWeight: 600,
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
        backgroundColor: "#E8EDDA",
        border: "1px solid rgba(120, 149, 117, 0.35)",
        borderRadius: "6px",
        padding: "2px 6px",
        fontSize: "0.86em",
        color: "#1F291E",
      }}
    />
  ),
};
