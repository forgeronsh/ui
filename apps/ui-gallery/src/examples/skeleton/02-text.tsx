import { SkeletonGroup, SkeletonText } from "@forgeron/ui";

export default function Text() {
  return (
    <div style={{ width: 320 }}>
      <SkeletonGroup label="Loading the description">
        <SkeletonText lines={3} />
      </SkeletonGroup>
    </div>
  );
}
