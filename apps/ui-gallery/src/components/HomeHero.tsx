import { Button, CommandLine, SiteHero, Title } from "@forgeron/ui";

/** The home page's hero: the shared site hero, with the install command as its stage. */
export function HomeHero({ install }: { install: string }) {
  return (
    <SiteHero
      tag="Apache-2.0 · React · light and dark"
      title={
        <Title as="h1" size="h2">
          The parts of every app
        </Title>
      }
      lead="Identity, primitives and blocks of Forgeron apps, in the Trame style. Install what you use, read the source, own it."
      actions={
        <>
          <Button variant="primary" href="/docs/installation">
            Install
          </Button>
          <Button href="/identity/logo">Identity</Button>
        </>
      }
    >
      <CommandLine>{install}</CommandLine>
    </SiteHero>
  );
}
