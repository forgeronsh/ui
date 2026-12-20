import type { ComponentProps } from "react";
import { cx } from "./cx";
import { Logo } from "./logo";
import { PixelText } from "./pixel-text";

export interface SiteBrandProps extends Omit<ComponentProps<"a">, "children"> {
  /** The site's name, as it reads after the slash: "icons", "ui", "font", "blueprints". */
  site: string;
  /** Height of the anvil in px. */
  size?: number;
  /** Write the name as given ("blueprints") instead of in capitals. */
  keepCase?: boolean;
}

/**
 * The header lockup of every Forgeron site: the anvil alone (never the word), a slash, the site's name in the
 * pixel face ("[anvil] / icons"). One component, so no site draws it its own way.
 */
export function SiteBrand({
  site,
  size = 21,
  href = "/",
  keepCase,
  className,
  ...rest
}: SiteBrandProps) {
  return (
    <a
      data-slot="site-brand"
      className={cx("fg-site-brand", className)}
      href={href}
      aria-label={`Forgeron ${site}, home`}
      {...rest}
    >
      <Logo variant="symbol" size={size} aria-hidden="true" role="presentation" />
      <svg
        className="fg-site-brand-sep"
        width={Math.round(size * 0.45)}
        height={size}
        viewBox="0 0 10 21"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M9 0L1 21" stroke="currentColor" strokeWidth="3" fill="none" />
      </svg>
      <PixelText
        text={site}
        keepCase={keepCase}
        className="fg-site-brand-name"
        style={{ height: Math.max(7, Math.round(size / 7) * 7) * (keepCase ? 11 / 7 : 1) }}
      />
    </a>
  );
}
