import type { Metadata } from "next";
import CasePage from "@/components/home/CasePage";
import Scripts from "@/components/home/Scripts";

/* eslint-disable @next/next/no-img-element */

const title = "Case study: e-ticket and store design for Mountain Crane | Davis Makes";
const description =
  "Michael Davis’s freelance design work for Mountain Crane’s crew app: e-tickets and a store, with before and after screens and a prototype.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work/mountain-crane" },
  openGraph: { type: "article", url: "/work/mountain-crane", siteName: "Davis Makes", title, description, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

// Every name, job, ticket number and address in these pictures is made up.
const PAIRS = [
  {
    k: "p1",
    before: "Old app: a long white list of tickets with red Cancelled bars",
    after: "New app: tickets grouped under Tickets, Active and Completed",
    h: "Finding the job",
    was: "Every ticket sat in one long list, with cancelled jobs the loudest thing on the page.",
    now: "Now there are three clear lists, and each ticket carries its own status.",
  },
  {
    k: "p2",
    before: "Old app: a column of locked time boxes under three tabs",
    after: "New app: numbered steps, with Start Time done and Left Yard next",
    h: "Doing the job",
    was: "Times were in one tab, safety checks in another and hours in a third.",
    now: "Now it is one numbered timeline. Times, checks and signatures sit in the step where they happen.",
  },
  {
    k: "p3",
    before: "Old app: a menu with Complete as the fourth of five choices",
    after: "New app: the Completed list, with a ticket at 100%",
    h: "Turning it in",
    was: "“Complete” was tucked away in a menu, and nothing said the ticket went through.",
    now: "Now a finished ticket reads 100% and moves to Completed.",
  },
];

export default function MountainCrane() {
  return (
    <CasePage
      title="Three tabs became one timeline."
      lead="Mountain Crane’s crews run every job on an e-ticket: hours, safety checks and customer signatures. The old one lived in a third-party app. They already had a mobile app of their own, so I designed the new e-tickets and a store to live inside it and match its style."
      site="https://www.mountaincrane.com"
      siteLabel="Mountain Crane, the company"
      next={{ href: "/work/elevation", name: "Elevation" }}
    >
      <section className="try" aria-label="Clickable prototype">
        <div>
          <h3>Tap through it yourself</h3>
          <p>This is a working prototype, rebuilt from my designs. The names and jobs are made up.</p>
          <div className="sw">
            <button type="button" data-m="ticket">Run a ticket</button>
            <button type="button" data-m="store">Spend some coins</button>
          </div>
          <p className="hint" role="status" />
          <button type="button" className="again">Start over</button>
        </div>
        <div className="ph">
          <div className="pt" role="group" aria-label="Mountain Crane app prototype" />
        </div>
      </section>

      {PAIRS.map((p) => (
        <div className="pair" key={p.k}>
          <figure>
            <figcaption>Before</figcaption>
            <img src={`/home/mc-${p.k}b.webp`} width={1000} height={1250} loading="lazy" alt={p.before} />
          </figure>
          <figure>
            <figcaption className="aft">After</figcaption>
            <img src={`/home/mc-${p.k}a.webp`} width={1000} height={1250} loading="lazy" alt={p.after} />
          </figure>
          <div className="say">
            <h3>{p.h}</h3>
            <p>{p.was}</p>
            <p className="new" style={{ marginTop: 12 }}>{p.now}</p>
          </div>
        </div>
      ))}

      <div className="shop">
        <h3>A store where crews spend the coins they earn</h3>
        <p>I also designed a store inside the app. Crews earn coins, then trade them for company gear and prizes, from jackets to gift cards to half a cow.</p>
        <picture>
          <source media="(max-width:800px)" srcSet="/home/mc-store-m.webp" />
          <img src="/home/mc-store.webp" width={1920} height={1010} loading="lazy" alt="The store on phones: a prize paid for in coins, the prize store with a coin balance, and the cart" />
        </picture>
      </div>
      <p className="res">Easier to use, and more productive.</p>
      <p className="lead" style={{ marginBottom: 0 }}>This is a case study of my design work. The app and mountaincrane.com belong to Mountain Crane, and I didn’t make their website.</p>
      <Scripts page="prototype" />
    </CasePage>
  );
}
