import { SiteFooter, type SiteLink } from "@forgeron/ui";
import { ThemeSwitch } from "./ThemeSwitch";

/** The shared Forgeron foot, with the gallery's own column and its theme control. */
export function GalleryFooter({
  links,
  compact = false,
}: {
  links: ReadonlyArray<SiteLink>;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <SiteFooter variant="compact" copyright="@forgeron/ui · Apache 2.0" theme={<ThemeSwitch />} />
    );
  }
  return (
    <SiteFooter
      current="ui"
      own={{ title: "ui", links }}
      theme={<ThemeSwitch />}
      note="@forgeron/ui · Apache-2.0"
    />
  );
}
