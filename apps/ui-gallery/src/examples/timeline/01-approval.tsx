import { Avatar, Badge, Timeline, TimelineItem, TimelineLane, TimelineLanes } from "@forgeron/ui";

export default function Approval() {
  return (
    <div style={{ width: 460 }}>
      <Timeline>
        <TimelineItem state="done" title="Sent">
          <span className="fg-faint">Nora Petit, Dec 12 at 9:40</span>
        </TimelineItem>
        <TimelineItem state="done" title="Manager">
          <span className="fg-b-row">
            <Avatar name="Hugo Bernard" size={18} />
            Hugo Bernard approved, Dec 12
          </span>
        </TimelineItem>
        <TimelineItem
          state="current"
          title="Finance and IT"
          meta={<Badge variant="outline">Both must approve</Badge>}
        >
          <TimelineLanes>
            <TimelineLane state="done" title="Finance">
              <span className="fg-faint">Léa Martin approved</span>
            </TimelineLane>
            <TimelineLane state="current" title="IT">
              <span className="fg-faint">Yanis Haddad has to decide, due tomorrow</span>
            </TimelineLane>
          </TimelineLanes>
        </TimelineItem>
        <TimelineItem state="skipped" title="Director">
          <span className="fg-faint">Not needed under €2,000</span>
        </TimelineItem>
        <TimelineItem state="todo" title="Order and delivery" />
      </Timeline>
    </div>
  );
}
