import { SiteFooter } from "@forgeron/ui";
import { ThemeSwitch } from "./ThemeSwitch";

/** The foot of the landing page: the big one. Every other page has the one-line foot with the theme. */
export function Footer({ compact }: { compact: boolean }) {
  if (compact) {
    return (
      <SiteFooter
        variant="compact"
        copyright="Forgeron · © 2026 · Apache 2.0"
        theme={<ThemeSwitch />}
      />
    );
  }
  return (
    <SiteFooter
      current="ui"
      own={{
        title: "UI",
        links: [
          { label: "Components", href: "/components/button" },
          { label: "Foundations", href: "/foundations" },
          { label: "Registry", href: "/registry" },
          { label: "Source", href: "https://github.com/forgeronsh/ui", external: true },
        ],
      }}
    />
  );
}
