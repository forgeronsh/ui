import { Avatar, Segmented } from "@forgeron/ui";
import { useState } from "react";

type Kind = "leave" | "rtt" | "remote" | "sick";
const SAID: Record<Kind | "away", string> = {
  leave: "Paid leave",
  rtt: "Day off (RTT)",
  remote: "At home",
  sick: "Sick leave",
  away: "Away",
};

// Two weeks from Monday Dec 14; today is Thursday 17, the 25th is a public holiday.
const DAYS = Array.from({ length: 14 }, (_, i) => 14 + i);
const TODAY = 17;
const HOLIDAY = 25;
const weekend = (d: number) => (d - 14) % 7 >= 5;
const DOW = ["M", "T", "W", "T", "F", "S", "S"];

const TEAM: ReadonlyArray<{ name: string; role: string; days: Partial<Record<number, Kind>> }> = [
  { name: "Hugo Bernard", role: "Workshop lead", days: { 16: "remote", 23: "remote" } },
  {
    name: "Nora Petit",
    role: "Technician",
    days: { 21: "leave", 22: "leave", 23: "leave", 24: "leave", 26: "leave" },
  },
  { name: "Karim Benali", role: "Technician", days: { 17: "sick", 18: "sick" } },
  { name: "Léa Martin", role: "Planner", days: { 18: "rtt", 21: "remote", 22: "remote" } },
  { name: "Yanis Haddad", role: "Apprentice", days: { 15: "rtt", 22: "leave", 23: "leave" } },
];

export default function Team() {
  const [as, setAs] = useState("manager");
  // A colleague sees that someone is away, never why: the reason is for the manager and HR.
  const shown = (k: Kind | undefined): Kind | "away" | undefined =>
    k && as === "colleague" && (k === "leave" || k === "sick" || k === "rtt") ? "away" : k;
  const legend: ReadonlyArray<Kind | "away"> =
    as === "manager" ? ["leave", "rtt", "sick", "remote"] : ["away", "remote"];

  return (
    <div className="fg-avail fg-frame">
      <header className="fg-avail-h">
        <b className="fg-b-h3">Workshop, December 14 to 27</b>
        <span className="fg-avail-legend">
          {legend.map((k) => (
            <span key={k}>
              <i data-kind={k} />
              {SAID[k]}
            </span>
          ))}
          <span>
            <i data-kind="holiday" />
            Public holiday
          </span>
        </span>
        <Segmented
          size="sm"
          label="Seen as"
          value={as}
          onChange={setAs}
          options={[
            { value: "manager", label: "Manager" },
            { value: "colleague", label: "Colleague" },
          ]}
        />
      </header>
      <div className="fg-avail-scroll">
        <table className="fg-avail-grid">
          <thead>
            <tr>
              <th scope="col">
                <span className="fg-faint">5 people</span>
              </th>
              {DAYS.map((d) => (
                <th
                  key={d}
                  scope="col"
                  data-weekend={weekend(d) || undefined}
                  data-today={d === TODAY || undefined}
                  aria-current={d === TODAY ? "date" : undefined}
                >
                  <span>{DOW[(d - 14) % 7]}</span>
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TEAM.map((p) => (
              <tr key={p.name}>
                <th scope="row">
                  <Avatar name={p.name} />
                  <span className="fg-b-col">
                    {p.name}
                    <span className="fg-faint">{p.role}</span>
                  </span>
                </th>
                {DAYS.map((d) => {
                  const off = weekend(d) || d === HOLIDAY;
                  const k = off ? undefined : shown(p.days[d]);
                  // A run of the same kind reads as one bar: its ends are rounded, its joints are not.
                  const same = (x: number) =>
                    !weekend(x) && x !== HOLIDAY && shown(p.days[x]) === k;
                  return (
                    <td
                      key={d}
                      data-weekend={weekend(d) || undefined}
                      data-holiday={d === HOLIDAY || undefined}
                      data-today={d === TODAY || undefined}
                    >
                      {k ? (
                        <i
                          data-kind={k}
                          data-from={!same(d - 1) || undefined}
                          data-to={!same(d + 1) || undefined}
                          title={`${p.name}, Dec ${d}: ${SAID[k]}`}
                        />
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
