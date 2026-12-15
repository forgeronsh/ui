import { Doc01Icon } from "@forgeron/icons";
import {
  Button,
  Checkbox,
  Chip,
  Icon,
  PixelBar,
  PixelLoader,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Toaster,
  useToast,
} from "@forgeron/ui";
import { useState } from "react";

const PROPS = ["Company name", "Domain", "Headcount", "Estimated ARR"];

interface Column {
  name: string;
  sample: string;
  /** The proposed property; the others follow in the select. */
  target: string;
  on: boolean;
}

function Mapping() {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [cols, setCols] = useState<Column[]>([
    { name: "Name", sample: "Halte Studio", target: "Company name", on: true },
    { name: "Site", sample: "halte.example", target: "Domain", on: true },
    { name: "Size", sample: "51-250", target: "Headcount", on: true },
    { name: "Estimated revenue", sample: "184000", target: "Estimated ARR", on: true },
    {
      name: "Comment",
      sample: "Met at the trade fair",
      target: "Create a “Comment” property",
      on: false,
    },
  ]);
  const n = cols.filter((c) => c.on).length;
  const set = (i: number, patch: Partial<Column>) =>
    setCols((all) => all.map((c, k) => (k === i ? { ...c, ...patch } : c)));
  const go = () => {
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      toast.add({ title: "128 rows imported", type: "success" });
    }, 1200);
  };

  return (
    <div className="fg-frame fg-import">
      <div className="fg-tb">
        <span className="fg-b-h3">Import companies</span>
        <Chip>
          <Icon icon={Doc01Icon} size={12} variant="mono" />
          companies-march.csv
        </Chip>
        <span className="fg-faint">128 rows</span>
        <span className="fg-tb-end">
          <PixelBar value={2} max={3} label="Step 2 of 3" />
        </span>
      </div>
      <Table className="fg-table-plain">
        <TableHeader>
          <TableRow>
            <TableHead />
            <TableHead>File column</TableHead>
            <TableHead>Sample</TableHead>
            <TableHead>Property</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cols.map((c, i) => {
            const options = [c.target, ...PROPS.filter((p) => p !== c.target)].map((p) => ({
              value: p,
              label: p,
            }));
            return (
              <TableRow key={c.name} className={c.on ? undefined : "fg-off"}>
                <TableCell>
                  <Checkbox
                    label=""
                    aria-label={`Import the ${c.name} column`}
                    checked={c.on}
                    onChange={() => set(i, { on: !c.on })}
                  />
                </TableCell>
                <TableCell>
                  <b style={{ fontWeight: 500 }}>{c.name}</b>
                </TableCell>
                <TableCell className="fg-mono fg-muted">{c.sample}</TableCell>
                <TableCell>
                  <Select
                    aria-label={`Property for ${c.name}`}
                    options={options}
                    value={c.target}
                    disabled={!c.on}
                    onChange={(e) => set(i, { target: e.target.value })}
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <div className="fg-foot">
        <span className="fg-muted">
          <b style={{ color: "var(--ink)", fontWeight: 600 }}>{n}</b> of {cols.length} columns will
          be imported
        </span>
        <Button className="fg-sp">Back</Button>
        <Button variant="primary" disabled={!n || busy} onClick={go}>
          {busy ? (
            <>
              <PixelLoader pattern="orbit" size="sm" />
              Importing…
            </>
          ) : (
            "Import 128 rows"
          )}
        </Button>
      </div>
    </div>
  );
}

export default function CsvImport() {
  return (
    <Toaster>
      <Mapping />
    </Toaster>
  );
}
