import { Button, Toaster, useToast } from "@forgeron/ui";

function Actions() {
  const toast = useToast();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Button onClick={() => toast.add({ title: "Name updated" })}>Show a toast</Button>
      <Button
        onClick={() =>
          toast.add({
            title: "Issue created",
            description: "PRD-131 is added to cycle 14.",
            type: "success",
            actionProps: { children: "Undo", onClick: () => toast.add({ title: "Undone" }) },
          })
        }
      >
        Create an issue
      </Button>
      <Button
        onClick={() =>
          toast.add({
            title: "Importing 240 rows",
            description: "About a minute.",
            type: "loading",
          })
        }
      >
        Import
      </Button>
    </div>
  );
}

export default function Live() {
  return (
    <Toaster>
      <Actions />
    </Toaster>
  );
}
