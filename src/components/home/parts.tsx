import type { ReactNode } from "react";

/* eslint-disable @next/next/no-html-link-for-pages */

// Shared pieces of the Davis Makes home page and its case pages.
export { EMAIL } from "./email";

// A box with an arrow leaving it: this link opens another website.
export function LeaveIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12.5 9v3.5a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1H7M10 2.5h3.5V6M13.5 2.5 7.5 8.5" />
    </svg>
  );
}

export function LogoMark() {
  return (
    <svg width="30" height="30" aria-hidden="true" style={{ display: "block", flex: "none" }} viewBox="0 0 64 64">
      <path fill="#fff" fillRule="evenodd" d="M9 0H55a9 9 0 0 1 9 9V55a9 9 0 0 1-9 9H9a9 9 0 0 1-9-9V9a9 9 0 0 1 9-9ZM12.85 9H31.25A23 23 0 0 1 31.25 55H30.1A2.3 2.3 0 0 1 27.8 52.7V44.65A2.3 2.3 0 0 1 30.1 42.35H31.25A10.35 10.35 0 0 0 31.25 21.65H25.5A2.3 2.3 0 0 0 23.2 23.95V35.45A2.3 2.3 0 0 1 20.9 37.75H12.85A2.3 2.3 0 0 1 10.55 35.45V11.3A2.3 2.3 0 0 1 12.85 9Z" />
      <rect x="10.55" y="42.35" width="12.65" height="12.65" rx="2.3" fill="#c14c21" />
    </svg>
  );
}

// Header, page and footer. Links are plain <a> tags on purpose: each page
// load starts its own scripts.
export function Shell({ home = false, children }: { home?: boolean; children: ReactNode }) {
  const to = home ? "" : "/";
  return (
    <div className="dm">
      <header>
        <a href="/" className="lg" aria-label="Davis Makes, home">
          <LogoMark />
          Davis Makes
        </a>
        <nav aria-label="Main">
          <a href={`${to}#work`}>Work</a>
          <a href={`${to}#pricing`}>Pricing</a>
          <a href={`${to}#process`} className="hide">How it works</a>
          <a href={`${to}#contactme`} className="hide">Contact</a>
        </nav>
      </header>
      {children}
      <footer>
        <span>Davis Makes, Salt Lake City</span>
        <span>A Boxes &amp; Colors Inc. company, {new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}
