import {
  ArrowLeft01Icon,
  BellIcon,
  Building02Icon,
  CodeIcon,
  CustomizeIcon,
  Payment01Icon,
  PlugIcon,
  RefreshIcon,
  Shield01Icon,
  Tag01Icon,
  Timer01Icon,
  UserIcon,
  UsersIcon,
  type IconDefinition,
} from "@forgeron/icons";
import {
  Avatar,
  Button,
  Icon,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@forgeron/ui";
import { useState, type ReactNode } from "react";

const sections: ReadonlyArray<[string, ReadonlyArray<[string, IconDefinition]>]> = [
  [
    "Account",
    [
      ["Preferences", CustomizeIcon],
      ["Profile", UserIcon],
      ["Notifications", BellIcon],
    ],
  ],
  [
    "Administration",
    [
      ["Workspace", Building02Icon],
      ["Members", UsersIcon],
      ["Security", Shield01Icon],
      ["API", CodeIcon],
      ["Billing", Payment01Icon],
      ["Integrations", PlugIcon],
    ],
  ],
  [
    "Features",
    [
      ["Labels", Tag01Icon],
      ["Cycles", RefreshIcon],
      ["Response times", Timer01Icon],
    ],
  ],
];

const months = ["January", "April", "July", "October"].map((m) => ({ value: m, label: m }));
const lengths = ["1 week", "2 weeks", "3 weeks", "4 weeks"].map((m) => ({ value: m, label: m }));

function Row({
  label,
  help,
  htmlFor,
  children,
}: {
  label: string;
  help?: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="fg-frow">
      <div>
        {htmlFor ? <label htmlFor={htmlFor}>{label}</label> : <b>{label}</b>}
        {help ? <p>{help}</p> : null}
      </div>
      {children}
    </div>
  );
}

function Choice({
  items,
  value,
  label,
}: {
  items: ReadonlyArray<{ value: string; label: string }>;
  value: string;
  label: string;
}) {
  return (
    <Select items={items} defaultValue={value}>
      <SelectTrigger className="fg-frow-control" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((i) => (
          <SelectItem key={i.value} value={i.value}>
            {i.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default function Workspace() {
  const [here, setHere] = useState("Workspace");
  const [cycles, setCycles] = useState(true);
  return (
    <div className="fg-set">
      <aside className="fg-side" aria-label="Settings">
        <a className="fg-nav-i" href="#app" style={{ color: "var(--ink)" }}>
          <Icon icon={ArrowLeft01Icon} size={12} variant="mono" />
          Back to the app
        </a>
        {sections.map(([title, items]) => (
          <div key={title}>
            <div className="fg-nav-l">{title}</div>
            {items.map(([name, icon]) => (
              <a
                key={name}
                className="fg-nav-i"
                href={`#${name}`}
                aria-current={here === name ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setHere(name);
                }}
              >
                <Icon icon={icon} size={12} variant="mono" />
                {name}
              </a>
            ))}
          </div>
        ))}
      </aside>
      <div className="fg-set-body">
        <div className="fg-set-in">
          <div className="fg-b-col" style={{ gap: 6 }}>
            <h4 className="fg-b-h2 fg-b-h2-lg">Workspace</h4>
            <p className="fg-muted">These settings apply to every member of Atelier Nord.</p>
          </div>
          <section className="fg-sect">
            <h5 className="fg-b-h3">General</h5>
            <div className="fg-rows">
              <Row label="Logo" help="Square, 256 px at least.">
                <Avatar name="Atelier Nord" size={36} variant="ink" />
                <Button size="sm">Replace</Button>
              </Row>
              <Row label="Name" htmlFor="set-name">
                <Input id="set-name" defaultValue="Atelier Nord" className="fg-frow-control" />
              </Row>
              <Row
                label="Address"
                htmlFor="set-url"
                help="Changing the address breaks the links already shared."
              >
                <InputGroup className="fg-frow-control-wide">
                  <InputGroupAddon>
                    <InputGroupText>app.example.com/</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput id="set-url" defaultValue="atelier-nord" />
                </InputGroup>
              </Row>
              <Row label="Start of the fiscal year" help="Used to count quarters in reports.">
                <Choice items={months} value="January" label="Start of the fiscal year" />
              </Row>
            </div>
          </section>
          <section className="fg-sect">
            <h5 className="fg-b-h3">Cycles</h5>
            <div className="fg-rows">
              <Row label="Turn cycles on" help="Fixed-length periods of work, planned ahead.">
                <Switch checked={cycles} onCheckedChange={setCycles} aria-label="Turn cycles on" />
              </Row>
              <Row label="Length of a cycle">
                <Choice items={lengths} value="2 weeks" label="Length of a cycle" />
              </Row>
              <Row
                label="Carry unfinished issues over"
                help="They move to the next cycle when it closes."
              >
                <Switch defaultChecked aria-label="Carry unfinished issues over" />
              </Row>
              <Row
                label="Add issues finished outside a cycle"
                help="To the current cycle, or to the next one during a break."
              >
                <Switch aria-label="Add issues finished outside a cycle" />
              </Row>
            </div>
          </section>
          <section className="fg-sect">
            <h5 className="fg-b-h3">Danger zone</h5>
            <div className="fg-rows">
              <Row
                label="Delete the workspace"
                help="Deletes the issues, projects and comments for good."
              >
                <Button variant="danger">Delete the workspace</Button>
              </Row>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
