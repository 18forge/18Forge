import Image from "next/image";
import { closing, footer, nav, site, work, type WorkItem } from "./content";
import { BackToTop } from "./back-to-top";
import { Chat } from "./chat";
import { Monogram } from "./logo";
import { SiteNav } from "./site-nav";

// Header, footer and closing shared by every page.

export const mailto = `mailto:${site.contactEmail}`;

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#content">
        {nav.skip}
      </a>
      <SiteHeader />
      <main id="content">{children}</main>
      <SiteFooter />
      <BackToTop label={footer.backToTop} />
    </>
  );
}

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="wordmark" href="/">
          <Monogram className="mark" />
          <span className="visually-hidden">18 </span>
          Forge
        </a>
        <SiteNav />
        <div className="header-actions">
          {/* The assistant only appears once its API key is set on the host. */}
          {process.env.ANTHROPIC_API_KEY && <Chat />}
          <a className="header-email" href={mailto}>
            {site.contactEmail}
          </a>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <span className="footer-brand">
        <span>©&nbsp;{year}</span>
        <span className="footer-logo">
          <Monogram className="mark" />
          <span className="visually-hidden">18 </span>
          Forge
        </span>
      </span>
      <a className="footer-credit" href="/">
        {footer.credit}
        <Monogram className="mark" />
        <span className="visually-hidden">18</span>
      </a>
      <a className="text-link footer-email" href={mailto}>
        {site.contactEmail}
      </a>
    </footer>
  );
}

// The invitation that ends every page.
export function Closing({ title, note = false }: { title: string; note?: boolean }) {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <h2 id="closing-title">{title}</h2>
      {note && <p className="closing-body">{closing.body}</p>}
      <a className="closing-email" href={mailto}>
        {site.contactEmail}
      </a>
    </section>
  );
}

// A screenshot of the site.
export function WorkShot({ item, eager = false }: { item: WorkItem; eager?: boolean }) {
  return (
    <span className="work-shot">
      <Image
        src={item.image}
        alt={`The ${item.name} ${item.label.toLowerCase().includes("app") ? "app" : "website"}`}
        width={1600}
        height={1000}
        sizes="(max-width: 760px) 100vw, (max-width: 1240px) 70vw, 900px"
        priority={eager}
      />
    </span>
  );
}

export const workHref = (item: WorkItem) => `${work.path}#${item.slug}`;

export const findWork = (names: string[]) =>
  names.flatMap((name) => work.items.filter((item) => item.name === name));

// A short, comma separated list of project names, each linking to its
// entry on /portfolio.
export function WorkLinks({ items }: { items: WorkItem[] }) {
  return (
    <>
      {items.map((item, i) => (
        <span key={item.slug}>
          {i > 0 && ", "}
          <a className="inline-link" href={workHref(item)}>
            {item.name}
          </a>
        </span>
      ))}
    </>
  );
}
