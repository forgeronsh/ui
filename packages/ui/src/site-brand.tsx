import type { ComponentProps } from "react";
import { cx } from "./cx";
import { Logo } from "./logo";
import { PixelText } from "./pixel-text";

export interface SiteBrandProps extends Omit<ComponentProps<"a">, "children"> {
  /** The site's name, as it reads after the slash: "icons", "ui", "font", "blueprints". */
  site: string;
  /** Height of the anvil in px. */
  size?: number;
}

/**
 * The header lockup of every Forgeron site: the horizontal logo, a slash, the site's name in the
 * pixel face ("forgeron / icons"). One component, so no site draws it its own way.
 */
export function SiteBrand({ site, size = 22, href = "/", className, ...rest }: SiteBrandProps) {
  return (
    <a
      data-slot="site-brand"
      className={cx("fg-site-brand", className)}
      href={href}
      aria-label={`Forgeron ${site}, home`}
      {...rest}
    >
      <Logo variant="horizontal" size={size} aria-hidden="true" role="presentation" />
      <span className="fg-site-brand-sep" aria-hidden="true">
        /
      </span>
      <PixelText
        text={site}
        className="fg-site-brand-name"
        style={{ height: Math.round(size * 0.5) }}
      />
    </a>
  );
}
