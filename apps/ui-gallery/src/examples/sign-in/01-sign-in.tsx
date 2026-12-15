import { Key02Icon } from "@forgeron/icons";
import { Button, Checkbox, Field, Icon, Input } from "@forgeron/ui";
import { useState } from "react";

export default function SignIn() {
  const [sent, setSent] = useState<"idle" | "busy" | "done">("idle");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  return (
    <div className="fg-duo">
      <div className="fg-slab fg-auth">
        <div className="fg-b-col" style={{ gap: 10, alignItems: "flex-start" }}>
          <span className="fg-auth-mark" aria-hidden="true" />
          <h4 className="fg-b-h2">Sign in to Forgeron</h4>
        </div>
        <Button size="lg">
          <Icon icon={Key02Icon} size={12} variant="mono" />
          Continue with SSO
        </Button>
        <div className="fg-or">or</div>
        <Field label="Work email">
          {(control) => <Input {...control} type="email" placeholder="name@company.com" />}
        </Field>
        <Button
          size="lg"
          variant="primary"
          disabled={sent === "busy"}
          onClick={() => {
            setSent("busy");
            setTimeout(() => setSent("done"), 1200);
          }}
        >
          {sent === "busy" ? "Sending…" : sent === "done" ? "Link sent" : "Get a sign-in link"}
        </Button>
        <p className="fg-auth-hint">
          No password: the link you get by email signs you in for 30 days on this device.
        </p>
      </div>
      <div className="fg-slab fg-auth">
        <div className="fg-b-col" style={{ gap: 6 }}>
          <h4 className="fg-b-h2">Choose your theme</h4>
          <p className="fg-muted">You can change it at any time from the command palette.</p>
        </div>
        <div className="fg-choice" role="radiogroup" aria-label="Theme">
          {(["light", "dark"] as const).map((t) => (
            <label key={t}>
              <input type="radio" name="theme" checked={theme === t} onChange={() => setTheme(t)} />
              <span className={`fg-mini t-${t}`}>
                <div>
                  <i />
                  <i />
                  <i />
                </div>
                <div>
                  <i className="fg-a" />
                  <i />
                  <i />
                  <i style={{ width: "60%" }} />
                </div>
              </span>
              {t === "light" ? "Light" : "Dark"}
            </label>
          ))}
        </div>
        <Checkbox label="Follow the system theme" defaultChecked className="fg-muted" />
        <Button size="lg" variant="primary">
          Continue
        </Button>
        <div className="fg-auth-steps" role="img" aria-label="Step 2 of 6">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <i key={i} className={i < 2 ? "fg-on" : undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}
