import "@/components/home/home.css";
import { EMAIL, LeaveIcon, Shell } from "@/components/home/parts";
import Scripts from "@/components/home/Scripts";
import {
  BENEFITS,
  BOOKING_URL,
  CLIENT_TIME,
  COMPARISON,
  FAQS,
  FIT_FOR,
  FIT_NOT_FOR,
  PLANS,
  PLAN_EXTRAS,
  PROCESS_STEPS,
} from "@/lib/services";

/* eslint-disable @next/next/no-img-element */

interface Card {
  name: string;
  img: string;
  small?: string;
  h: number;
  pos: string;
  alt: string;
  logo: [file: string, w: number, h: number, scale: number];
  line: string;
  tags: string[];
  /** Our own before and after page, if there is one. */
  page?: string;
  site: string;
  quote?: string;
}

const CARDS: Card[] = [
  {
    name: "Mountain Crane",
    img: "mountain-eticket",
    small: "mountain-eticket-m",
    h: 1080,
    pos: "50% 50%",
    alt: "Three phones showing the Mountain Crane app: job steps, the e-ticket list and the company store",
    logo: ["lg-mountain", 435, 240, 1.7],
    line: "I designed e-tickets and a store to match their existing app",
    tags: ["Mobile app", "Design"],
    page: "/work/mountain-crane",
    site: "https://www.mountaincrane.com",
  },
  {
    name: "EDM Social",
    img: "hero-edm",
    small: "hero-edm-m",
    h: 1080,
    pos: "50% 50%",
    alt: "Elevation Digital Management website on a computer and a phone",
    logo: ["lg-edm", 602, 200, 1.6],
    line: "A hotel social media agency’s website, designed and built start to finish",
    tags: ["Website", "Design and build"],
    page: "/work/elevation",
    site: "https://edmsocial.com",
  },
  {
    name: "BreakOff",
    img: "hero-bo",
    h: 1280,
    pos: "72% 50%",
    alt: "Hand holding a phone with a BreakOff countdown at a dinner table with friends",
    logo: ["lg-breakoff", 900, 177, 0.95],
    line: "My own app. I do all of it myself, start to finish.",
    tags: ["iOS and Android", "Design and build"],
    site: "https://breakoff.io",
    quote: "“Having a dinner where you just chat and catch up is actually an amazing experience.”",
  },
];

const LOGOS: [file: string, name: string, size: number, w: number, h: number][] = [
  ["lg-wisecode.webp", "WISEcode", 22, 832, 128],
  ["lg-strider.webp", "Strider", 32, 458, 125],
  ["lg-arbitersports.webp", "Arbiter", 21, 774, 128],
  ["lg-verb.webp", "Verb", 24, 390, 122],
  ["lg-mountain.webp", "Mountain Crane", 46, 435, 240],
  ["lg-edm.webp", "EDM Social", 34, 602, 200],
  ["lg-boostability.webp", "Boostability", 26, 698, 128],
  ["lg-soundconcepts.svg", "Sound Concepts", 20, 351, 50],
];

const TYPES = [
  "Prototype + Quote",
  "MVP Build",
  "Marketing Website",
  "AI Product Audit",
  "Fractional Design Partner",
  "Something else",
];

function ProjectCard({ c, first }: { c: Card; first: boolean }) {
  const [logo, w, h, scale] = c.logo;
  return (
    <article className="card">
      <div className="in">
        <picture>
          {c.small && <source media="(max-width:700px)" srcSet={`/home/${c.small}.webp`} />}
          <img
            className="bg"
            src={`/home/${c.img}.webp`}
            width={1920}
            height={c.h}
            alt={c.alt}
            style={{ objectPosition: c.pos }}
            loading={first ? "eager" : "lazy"}
            fetchPriority={first ? "high" : "auto"}
          />
        </picture>
        <div className="fade" />
        <div className="cap">
          <div>
            <h3>
              <img src={`/home/${logo}.webp`} width={w} height={h} alt={c.name} style={{ height: `calc(clamp(32px, 2.5vw, 44px) * ${scale})` }} />
            </h3>
            <p>{c.line}</p>
            <div className="tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          {c.quote && (
            <span className="box">
              <span>{c.quote}</span>
              <small>App Store review</small>
            </span>
          )}
          <div className="acts">
            {c.page && (
              <a className="go" href={c.page}>
                See what changed<span className="vh">: {c.name}</span>
              </a>
            )}
            <a className="out" href={c.site} target="_blank" rel="noopener" aria-label={`Visit website: ${c.name}, opens in a new tab`}>
              <span>Visit<span className="big"> website</span></span>
              <LeaveIcon />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

// Freelance sales page: recent client work, published prices, how a project
// runs, questions, contact. It doesn't link to the job portfolio.
export default function Home() {
  return (
    <Shell home>
      <main id="main">
        <section className="hero up">
          <h1>Apps and websites,<br />designed and shipped</h1>
          <div className="cta">
            <p className="sub">Fixed price. 2 to 6 weeks. You own every line.</p>
            <a className="btn" href={BOOKING_URL}>Book a fit call</a>
          </div>
        </section>

        <section id="work" aria-label="Work" className="up up2">
          <div className="row" tabIndex={0} role="region" aria-label="Projects, scroll sideways">
            {CARDS.map((c, i) => <ProjectCard key={c.name} c={c} first={i === 0} />)}
          </div>
          <div className="arrows" />
        </section>

        <section className="sec" aria-label="In numbers">
          <div className="stats">
            <div><b>12+</b><p>years shipping product</p></div>
            <div><b>&lt;24 hrs</b><p>analyst turnaround at Strider, down from two weeks.</p></div>
            <div><b>100%</b><p>code and IP ownership, yours from day one</p></div>
          </div>
        </section>

        <section className="sec" id="pricing">
          <h2>Start for $1,500. Pay the rest in three parts.</h2>
          <p className="lead">Fixed prices, published. Everything included.</p>
          <div className="plans">
            {PLANS.map((p) => (
              <article key={p.id} className={p.featured ? "plan hot" : "plan"}>
                <h3>{p.name}{p.featured && <span className="pop">Most popular</span>}</h3>
                <p className="price">{p.price}</p>
                <p className="per">{p.per}</p>
                <p className="tag">{p.tagline}</p>
                <ul>{p.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                <p className="good">{p.goodFor}{p.notFor && <><br />{p.notFor}</>}</p>
                <a className="btn" href="#contactme" data-type={p.projectType}>{p.cta}</a>
                <p className="note">{p.note}</p>
              </article>
            ))}
          </div>
          <div className="extra">
            {PLAN_EXTRAS.map((e) => (
              <a key={e.label} href="#contactme" data-type={e.projectType}>{e.label}<span>{e.value}</span></a>
            ))}
          </div>
        </section>

        <section className="sec" id="process">
          <div className="two">
            <div className="side">
              <h2>Four steps. No surprises.</h2>
              <p className="time">{CLIENT_TIME}</p>
            </div>
            <ol className="main steps">
              {PROCESS_STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="n">{i + 1}</span>
                  <div><h3>{s.title}</h3><p>{s.description}</p></div>
                  <span className="when">{s.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec" id="compare">
          <h2>Me, or everything else.</h2>
          <table>
            <thead>
              <tr><td />{COMPARISON.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
            </thead>
            <tbody>
              {COMPARISON.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.values.map((v, i) => <td key={i} data-l={COMPARISON.columns[i]}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="sec" id="services">
          <h2>AI speed. Human judgment.</h2>
          <div className="two">
            <div className="side stick">
              <img src="/home/portrait.webp" width={1050} height={747} loading="lazy" alt="Michael Davis, smiling, standing by a window" />
            </div>
            <div className="main">
              <div className="bio">
                <p>I&apos;m Michael Davis. I talk with you, work out what you need, design it and build it. You work with me the whole way, with no account managers and no handoff to juniors.</p>
                <p>AI writes the first draft. I review every line. It&apos;s how I got BreakOff, my own app, onto the App Store and Google Play, including Apple&apos;s Family Controls review.</p>
              </div>
              <h3 className="lab">What you get</h3>
              <div className="bens">
                {BENEFITS.map((b) => <div key={b.title}><h4>{b.title}</h4><p>{b.body}</p></div>)}
              </div>
              <h3 className="lab">Worked with</h3>
              <div className="logos">
                {LOGOS.map(([file, name, size, w, h]) => (
                  <div className="wl" key={name}>
                    <img src={`/home/${file}`} width={w} height={h} loading="lazy" alt={name} style={{ height: size }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="fit">
          <h2>Who this is for.</h2>
          <p className="lead">I would rather tell you no on a call than six weeks in.</p>
          <div className="fit">
            <div><h3>A good fit</h3><ul>{FIT_FOR.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="no"><h3>Not a fit</h3><ul>{FIT_NOT_FOR.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </section>

        <section className="sec" id="faq">
          <div className="two">
            <div className="side"><h2>Before you ask.</h2></div>
            <div className="main">
              {FAQS.map((f, i) => (
                <details key={f.question} open={i === 0}>
                  <summary>{f.question}<span aria-hidden="true" /></summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="pillw"><a href="#contactme" className="pill">Contact</a></div>

        <section className="contact" id="contactme">
          <h2>Tell me what you&apos;re building.</h2>
          <div className="sheet">
            <a className="btn" href={BOOKING_URL}>Book a 20-minute call</a>
            <p>You leave with a price and a start date.</p>
            <div className="or">or write to me</div>
            <form id="f">
              <label>First name<input id="first" name="first" required autoComplete="given-name" /></label>
              <label>Last name<input id="last" name="last" required autoComplete="family-name" /></label>
              <label className="w">Email<input id="email" name="email" type="email" required autoComplete="email" /></label>
              <label className="w">
                What do you need?
                <select id="type" name="type" required defaultValue="">
                  <option value="">Select a project type</option>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label className="w">
                Tell me about it
                <textarea id="msg" name="msg" required placeholder="What are you building, who is it for, and when do you want it live?" />
              </label>
              <button className="btn send w">Send it</button>
              <p className="w" id="st" role="status" style={{ color: "#A1A1A1", textAlign: "center" }}>I reply within one business day.</p>
            </form>
            <div className="links">
              <a className="ln" href={`mailto:${EMAIL}`}><span>Email</span><span>{EMAIL}</span></a>
              <a className="ln" href="https://www.linkedin.com/in/michaelausdavis/"><span>LinkedIn</span><span>linkedin.com/in/michaelausdavis</span></a>
            </div>
          </div>
        </section>
      </main>
      <Scripts page="home" />
    </Shell>
  );
}
