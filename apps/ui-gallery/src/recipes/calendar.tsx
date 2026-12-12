// A calendar: pick a day, read what is planned on it.
import {
  Badge,
  Calendar,
  CalendarGrid,
  CalendarHeader,
  CalendarNext,
  CalendarPrevious,
  CalendarTitle,
  Grid,
  ListRow,
  ListRowMeta,
  ListRowTitle,
  Panel,
  Text,
} from "@forgeron/ui";
import { useState } from "react";

const PLANNED: Record<string, Array<[string, string]>> = {
  "2026-11-18": [
    ["09:00", "Truck at dock 3"],
    ["14:30", "Inventory review"],
  ],
  "2026-11-20": [["10:00", "Carrier call"]],
};

export default function CalendarRecipe() {
  const [day, setDay] = useState("2026-11-18");
  const events = PLANNED[day] ?? [];
  return (
    <Grid columns={2} gap={4} style={{ width: 640 }}>
      <Calendar label="Planning" today="2026-11-17" value={day} onChange={setDay}>
        <CalendarHeader>
          <CalendarPrevious />
          <CalendarTitle />
          <CalendarNext />
        </CalendarHeader>
        <CalendarGrid />
      </Calendar>
      <Panel>
        <Text scale="title-1" as="h2">
          {day} <Badge>{events.length}</Badge>
        </Text>
        {events.length === 0 ? <Text scale="caption">Nothing planned.</Text> : null}
        {events.map(([time, what]) => (
          <ListRow key={time}>
            <ListRowTitle>{what}</ListRowTitle>
            <ListRowMeta>{time}</ListRowMeta>
          </ListRow>
        ))}
      </Panel>
    </Grid>
  );
}
