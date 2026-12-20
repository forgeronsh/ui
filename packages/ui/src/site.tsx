import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Button } from "./button";
import { cx } from "./cx";
import { Led } from "./led";
import { Logo } from "./logo";
import { PixelText } from "./pixel-text";
import { SiteBrand } from "./site-brand";

/* The shared frame of every Forgeron site: the rail, the header, the hero, the band and the foot. */

export interface SiteLink {
  label: string;
  href: string;
  /** Opens another site: an arrow follows the label. */
  external?: boolean;
}

/** A Forgeron Labs project, as the foot of every site lists it. */
export interface LabProject {
  id: string;
  /** Written as it reads after "forgeron /". */
  name: string;
  host: string;
  href: string;
  line: string;
}

/** The Labs projects, in the order of the foot. One list in the kit: a new project shows up on every site with the next release. */
export const LABS: ReadonlyArray<LabProject> = [
  {
    id: "ui",
    name: "ui",
    host: "ui.forgeron.sh",
    href: "https://ui.forgeron.sh",
    line: "The parts of every app.",
  },
  {
    id: "icons",
    name: "icons",
    host: "icons.forgeron.sh",
    href: "https://icons.forgeron.sh",
    line: "Pixel icons on one grid.",
  },
  {
    id: "font",
    name: "font",
    host: "font.forgeron.sh",
    href: "https://font.forgeron.sh",
    line: "Forgeron Sans, the pixel face.",
  },
  {
    id: "blueprints",
    name: "blueprints",
    host: "blueprint.forgeron.sh",
    href: "https://blueprint.forgeron.sh",
    line: "Isometric scenes, written as text.",
  },
];

export interface SiteFooterColumn {
  title: string;
  links: ReadonlyArray<SiteLink>;
}

/** The columns every site shares after its own. */
export const SITE_COLUMNS: ReadonlyArray<SiteFooterColumn> = [
  {
    title: "Forgeron",
    links: [
      { label: "forgeron.sh", href: "https://forgeron.sh", external: true },
      { label: "Stackforge", href: "https://github.com/forgeronsh/stackforge", external: true },
      { label: "GitHub", href: "https://github.com/forgeronsh", external: true },
    ],
  },
];

/* ---------- SiteRail ---------- */

/** The page's column, ruled on both sides, on the dotted field of a Labs site. */
export function SiteRail({ className, ...rest }: ComponentProps<"div">) {
  return <div data-slot="site-rail" className={cx("fg-rail fg-site-rail", className)} {...rest} />;
}

/** The field around the rail: wrap header, rail and footer in it. */
export function SiteFrame({ className, ...rest }: ComponentProps<"div">) {
  return <div data-slot="site-frame" className={cx("fg-site-frame", className)} {...rest} />;
}

/* ---------- SiteHeader ---------- */

export interface SiteHeaderProps extends Omit<ComponentProps<"header">, "children"> {
  /** The name after "forgeron /", as written: "blueprints". */
  site: string;
  /** The pages, in the middle. */
  nav?: ReadonlyArray<SiteLink>;
  /** The href of the page being shown: it is marked as current. */
  current?: string;
  /** The one primary key, on the right: "Download", "Install". */
  action: SiteLink;
  /** Where the lockup leads. */
  home?: string;
}

/** The header of every Forgeron site: the lockup on the left, the pages in the middle, one primary key on the right. */
export function SiteHeader({
  site,
  nav = [],
  current,
  action,
  home = "/",
  className,
  ...rest
}: SiteHeaderProps) {
  return (
    <header data-slot="site-header" className={cx("fg-site-head", className)} {...rest}>
      <div className="fg-site-head-in">
        <SiteBrand site={site} href={home} keepCase />
        <nav className="fg-site-head-nav" aria-label="Pages">
          {nav.map((l) => (
            <Button
              key={l.href}
              size="sm"
              variant="ghost"
              href={l.href}
              aria-current={l.href === current ? "page" : undefined}
            >
              {l.label}
            </Button>
          ))}
        </nav>
        <span className="fg-site-head-act">
          <Button size="sm" variant="primary" href={action.href}>
            {action.label}
          </Button>
        </span>
      </div>
    </header>
  );
}

/* ---------- SiteHero ---------- */

export interface SiteHeroProps extends Omit<ComponentProps<"section">, "title"> {
  /** A line above the title: the version, the licence. */
  tag?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  /** The buttons, under the lead. */
  actions?: ReactNode;
  /**
   * The shape of the hero. `center`: everything centred, the stage below. `split`: the words on the
   * left, the stage on the right. `stage`: the stage first, full width, and a short title under it.
   * A product picks one and keeps its text short.
   */
  variant?: "center" | "split" | "stage";
}

/** The centred hero: tag, title, lead, buttons; the product's own stage goes in the children. */
export function SiteHero({
  tag,
  title,
  lead,
  actions,
  variant = "center",
  className,
  children,
  ...rest
}: SiteHeroProps) {
  const words = (
    <div className="fg-site-hero-words">
      {tag ? <div className="fg-site-hero-tag">{tag}</div> : null}
      <div className="fg-site-hero-title">{title}</div>
      {lead ? <p className="fg-site-hero-lead">{lead}</p> : null}
      {actions ? <div className="fg-site-hero-act">{actions}</div> : null}
    </div>
  );
  const stage = children ? <div className="fg-site-hero-stage">{children}</div> : null;
  return (
    <section
      data-slot="site-hero"
      data-variant={variant}
      className={cx("fg-site-hero", className)}
      {...rest}
    >
      {variant === "stage" ? (
        <>
          {stage}
          {words}
        </>
      ) : (
        <>
          {words}
          {stage}
        </>
      )}
    </section>
  );
}

/* ---------- SiteBand ---------- */

export interface SiteBandProps extends Omit<ComponentProps<"div">, "children"> {
  /** The coordinate, "0.1". */
  index: string;
  name: string;
  meta?: string;
}

/** The hatched band between sections, with its coordinates: "/0.1 → Tester  [ type anything ]". */
export function SiteBand({ index, name, meta, className, ...rest }: SiteBandProps) {
  return (
    <div data-slot="site-band" className={cx("fg-band fg-site-band", className)} {...rest}>
      <span>
        /{index} → {name}
      </span>
      {meta ? <span>[ {meta} ]</span> : null}
    </div>
  );
}

/* ---------- SiteFooter ---------- */

export interface SiteFooterProps extends Omit<ComponentProps<"footer">, "children" | "about"> {
  /** `full` for a site, `compact` (one line) for a console or an app. */
  variant?: "full" | "compact";
  /** The Labs project the page belongs to, marked "here" in the row. */
  current?: string;
  /** Show the row of Labs projects (full only). Default true. */
  labs?: boolean;
  /** The site's own column, first. */
  own?: SiteFooterColumn;
  /** The columns after it. Default `SITE_COLUMNS`. */
  columns?: ReadonlyArray<SiteFooterColumn>;
  /** The line under the logo (full only). */
  about?: ReactNode;
  /** The service status, with a coloured LED. */
  status?: { label: string; href?: string; tone?: "success" | "warning" | "danger" };
  /** The theme control of the site (a `Segmented`, say), shown in the foot. */
  theme?: ReactNode;
  /** The big pixel FORGERON at the bottom, a link to forgeron.sh (full only). Default true. */
  wordmark?: boolean;
  /** The last line, left: the copyright. */
  copyright?: ReactNode;
  /** The last line, right: the version, the licence. */
  note?: ReactNode;
  /** The links of the compact form. */
  links?: ReadonlyArray<SiteLink>;
}

/* The wordmark dissolves downwards: bands of an ordered (Bayer) dither hide more and more of it. */
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const BANDS = [0, 3, 6, 9, 12, 14];

function tile(hidden: number): string {
  let rects = "";
  for (let y = 0; y < 4; y++)
    for (let x = 0; x < 4; x++)
      if ((BAYER[y]?.[x] ?? 0) < hidden) rects += `<rect x='${x}' y='${y}' width='1' height='1'/>`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='4' height='4' shape-rendering='crispEdges'>${rects}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function Veil() {
  return (
    <span className="fg-site-veil" aria-hidden="true">
      {BANDS.map((n) => (
        <span key={n} style={{ maskImage: tile(n), WebkitMaskImage: tile(n) }} />
      ))}
    </span>
  );
}

function FootLink({ l }: { l: SiteLink }) {
  return (
    <a href={l.href} {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {l.label}
      {l.external ? <span aria-hidden="true"> ↗</span> : null}
    </a>
  );
}

function Status({ status }: { status: NonNullable<SiteFooterProps["status"]> }) {
  const inner = (
    <>
      <Led tone={status.tone ?? "success"} />
      {status.label}
    </>
  );
  return status.href ? (
    <a className="fg-site-foot-status" href={status.href}>
      {inner}
    </a>
  ) : (
    <span className="fg-site-foot-status">{inner}</span>
  );
}

/** The foot shared by every Forgeron site and app: the Labs row, the columns, the status, the theme and the wordmark. */
export function SiteFooter({
  variant = "full",
  current,
  labs = true,
  own,
  columns = SITE_COLUMNS,
  about = "Open source tools from the Forgeron forge. Made in France.",
  status,
  theme,
  wordmark = true,
  copyright = "© 2026 Forgeron",
  note,
  links = [],
  className,
  ...rest
}: SiteFooterProps) {
  if (variant === "compact") {
    return (
      <footer data-slot="site-footer" className={cx("fg-site-foot-compact", className)} {...rest}>
        <Logo variant="symbol" size={16} aria-hidden="true" role="presentation" />
        <span className="fg-site-foot-dim">{copyright}</span>
        <nav className="fg-site-foot-links" aria-label="Forgeron">
          {links.map((l) => (
            <FootLink key={l.href} l={l} />
          ))}
        </nav>
        <span className="fg-site-foot-grow" />
        {status ? <Status status={status} /> : null}
        {theme}
      </footer>
    );
  }
  const cols = own ? [own, ...columns] : columns;
  return (
    <footer data-slot="site-footer" className={cx("fg-site-foot", className)} {...rest}>
      {labs ? (
        <>
          <SiteBand index="F" name="Forgeron Labs" meta={`${LABS.length} open source projects`} />
          <ul className="fg-site-labs">
            {LABS.map((p) => (
              <li key={p.id} data-here={p.id === current ? "" : undefined}>
                <a href={p.href} aria-current={p.id === current ? "page" : undefined}>
                  <span className="fg-site-labs-top">
                    <PixelText
                      text={p.name}
                      keepCase
                      className="fg-site-labs-name"
                      label={p.name}
                    />
                    <span className="fg-site-foot-dim" aria-hidden="true">
                      {p.id === current ? "here" : "↗"}
                    </span>
                  </span>
                  <span className="fg-site-labs-line">{p.line}</span>
                  <span className="fg-site-foot-dim fg-site-foot-mono">{p.host}</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <div className="fg-site-foot-cols" style={{ "--fg-foot-cols": cols.length } as CSSProperties}>
        <div className="fg-site-foot-about">
          <Logo variant="horizontal" size={28} />
          <p>{about}</p>
          {status ? <Status status={status} /> : null}
          {theme}
        </div>
        {cols.map((c) => (
          <nav key={c.title} className="fg-site-foot-col" aria-label={c.title}>
            <b>{c.title}</b>
            {c.links.map((l) => (
              <FootLink key={l.href + l.label} l={l} />
            ))}
          </nav>
        ))}
      </div>
      {wordmark ? (
        <a className="fg-site-wordmark" href="https://forgeron.sh" aria-label="forgeron.sh">
          <PixelText text="FORGERON" bold />
          <Veil />
        </a>
      ) : null}
      <div className="fg-site-foot-line fg-site-foot-mono">
        <span>{copyright}</span>
        <span className="fg-site-foot-grow" />
        {note ? <span>{note}</span> : null}
      </div>
    </footer>
  );
}
