import {
  Button,
  Checkbox,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@forgeron/ui";
import { useState } from "react";

const CHANNELS = ["Email", "In app", "Mobile"] as const;

interface Event {
  what: string;
  help?: string;
  on: [boolean, boolean, boolean];
}

const START: ReadonlyArray<Event> = [
  {
    what: "An issue is assigned to me",
    help: "Including by an automation rule.",
    on: [true, true, true],
  },
  { what: "Someone mentions me", help: "In a comment or a description.", on: [false, true, true] },
  { what: "An issue I follow changes status", on: [false, true, false] },
  {
    what: "A due date is near",
    help: "The day before at 9 am, local time.",
    on: [true, true, false],
  },
  { what: "A project update is posted", on: [true, false, false] },
];

export default function Matrix() {
  const [rows, setRows] = useState<ReadonlyArray<Event>>(START);
  const [digest, setDigest] = useState(true);
  const column = (c: number) => rows.filter((r) => r.on[c]).length;
  const toggle = (i: number, c: number) =>
    setRows((all) =>
      all.map((r, k) =>
        k === i ? { ...r, on: r.on.map((v, j) => (j === c ? !v : v)) as Event["on"] } : r,
      ),
    );
  const setColumn = (c: number, value: boolean) =>
    setRows((all) =>
      all.map((r) => ({ ...r, on: r.on.map((v, j) => (j === c ? value : v)) as Event["on"] })),
    );

  return (
    <div className="fg-frame" style={{ maxWidth: 760, margin: "0 auto" }}>
      <Table className="fg-table-plain fg-matrix">
        <TableHeader>
          <TableRow>
            <TableHead>Notify me when</TableHead>
            {CHANNELS.map((ch, c) => {
              const n = column(c);
              return (
                <TableHead key={ch}>
                  <Checkbox
                    label={ch}
                    aria-label={`All by ${ch.toLowerCase()}`}
                    checked={n === rows.length}
                    indeterminate={n > 0 && n < rows.length}
                    onChange={() => setColumn(c, n < rows.length)}
                  />
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r, i) => (
            <TableRow key={r.what}>
              <TableCell>
                <b>{r.what}</b>
                {r.help ? <p>{r.help}</p> : null}
              </TableCell>
              {CHANNELS.map((ch, c) => (
                <TableCell key={ch}>
                  <Checkbox
                    label=""
                    aria-label={ch}
                    checked={r.on[c]}
                    onChange={() => toggle(i, c)}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="fg-foot">
        <Switch
          label="Bundle emails in a daily digest"
          checked={digest}
          onChange={(e) => setDigest(e.target.checked)}
        />
        <Button className="fg-sp" onClick={() => setRows(START)}>
          Reset
        </Button>
        <Button variant="primary">Save</Button>
      </div>
    </div>
  );
}
