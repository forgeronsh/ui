import { Grid, Stat } from "@forgeron/ui";

export default function Default() {
  return (
    <Grid columns={3} gap={4} style={{ width: 560 }}>
      <Stat label="Open" value="42" />
      <Stat label="In review" value="7" />
      <Stat label="Done" value="1,204" />
    </Grid>
  );
}
