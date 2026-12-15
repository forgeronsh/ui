import { Toaster, useToast } from "@forgeron/ui";
import { useEffect, useRef } from "react";

function Seed() {
  const toast = useToast();
  const seeded = useRef(false);
  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;
    toast.add({
      title: "Issue created",
      description: "PRD-131 is added to cycle 14.",
      type: "success",
      timeout: 0,
      actionProps: { children: "Undo" },
    });
    toast.add({ title: "Name updated", timeout: 0 });
  }, [toast]);
  return null;
}

/** The two toasts held in place, as the gallery shows them; in an app they float bottom right. */
export default function InPlace() {
  return (
    <Toaster inline>
      <Seed />
    </Toaster>
  );
}
