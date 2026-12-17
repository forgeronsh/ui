import {
  Calendar01Icon,
  GitBranchIcon,
  Mail01Icon,
  Message01Icon,
  TableIcon,
  ZapIcon,
  type IconDefinition,
} from "@forgeron/icons";
import { Button, Icon, PixelLoader, Toaster, useToast } from "@forgeron/ui";
import { useState } from "react";

interface Service {
  name: string;
  icon: IconDefinition;
  what: string;
  on: boolean;
}

const SERVICES: ReadonlyArray<Service> = [
  {
    name: "Code repository",
    icon: GitBranchIcon,
    on: true,
    what: "Links branches and merge requests to issues, and closes the issue on merge.",
  },
  {
    name: "Team chat",
    icon: Message01Icon,
    on: true,
    what: "Creates an issue from a message and posts project updates to a channel.",
  },
  {
    name: "Calendar",
    icon: Calendar01Icon,
    on: false,
    what: "Shows due dates and cycles in each member’s calendar.",
  },
  {
    name: "Support inbox",
    icon: Mail01Icon,
    on: false,
    what: "Turns a request received by email into an issue, with the thread attached.",
  },
  {
    name: "Spreadsheet",
    icon: TableIcon,
    on: false,
    what: "Exports a view every night to a shared sheet.",
  },
  {
    name: "Webhooks",
    icon: ZapIcon,
    on: false,
    what: "Sends every issue change to an address of your choice.",
  },
];

function Cards() {
  const toast = useToast();
  const [on, setOn] = useState<ReadonlySet<string>>(
    new Set(SERVICES.filter((s) => s.on).map((s) => s.name)),
  );
  const [pending, setPending] = useState<string | null>(null);
  const connect = (name: string) => {
    setPending(name);
    window.setTimeout(() => {
      setPending(null);
      setOn((s) => new Set(s).add(name));
      toast.add({ title: `${name} connected`, type: "success" });
    }, 1200);
  };

  return (
    <div className="fg-integ">
      {SERVICES.map((s) => {
        const connected = on.has(s.name);
        return (
          <div key={s.name} className="fg-slab">
            <div className="fg-b-row">
              <span className="fg-tile-i">
                <Icon icon={s.icon} size={12} variant="mono" />
              </span>
              <span className={connected ? "fg-ledtext fg-c-green" : "fg-ledtext"}>
                {connected ? "Connected" : "Inactive"}
              </span>
            </div>
            <b>{s.name}</b>
            <p className="fg-muted">{s.what}</p>
            {connected ? (
              <Button size="sm">Manage</Button>
            ) : (
              <Button
                size="sm"
                variant="primary"
                disabled={pending !== null}
                onClick={() => connect(s.name)}
              >
                {pending === s.name ? (
                  <>
                    <PixelLoader pattern="orbit" size="sm" />
                    Connecting…
                  </>
                ) : (
                  "Connect"
                )}
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Integrations() {
  return (
    <Toaster>
      <Cards />
    </Toaster>
  );
}
