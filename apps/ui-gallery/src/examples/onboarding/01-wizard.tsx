import { Doc01Icon, PlugIcon, SparklesIcon, type IconDefinition } from "@forgeron/icons";
import {
  Blueprint,
  Button,
  Checkbox,
  Field,
  Icon,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  Kbd,
  StepsBar,
  Textarea,
} from "@forgeron/ui";
import { useState } from "react";

const STEPS = ["Workspace", "Team", "Import", "Done"];

const SOURCES: ReadonlyArray<[string, IconDefinition, string, string]> = [
  ["csv", Doc01Icon, "A CSV file", "Match your columns at the next step."],
  ["tool", PlugIcon, "Another tool", "Import through a connection, history included."],
  ["blank", SparklesIcon, "Start from scratch", "A sample project to get started."],
];

export default function Wizard() {
  const [step, setStep] = useState(0);
  const [source, setSource] = useState("csv");
  const last = step === STEPS.length - 1;

  return (
    <div className="fg-slab fg-wiz fg-frame">
      <StepsBar steps={STEPS} current={last ? STEPS.length : step} />
      <div className="fg-wiz-b">
        {step === 0 ? (
          <div className="fg-wiz-p" key="0">
            <div className="fg-b-col" style={{ gap: 4 }}>
              <h4 className="fg-b-h2">Name your workspace</h4>
              <p className="fg-muted">
                This is the name your colleagues will see. You can change it later.
              </p>
            </div>
            <Field label="Workspace name">
              {(c) => <Input {...c} defaultValue="Atelier Nord" />}
            </Field>
            <Field label="Address">
              {(c) => (
                <InputGroup>
                  <InputGroupAddon>
                    <InputGroupText>app.example.com/</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput {...c} defaultValue="atelier-nord" />
                </InputGroup>
              )}
            </Field>
          </div>
        ) : null}
        {step === 1 ? (
          <div className="fg-wiz-p" key="1">
            <div className="fg-b-col" style={{ gap: 4 }}>
              <h4 className="fg-b-h2">Invite your team</h4>
              <p className="fg-muted">
                One address per line. Each person gets a link valid for 7 days.
              </p>
            </div>
            <Field label="Email addresses">
              {(c) => <Textarea {...c} placeholder="name@company.com" />}
            </Field>
            <Checkbox
              label="Let addresses from atelier-nord.example join the workspace"
              defaultChecked
            />
          </div>
        ) : null}
        {step === 2 ? (
          <div className="fg-wiz-p" key="2">
            <div className="fg-b-col" style={{ gap: 4 }}>
              <h4 className="fg-b-h2">Where do your issues come from?</h4>
              <p className="fg-muted">You can run an import again from the settings.</p>
            </div>
            <div className="fg-opts" role="radiogroup" aria-label="Source of the issues">
              {SOURCES.map(([value, icon, name, help]) => (
                <label key={value}>
                  <input
                    type="radio"
                    name="wizard-source"
                    checked={source === value}
                    onChange={() => setSource(value)}
                  />
                  <Icon icon={icon} size={12} variant="mono" />
                  <b>{name}</b>
                  <span>{help}</span>
                </label>
              ))}
            </div>
          </div>
        ) : null}
        {last ? (
          <div className="fg-wiz-p" key="3">
            <div className="fg-bempty">
              <Blueprint scene="done" />
              <b>Your workspace is ready</b>
              <p>
                Create a first issue with <Kbd>C</Kbd>, or open the palette with <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>.
              </p>
            </div>
          </div>
        ) : null}
      </div>
      <div className="fg-foot">
        <Button variant="ghost" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          Back
        </Button>
        <span className="fg-faint fg-sp">
          Step {step + 1} of {STEPS.length}
        </span>
        <Button variant="primary" onClick={() => setStep((s) => (last ? 0 : s + 1))}>
          {last ? "Start again" : step === STEPS.length - 2 ? "Finish" : "Continue"}
        </Button>
      </div>
    </div>
  );
}
