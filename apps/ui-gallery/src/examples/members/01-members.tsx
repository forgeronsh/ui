import {
  ArrowDown01Icon,
  LinkIcon,
  ListFilterIcon,
  Mail01Icon,
  MoreIcon,
  SendIcon,
  UserPlusIcon,
  XIcon,
} from "@forgeron/icons";
import {
  Avatar,
  Badge,
  Button,
  Count,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Icon,
  IconButton,
  Led,
  SearchBox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@forgeron/ui";
import { useState } from "react";

interface Person {
  name?: string;
  email: string;
  teams: string;
  role: string;
  you?: boolean;
  invitedBy?: string;
}

const people: ReadonlyArray<Person> = [
  {
    name: "Inès Morel",
    email: "ines@atelier-nord.example",
    teams: "Product, Sales",
    role: "Admin",
    you: true,
  },
  { name: "Théo Garnier", email: "theo@atelier-nord.example", teams: "Product", role: "Member" },
  { name: "Camille Roux", email: "camille@atelier-nord.example", teams: "Product", role: "Member" },
  { name: "Sacha Lemaire", email: "sacha@atelier-nord.example", teams: "Sales", role: "Member" },
  {
    email: "noe@atelier-nord.example",
    teams: "",
    role: "Member",
    invitedBy: "Inès Morel 2 days ago",
  },
];

function Role({ role }: { role: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="sm">
            {role}
            <Icon icon={ArrowDown01Icon} size={12} variant="mono" />
          </Button>
        }
      />
      <DropdownMenuContent>
        <DropdownMenuItem>Admin</DropdownMenuItem>
        <DropdownMenuItem>Member</DropdownMenuItem>
        <DropdownMenuItem>Guest</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Members() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"member" | "invite" | "group">("member");
  const [revoked, setRevoked] = useState(false);
  const list = people.filter((p) => (revoked ? !p.invitedBy : true));
  const shown = list.filter((p) => {
    if (tab === "group") return false;
    if (tab === "invite" && !p.invitedBy) return false;
    const q = query.trim().toLowerCase();
    return !q || `${p.name ?? ""} ${p.email}`.toLowerCase().includes(q);
  });

  return (
    <div className="fg-frame fg-members">
      <div className="fg-members-in">
        <div className="fg-b-col" style={{ gap: 6 }}>
          <h4 className="fg-b-h2">Members</h4>
          <p className="fg-muted">
            Choose who can reach the workspace and with which role. Your plan has 5 seats, all
            taken.
          </p>
        </div>
        <div className="fg-b-row">
          <SearchBox
            className="fg-grow"
            placeholder="Search a name or an address"
            aria-label="Search a member"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button>
            <Icon icon={ListFilterIcon} size={12} variant="mono" />
            Filter
          </Button>
          <Button variant="primary">
            <Icon icon={UserPlusIcon} size={12} variant="mono" />
            Invite a member
          </Button>
        </div>
        <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
          <TabsList>
            <TabsTrigger value="member">
              Members <Count value={list.filter((p) => !p.invitedBy).length} />
            </TabsTrigger>
            <TabsTrigger value="invite">
              Invited <Count value={list.filter((p) => p.invitedBy).length} />
            </TabsTrigger>
            <TabsTrigger value="group">Groups</TabsTrigger>
          </TabsList>
        </Tabs>
        <Table className="fg-table-plain" containerClassName="fg-table-bare">
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Teams</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>State</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((p) => (
              <TableRow key={p.email}>
                <TableCell>
                  <span className="fg-cell">
                    {p.name ? (
                      <Avatar name={p.name} />
                    ) : (
                      <span className="fg-avatar fg-avatar-empty" data-size="md" aria-hidden="true">
                        <Icon icon={Mail01Icon} size={12} variant="mono" />
                      </span>
                    )}
                    <span className="fg-members-who">
                      <span>
                        {p.name ? <b style={{ fontWeight: 500 }}>{p.name}</b> : p.email}
                        {p.you ? <span className="fg-faint"> (you)</span> : null}
                      </span>
                      <span>{p.invitedBy ? `Invited by ${p.invitedBy}` : p.email}</span>
                    </span>
                  </span>
                </TableCell>
                <TableCell className={p.teams ? undefined : "fg-faint"}>
                  {p.teams || "None"}
                </TableCell>
                <TableCell>
                  <Role role={p.role} />
                </TableCell>
                <TableCell>
                  {p.invitedBy ? (
                    <Badge tone="warning">Pending invitation</Badge>
                  ) : (
                    <span className="fg-state">
                      <Led tone="success" />
                      Active
                    </span>
                  )}
                </TableCell>
                <TableCell className="fg-td-num">
                  {p.invitedBy ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <IconButton
                            icon={MoreIcon}
                            label="Actions for the invitation"
                            size="sm"
                            variant="boxed"
                          />
                        }
                      />
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Icon icon={SendIcon} size={12} variant="mono" />
                          Send the invitation again
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Icon icon={LinkIcon} size={12} variant="mono" />
                          Copy the link
                        </DropdownMenuItem>
                        <DropdownMenuItem variant="destructive" onClick={() => setRevoked(true)}>
                          <Icon icon={XIcon} size={12} variant="mono" />
                          Revoke the invitation
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <IconButton icon={MoreIcon} label={`Actions for ${p.name}`} size="sm" />
                  )}
                </TableCell>
              </TableRow>
            ))}
            {shown.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="fg-table-empty" style={{ padding: 22 }}>
                  No result
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
