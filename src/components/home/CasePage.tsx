import type { ReactNode } from "react";
import "./home.css";
import { LeaveIcon, Shell } from "./parts";
import { BOOKING_URL } from "@/lib/services";

/* eslint-disable @next/next/no-html-link-for-pages */

interface Props {
  title: string;
  lead: string;
  site: string;
  siteLabel: string;
  next: { href: string; name: string };
  children: ReactNode;
}

export default function CasePage({ title, lead, site, siteLabel, next, children }: Props) {
  return (
    <Shell>
      <main id="main" className="sec case">
        <a className="back" href="/#work">← All work</a>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
        <div className="end">
          <p>Want this for your business?</p>
          <a className="btn" href={BOOKING_URL}>Book a fit call</a>
        </div>
        <div className="links2">
          <a className="out" href={site} target="_blank" rel="noopener">{siteLabel}<LeaveIcon /></a>
          <a className="back" href={next.href}>Next: {next.name} →</a>
        </div>
      </main>
    </Shell>
  );
}
