// Trame's banner (`.banner`): a slab at the top of a page or a pane that stays while the situation
// lasts (a trial that ends, a payment that failed), with the one thing to do about it.

import type { IconDefinition } from "@forgeron/icons";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";
import { Icon } from "./icon";

export interface BannerProps extends Omit<ComponentProps<"div">, "className" | "children"> {
  /** A pixel icon before the text. */
  icon?: IconDefinition;
  /** A small button at the end: the thing to do next. */
  action?: ReactNode;
  className?: string;
  children?: ReactNode;
}

/** An icon, one sentence, one action. */
export function Banner({ icon, action, className, children, ...rest }: BannerProps) {
  return (
    <div data-slot="banner" role="status" {...rest} className={cx("fg-banner", className)}>
      {icon ? <Icon icon={icon} size={12} variant="mono" /> : null}
      <span className="fg-banner-text">{children}</span>
      {action}
    </div>
  );
}
