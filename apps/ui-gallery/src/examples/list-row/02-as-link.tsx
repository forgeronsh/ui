import { ListRow, ListRowMeta, ListRowTitle } from "@forgeron/ui";

export default function AsLink() {
  return (
    <div style={{ width: 420 }}>
      <ListRow asChild>
        <a href="#one">
          <ListRowTitle>Opens something</ListRowTitle>
          <ListRowMeta>⏎</ListRowMeta>
        </a>
      </ListRow>
    </div>
  );
}
