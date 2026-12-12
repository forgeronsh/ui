import {
  Avatar,
  Badge,
  ListRow,
  ListRowLeading,
  ListRowMeta,
  ListRowTitle,
  ListRowTrailing,
} from "@forgeron/ui";

export default function Default() {
  return (
    <div style={{ width: 420 }}>
      <ListRow>
        <ListRowLeading>
          <Avatar name="Ada Lovelace" />
        </ListRowLeading>
        <ListRowTitle>Ship the import</ListRowTitle>
        <ListRowMeta>Today</ListRowMeta>
        <ListRowTrailing>
          <Badge>Open</Badge>
        </ListRowTrailing>
      </ListRow>
      <ListRow>
        <ListRowLeading>
          <Avatar name="Grace Hopper" />
        </ListRowLeading>
        <ListRowTitle>Cut the blocks nobody imports, a title long enough to be cut</ListRowTitle>
        <ListRowMeta>Fri</ListRowMeta>
        <ListRowTrailing>
          <Badge>Review</Badge>
        </ListRowTrailing>
      </ListRow>
    </div>
  );
}
