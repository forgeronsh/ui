import { ProjectPicker, type Project } from "@forgeron/ui";
import { useState } from "react";

const projects: Project[] = [
  { id: "ledger", name: "Ledger sync", color: "var(--info)", hint: "Ely" },
  { id: "portal", name: "Client portal", color: "var(--ok)", hint: "Sam" },
  { id: "billing", name: "Billing v2", color: "var(--amber)" },
  { id: "infra", name: "EU hosting" },
];

export default function Default() {
  const [project, setProject] = useState<string | null>("ledger");
  return (
    <>
      <ProjectPicker projects={projects} value={project} onChange={setProject} clearable />
      <ProjectPicker projects={projects} defaultValue="portal" variant="field" />
    </>
  );
}
