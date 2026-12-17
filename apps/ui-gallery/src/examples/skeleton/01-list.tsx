import { Card, Skeleton, SkeletonGroup } from "@forgeron/ui";

const ROWS = ["60%", "45%", "70%", "52%"];

export default function List() {
  return (
    <Card style={{ width: 320, padding: 12 }}>
      <SkeletonGroup label="Loading the issues">
        {ROWS.map((w) => (
          <div
            key={w}
            style={{
              display: "grid",
              gridTemplateColumns: "22px 1fr 44px",
              gap: 10,
              alignItems: "center",
            }}
          >
            <Skeleton height={22} style={{ borderRadius: 5 }} />
            <div style={{ display: "grid", gap: 6 }}>
              <Skeleton width={w} />
              <Skeleton />
            </div>
            <Skeleton height={16} style={{ borderRadius: 4 }} />
          </div>
        ))}
      </SkeletonGroup>
    </Card>
  );
}
