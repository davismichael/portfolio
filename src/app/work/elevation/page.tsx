import type { Metadata } from "next";
import CasePage from "@/components/home/CasePage";
import { LeaveIcon } from "@/components/home/parts";

/* eslint-disable @next/next/no-img-element */

const title = "Elevation Digital Management website | Davis Makes";
const description =
  "From a “Launching Soon” page to a full website for a hotel and restaurant social media agency, designed and built start to finish.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work/elevation" },
  openGraph: { type: "article", url: "/work/elevation", siteName: "Davis Makes", title, description, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function Elevation() {
  return (
    <CasePage
      title="From “Launching Soon” to a full website."
      lead="Elevation Digital Management runs social media for hotels, resorts and restaurants. I designed and built their website, start to finish."
      site="https://edmsocial.com"
      siteLabel="Open website"
      next={{ href: "/work/mountain-crane", name: "Mountain Crane" }}
    >
      <a className="out open" href="https://edmsocial.com" target="_blank" rel="noopener">Open website<LeaveIcon /></a>
      <div className="two2">
        <figure>
          <figcaption>Before: edmsocial.com, April 2025</figcaption>
          <img src="/home/edm-before.webp" width={1211} height={588} alt="Old page: the words Launching Soon over a night sky" />
        </figure>
        <figure>
          <figcaption className="aft">After: edmsocial.com today</figcaption>
          <img src="/home/edm-after.webp" width={1600} height={777} alt="New home page: Social media marketing, elevated, for hospitality brands" />
        </figure>
      </div>
      <ul className="did">
        <li>A home page that says who they help in one line</li>
        <li>Pages for services, clients, work, results and leadership</li>
        <li>Built for phones as well as computers, with a clear way to inquire</li>
      </ul>
      <img className="wide" src="/home/hero-edm.webp" width={1920} height={1080} loading="lazy" alt="The new website on a computer and a phone" />
    </CasePage>
  );
}
