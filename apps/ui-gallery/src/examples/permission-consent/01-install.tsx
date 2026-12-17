import { Badge, Button, Checkbox, Segmented, Toaster, useToast } from "@forgeron/ui";
import { useState } from "react";

type Level = "basic" | "sensitive" | "system";
interface Perm {
  id: string;
  what: string;
  detail: string;
  level: Level;
}

const PERMS: ReadonlyArray<Perm> = [
  {
    id: "people",
    what: "See who is in the organization",
    detail: "Names, teams and roles",
    level: "basic",
  },
  {
    id: "mail",
    what: "Send email as the organization",
    detail: "From tools@, to anyone",
    level: "sensitive",
  },
  {
    id: "files",
    what: "Read and write the shared files",
    detail: "Every folder of the drive",
    level: "sensitive",
  },
  {
    id: "admin",
    what: "Change who can sign in",
    detail: "Members, roles and invitations",
    level: "system",
  },
];
const LEVEL: Record<Level, { label: string; tone: "neutral" | "warning" | "danger" }> = {
  basic: { label: "Basic", tone: "neutral" },
  sensitive: { label: "Sensitive", tone: "warning" },
  system: { label: "System", tone: "danger" },
};

function Sheet() {
  const toast = useToast();
  const [who, setWho] = useState("verified");
  const [ticked, setTicked] = useState<ReadonlySet<string>>(new Set());
  const unverified = who === "unverified";
  // An unverified app never gets a system permission, and each sensitive one is ticked by hand.
  const toTick = PERMS.filter((p) => p.level === "sensitive");
  const ready = !unverified || toTick.every((p) => ticked.has(p.id));
  const tick = (id: string) =>
    setTicked((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <div className="fg-b-col" style={{ gap: 12, alignItems: "center" }}>
      <Segmented
        label="Publisher"
        value={who}
        onChange={(v) => {
          setWho(v);
          setTicked(new Set());
        }}
        options={[
          { value: "verified", label: "Verified publisher" },
          { value: "unverified", label: "Unverified" },
        ]}
      />
      <div className="fg-backdrop">
        <div className="fg-faux" aria-hidden="true">
          {[34, 72, 56, 66, 44, 60].map((w, i) => (
            <div key={i} className="fg-ph" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="fg-scrim" aria-hidden="true" />
        <div className="fg-float fg-consent" role="dialog" aria-label="Install Planning">
          <header className="fg-consent-h">
            <span className="fg-consent-mark" aria-hidden="true">
              P
            </span>
            <span className="fg-b-col">
              <b className="fg-b-h3">Planning 3.1.0</b>
              <span className="fg-faint">
                {unverified ? "By an unknown publisher" : "By Atelier Logiciel, Lyon"}
              </span>
            </span>
          </header>

          <p className="fg-consent-trust" data-trust={who}>
            <Badge tone={unverified ? "warning" : "success"} dot>
              {unverified ? "Unverified" : "Verified"}
            </Badge>
            <span>
              {unverified
                ? "Nobody checked who made it. Read each permission: your choice goes in the audit log, with your name."
                : "Forgeron checked the publisher and the build. The code matches what was reviewed."}
            </span>
          </p>

          <b className="fg-consent-l">It will be able to</b>
          <ul className="fg-consent-perms">
            {PERMS.map((p) => {
              const refused = unverified && p.level === "system";
              const ask = unverified && p.level === "sensitive";
              return (
                <li key={p.id} data-refused={refused || undefined}>
                  {ask ? (
                    <Checkbox
                      label={<span className="fg-sr">Allow: {p.what}</span>}
                      checked={ticked.has(p.id)}
                      onChange={() => tick(p.id)}
                    />
                  ) : (
                    <span className="fg-consent-dot" aria-hidden="true" />
                  )}
                  <span className="fg-b-col fg-grow">
                    <span className="fg-consent-what">{p.what}</span>
                    <span className="fg-faint">
                      {refused ? "Never given to an unverified app" : p.detail}
                    </span>
                  </span>
                  <Badge tone={LEVEL[p.level].tone}>{LEVEL[p.level].label}</Badge>
                </li>
              );
            })}
          </ul>

          <footer className="fg-consent-f">
            <span className="fg-faint fg-grow">
              {ready
                ? "You can take any permission back later, in Apps."
                : `Tick the ${toTick.length} sensitive permissions to go on.`}
            </span>
            <Button variant="ghost">Cancel</Button>
            <Button
              variant="primary"
              disabled={!ready}
              onClick={() => toast.add({ title: "Planning installed", type: "success" })}
            >
              {unverified ? "Install anyway" : "Install"}
            </Button>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default function Consent() {
  return (
    <Toaster>
      <Sheet />
    </Toaster>
  );
}
