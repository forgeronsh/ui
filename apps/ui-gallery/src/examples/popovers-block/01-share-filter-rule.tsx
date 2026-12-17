import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  BoxIcon,
  Calendar01Icon,
  HelpCircleIcon,
  LinkIcon,
  PlusIcon,
  SparklesIcon,
  Tag01Icon,
  UserIcon,
  XIcon,
} from "@forgeron/icons";
import {
  Avatar,
  Badge,
  Button,
  Icon,
  IconButton,
  Input,
  Kbd,
  PriorityGlyph,
  StatusGlyph,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@forgeron/ui";
import { useState, type ReactNode } from "react";

function Access({ value }: { value: string }) {
  return (
    <Button variant="ghost" size="sm">
      {value}
      <Icon icon={ArrowDown01Icon} size={12} variant="mono" />
    </Button>
  );
}

const filters: ReadonlyArray<[string, ReactNode]> = [
  ["Status", <StatusGlyph key="s" status="todo" size={12} />],
  ["Assignee", <Icon key="a" icon={UserIcon} size={12} variant="mono" />],
  ["Priority", <PriorityGlyph key="p" level={2} size={12} />],
  ["Labels", <Icon key="l" icon={Tag01Icon} size={12} variant="mono" />],
  ["Dates", <Icon key="d" icon={Calendar01Icon} size={12} variant="mono" />],
  ["Project", <Icon key="pr" icon={BoxIcon} size={12} variant="mono" />],
];

export default function ShareFilterRule() {
  const [q, setQ] = useState("");
  const shown = filters.filter(([n]) => n.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="fg-trio">
      <div className="fg-float fg-share" role="dialog" aria-label="Share">
        <Tabs defaultValue="share">
          <TabsList>
            <TabsTrigger value="share">Share</TabsTrigger>
            <TabsTrigger value="publish">Publish</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="fg-share-b">
          <div className="fg-b-row" style={{ paddingBottom: 6 }}>
            <Input
              placeholder="Emails or groups, comma separated"
              aria-label="People to invite"
              className="fg-grow"
            />
            <Button variant="primary">Invite</Button>
          </div>
          <div className="fg-person">
            <Avatar name="Inès Morel" />
            <span>
              Inès Morel <span className="fg-faint">(you)</span>
            </span>
            <small>ines@atelier-nord.example</small>
            <Access value="Full access" />
          </div>
          <div className="fg-person">
            <Avatar name="Théo Garnier" />
            <span>Théo Garnier</span>
            <small>theo@atelier-nord.example</small>
            <Access value="Full access" />
          </div>
          <div className="fg-person">
            <Avatar name="j.doe" hue="gray" />
            <span>
              j.doe@example.com <Badge tone="warning">Guest</Badge>
            </span>
            <small>Outside the workspace</small>
            <Access value="Comment" />
          </div>
          <div className="fg-share-l">General access</div>
          <div className="fg-person">
            <Avatar name="Atelier Nord" variant="ink" />
            <span>All of Atelier Nord</span>
            <small>5 members</small>
            <Access value="Read" />
          </div>
        </div>
        <div className="fg-float-f">
          <span className="fg-faint fg-b-row" style={{ gap: 6 }}>
            <Icon icon={HelpCircleIcon} size={12} variant="mono" />
            Learn about sharing
          </span>
          <Button size="sm">
            <Icon icon={LinkIcon} size={12} variant="mono" />
            Copy the link
          </Button>
        </div>
      </div>

      <div className="fg-float fg-fmenu" role="menu" aria-label="Add a filter">
        <div className="fg-fmenu-search">
          <input
            placeholder="Add a filter…"
            aria-label="Search a property"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <Kbd>F</Kbd>
        </div>
        <button type="button" role="menuitem" className="fg-fmenu-i">
          <Icon icon={SparklesIcon} size={12} variant="mono" />
          Filter in plain words
        </button>
        <div className="fg-fmenu-sep" />
        {shown.map(([name, glyph], i) => (
          <button
            key={name}
            type="button"
            role="menuitem"
            className={i === 0 ? "fg-fmenu-i fg-on" : "fg-fmenu-i"}
          >
            {glyph}
            {name}
            <Icon icon={ArrowRight01Icon} size={12} variant="mono" />
          </button>
        ))}
      </div>

      <div className="fg-slab fg-rule">
        <div className="fg-b-row">
          <span>When</span>
          <span className="fg-fchip">
            <span>Priority</span>
            <span className="fg-op">is</span>
            <span>
              <PriorityGlyph level={1} size={12} />
              Urgent
            </span>
            <button type="button" aria-label="Remove the condition">
              <Icon icon={XIcon} size={12} variant="mono" />
            </button>
          </span>
          <IconButton icon={PlusIcon} label="Add a condition" size="sm" />
        </div>
        <div className="fg-b-row">
          <span>Then</span>
          <Button size="sm">
            Set a deadline
            <Icon icon={ArrowDown01Icon} size={12} variant="mono" />
          </Button>
          <Button size="sm">
            24 hours
            <Icon icon={ArrowDown01Icon} size={12} variant="mono" />
          </Button>
        </div>
        <div className="fg-b-row fg-rule-f">
          <Button variant="ghost" size="sm">
            Cancel
          </Button>
          <Button size="sm" variant="primary">
            Save the rule
          </Button>
        </div>
      </div>
    </div>
  );
}
