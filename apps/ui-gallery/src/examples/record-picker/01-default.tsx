import { RecordPicker, type RecordRef } from "@forgeron/ui";
import { useState } from "react";

const companies: RecordRef[] = [
  { id: "acme", name: "Acme Industries", hint: "acme.fr" },
  { id: "boulangerie", name: "Boulangerie Martin", hint: "martin.bzh" },
  { id: "nantes", name: "Nantes Métropole", hint: "nantes.fr" },
  { id: "orbit", name: "Orbit Logistics", hint: "orbit.eu" },
];

export default function Default() {
  const [company, setCompany] = useState<string | null>("acme");
  return (
    <>
      <RecordPicker
        label="Company"
        noneLabel="No company"
        records={companies}
        value={company}
        onChange={setCompany}
      />
      <RecordPicker label="Company" records={companies} defaultValue="orbit" variant="field" />
    </>
  );
}
