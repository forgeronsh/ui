import { Blueprint, Button } from "@forgeron/ui";

export default function States() {
  return (
    <div className="fg-states">
      <div className="fg-slab fg-bempty">
        <Blueprint scene="lost" />
        <b>This page no longer exists</b>
        <p>The issue may have been deleted or moved to another team.</p>
        <Button size="sm" variant="primary">
          Back to the issues
        </Button>
      </div>
      <div className="fg-slab fg-bempty">
        <Blueprint scene="search" />
        <b>No issue for “prd-999”</b>
        <p>Check the id or search for a word of the title.</p>
        <Button size="sm">Clear the search</Button>
      </div>
      <div className="fg-slab fg-bempty">
        <Blueprint scene="done" />
        <b>All caught up</b>
        <p>No notification waiting. New ones will land here.</p>
        <Button size="sm" variant="ghost">
          See the history
        </Button>
      </div>
    </div>
  );
}
