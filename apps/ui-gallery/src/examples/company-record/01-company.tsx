import {
  Activity01Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  Building02Icon,
  Calendar01Icon,
  ChartUpIcon,
  Clock01Icon,
  Doc01Icon,
  HistoryIcon,
  KanbanIcon,
  ListIcon,
  Mail01Icon,
  PencilIcon,
  PlusIcon,
  StarIcon,
  UsersIcon,
  type IconDefinition,
} from "@forgeron/icons";
import {
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Count,
  Icon,
  IconButton,
  Led,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsList,
  TabsTrigger,
  type AvatarHue,
} from "@forgeron/ui";
import { useState, type ReactNode } from "react";

type Tab = "overview" | "activity" | "contacts" | "notes";

const ic = (icon: IconDefinition) => <Icon icon={icon} size={12} variant="mono" />;

function Event({ icon, children }: { icon: IconDefinition; children: ReactNode }) {
  return (
    <div className="fg-tl-i">
      <span className="fg-tl-ic">{ic(icon)}</span>
      <div>{children}</div>
    </div>
  );
}

const CONTACTS: ReadonlyArray<{
  name: string;
  hue: AvatarHue;
  role: string;
  last: string;
  tie: [string, "success" | "accent" | "warning"];
}> = [
  {
    name: "Lou Perrin",
    hue: "green",
    role: "Head of product",
    last: "3 hours ago",
    tie: ["Very strong", "success"],
  },
  {
    name: "Malo Brun",
    hue: "amber",
    role: "Engineering lead",
    last: "6 days ago",
    tie: ["Good", "accent"],
  },
  {
    name: "Anouk Rey",
    hue: "vio",
    role: "Procurement",
    last: "1 month ago",
    tie: ["Weak", "warning"],
  },
];

export default function Company() {
  const [tab, setTab] = useState<Tab>("overview");
  return (
    <div className="fg-frame">
      <div className="fg-tb">
        <Breadcrumb
          items={[
            {
              label: (
                <span className="fg-b-row" style={{ gap: 6 }}>
                  {ic(Building02Icon)}Companies
                </span>
              ),
              href: "#companies",
            },
            { label: <b>Halte Studio</b> },
          ]}
        />
        <IconButton icon={StarIcon} label="Add to favourites" size="sm" />
        <span className="fg-tb-end">
          <span className="fg-faint fg-mono" style={{ marginRight: 6 }}>
            1 / 6
          </span>
          <IconButton icon={ArrowUp01Icon} label="Previous record" size="sm" />
          <IconButton icon={ArrowDown01Icon} label="Next record" size="sm" />
          <Button size="sm">
            {ic(Mail01Icon)}
            Write an email
          </Button>
        </span>
      </div>
      <div className="fg-rec-g">
        <div className="fg-rec-main">
          <div className="fg-rec-id">
            <Avatar name="Halte Studio" size={36} hue="blue" />
            <div>
              <h4 className="fg-b-h2">Halte Studio</h4>
              <span className="fg-muted">Product design studio, Nantes</span>
            </div>
            <span className="fg-b-row">
              <Badge tone="success" dot>
                Active account
              </Badge>
              <Badge variant="plain" tone="warning" dot>
                B2B
              </Badge>
              <Badge variant="plain" tone="violet" dot>
                SaaS
              </Badge>
            </span>
          </div>
          <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)}>
            <TabsList>
              <TabsTrigger value="overview">{ic(Activity01Icon)}Overview</TabsTrigger>
              <TabsTrigger value="activity">
                {ic(HistoryIcon)}Activity <Count value={12} />
              </TabsTrigger>
              <TabsTrigger value="contacts">
                {ic(UsersIcon)}Contacts <Count value={3} />
              </TabsTrigger>
              <TabsTrigger value="notes">
                {ic(Doc01Icon)}Notes <Count value={2} />
              </TabsTrigger>
            </TabsList>
          </Tabs>
          {tab === "overview" ? (
            <div className="fg-panel" key="overview">
              <div className="fg-hl">
                <div className="fg-slab">
                  <span className="fg-hl-l">{ic(Activity01Icon)}Relationship</span>
                  <b className="fg-hl-v">
                    <Led tone="success" />
                    Very strong
                  </b>
                </div>
                <div className="fg-slab">
                  <span className="fg-hl-l">{ic(Clock01Icon)}Last exchange</span>
                  <b className="fg-hl-v">3 hours ago</b>
                </div>
                <div className="fg-slab">
                  <span className="fg-hl-l">{ic(Calendar01Icon)}Next step</span>
                  <b className="fg-hl-v">Demo on Dec 18</b>
                </div>
                <div className="fg-slab">
                  <span className="fg-hl-l">{ic(ChartUpIcon)}Estimated ARR</span>
                  <b className="fg-hl-v">€184,000</b>
                </div>
              </div>
              <span className="fg-b-h3">Recent activity</span>
              <div className="fg-tl">
                <Event icon={Mail01Icon}>
                  <b>Camille Roux</b> got a reply from Lou Perrin{" "}
                  <span className="fg-faint">3 hours ago</span>
                </Event>
                <Event icon={Calendar01Icon}>
                  <b>Inès Morel</b> scheduled a demo <span className="fg-faint">yesterday</span>
                </Event>
                <Event icon={PencilIcon}>
                  <b>Sacha Lemaire</b> moved the headcount to 51-250{" "}
                  <span className="fg-faint">4 days ago</span>
                </Event>
              </div>
            </div>
          ) : null}
          {tab === "activity" ? (
            <div className="fg-panel" key="activity">
              <div className="fg-tl">
                <Event icon={Mail01Icon}>
                  <b>Camille Roux</b> got a reply from Lou Perrin{" "}
                  <span className="fg-faint">3 hours ago</span>
                  <div className="fg-diff" style={{ display: "block" }}>
                    “Thursday 3 pm works for us, there will be three of us.”
                  </div>
                </Event>
                <Event icon={Calendar01Icon}>
                  <b>Inès Morel</b> scheduled a demo for December 18{" "}
                  <span className="fg-faint">yesterday</span>
                </Event>
                <Event icon={PencilIcon}>
                  <b>Sacha Lemaire</b> changed the headcount{" "}
                  <span className="fg-faint">4 days ago</span>
                  <div className="fg-diff">
                    11-50
                    <span className="fg-faint">{ic(ArrowRight01Icon)}</span>
                    51-250
                  </div>
                </Event>
                <Event icon={PlusIcon}>
                  <b>Sacha Lemaire</b> created the record{" "}
                  <span className="fg-faint">2 months ago</span>
                </Event>
              </div>
            </div>
          ) : null}
          {tab === "contacts" ? (
            <div className="fg-panel" key="contacts">
              <Table className="fg-table-plain">
                <TableHeader>
                  <TableRow>
                    <TableHead>Person</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Last exchange</TableHead>
                    <TableHead>Relationship</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {CONTACTS.map((c) => (
                    <TableRow key={c.name}>
                      <TableCell>
                        <span className="fg-cell">
                          <Avatar name={c.name} hue={c.hue} />
                          <b style={{ fontWeight: 500 }}>{c.name}</b>
                        </span>
                      </TableCell>
                      <TableCell>{c.role}</TableCell>
                      <TableCell>{c.last}</TableCell>
                      <TableCell>
                        <span className="fg-state">
                          <Led tone={c.tie[1]} />
                          {c.tie[0]}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : null}
          {tab === "notes" ? (
            <div className="fg-panel" key="notes">
              <div className="fg-slab fg-note">
                <div className="fg-b-row">
                  <b style={{ fontWeight: 600 }}>Demo plan</b>
                  <span className="fg-faint fg-sp" style={{ fontSize: 12 }}>
                    Inès Morel, yesterday
                  </span>
                </div>
                <p className="fg-muted">
                  Show the command palette and the CSV import. Three people on Halte’s side,
                  including the head of product.
                </p>
              </div>
              <div className="fg-slab fg-note">
                <div className="fg-b-row">
                  <b style={{ fontWeight: 600 }}>First call</b>
                  <span className="fg-faint fg-sp" style={{ fontSize: 12 }}>
                    Sacha Lemaire, 2 months ago
                  </span>
                </div>
                <p className="fg-muted">
                  A team of 60, tracking work in a spreadsheet today. Main need: a view per cycle.
                </p>
              </div>
            </div>
          ) : null}
        </div>
        <aside className="fg-tk-side" aria-label="Details">
          <div>
            <div className="fg-tk-side-l">Details</div>
            <dl className="fg-props">
              <dt>Domain</dt>
              <dd>
                <a className="fg-cell-link" href="#domain">
                  halte.example
                </a>
              </dd>
              <dt>Categories</dt>
              <dd>
                <Badge variant="plain" tone="warning" dot>
                  B2B
                </Badge>
                <Badge variant="plain" tone="violet" dot>
                  SaaS
                </Badge>
              </dd>
              <dt>Headcount</dt>
              <dd>51-250</dd>
              <dt>Owner</dt>
              <dd>
                <span className="fg-cell">
                  <Avatar name="Sacha Lemaire" hue="blue" />
                  Sacha Lemaire
                </span>
              </dd>
              <dt>Created</dt>
              <dd>Oct 12, 2026</dd>
            </dl>
          </div>
          <div>
            <div className="fg-tk-side-l">Lists</div>
            <div className="fg-b-col" style={{ gap: 6 }}>
              <span className="fg-state">
                {ic(ListIcon)}
                Followed accounts
              </span>
              <span className="fg-state">
                {ic(KanbanIcon)}
                December demos
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
