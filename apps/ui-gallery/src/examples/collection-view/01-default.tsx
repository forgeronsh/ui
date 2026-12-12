import { Folder01Icon, Loading03Icon } from "@forgeron/icons";
import {
  CollectionView,
  CollectionViewDisplayMenu,
  CollectionViewFilters,
  CollectionViewHeader,
  CollectionViewList,
  FilterBar,
  type Filter,
  type FilterField,
  ListRow,
  ListRowMeta,
  ListRowTitle,
  ViewHeader,
} from "@forgeron/ui";
import { useState } from "react";

const fields: FilterField[] = [
  {
    id: "status",
    label: "Status",
    icon: Loading03Icon,
    options: ["Todo", "Done"].map((s) => ({ value: s, label: s })),
  },
  {
    id: "project",
    label: "Project",
    icon: Folder01Icon,
    options: ["Q4 closing"].map((p) => ({ value: p, label: p })),
  },
];

export default function Default() {
  const [filters, setFilters] = useState<Filter[]>([
    { field: "status", operator: "is", values: ["Todo"] },
  ]);
  return (
    <CollectionView style={{ width: 520, height: 260, border: "1px solid var(--line)" }}>
      <CollectionViewHeader>
        <ViewHeader title="Issues" tabs={[{ value: "all", label: "All issues" }]} tab="all" />
      </CollectionViewHeader>
      <CollectionViewFilters>
        <FilterBar fields={fields} value={filters} onChange={setFilters} />
      </CollectionViewFilters>
      <CollectionViewDisplayMenu>
        <span className="t-mono dim">Display</span>
      </CollectionViewDisplayMenu>
      <CollectionViewList>
        {["Ship the import", "Cut the blocks", "Write the recipes"].map((t) => (
          <ListRow key={t}>
            <ListRowTitle>{t}</ListRowTitle>
            <ListRowMeta>Today</ListRowMeta>
          </ListRow>
        ))}
      </CollectionViewList>
    </CollectionView>
  );
}
