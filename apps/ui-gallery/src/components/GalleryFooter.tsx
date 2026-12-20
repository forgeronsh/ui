import { SiteFooter, type SiteLink } from "@forgeron/ui";
import { ThemeSwitch } from "./ThemeSwitch";

/** The shared Forgeron foot, with the gallery's own column and its theme control. */
export function GalleryFooter({ links }: { links: ReadonlyArray<SiteLink> }) {
  return (
    <SiteFooter
      current="ui"
      own={{ title: "ui", links }}
      theme={<ThemeSwitch />}
      note="@forgeron/ui · Apache-2.0"
    />
  );
}
