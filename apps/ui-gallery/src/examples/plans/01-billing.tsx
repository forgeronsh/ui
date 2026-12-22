import { CheckIcon, CogIcon, PlusIcon, XIcon } from "@forgeron/icons";
import { Badge, Button, Icon, Progress, Segmented } from "@forgeron/ui";
import { useState, type ReactNode } from "react";

function Feature({
  icon = CheckIcon,
  faint,
  children,
}: {
  icon?: typeof CheckIcon;
  faint?: boolean;
  children: ReactNode;
}) {
  return (
    <li className={faint ? "fg-faint" : undefined}>
      <Icon icon={icon} size={12} variant="mono" />
      {children}
    </li>
  );
}

export default function Billing() {
  const [period, setPeriod] = useState("month");
  const yearly = period === "year";
  return (
    <div className="fg-billing">
      <div className="fg-billing-top">
        <div className="fg-slab fg-b-col">
          <div className="fg-b-row" style={{ justifyContent: "space-between" }}>
            <span>Credits used this month</span>
            <span className="fg-mono">
              <b style={{ fontWeight: 500 }}>47,726</b> <span className="fg-faint">/ 110,000</span>
            </span>
          </div>
          <Progress value={43} aria-label="Credits used" />
          <span className="fg-faint" style={{ fontSize: 12 }}>
            Resets on April 26.
          </span>
        </div>
        <div className="fg-slab fg-b-row">
          <div className="fg-grow">
            <b style={{ fontWeight: 500 }}>Team plan, 5 seats</b>
            <p className="fg-muted" style={{ fontSize: 12.5 }}>
              Next payment on April 26.
            </p>
          </div>
          <Button>
            <Icon icon={CogIcon} size={12} variant="mono" />
            Manage
          </Button>
        </div>
      </div>
      <div className="fg-b-row">
        <Segmented
          size="sm"
          label="Billing period"
          value={period}
          onChange={setPeriod}
          options={[
            { value: "month", label: "Monthly" },
            { value: "year", label: "Yearly, 2 months free" },
          ]}
        />
        <Button size="sm" variant="ghost" className="fg-sp">
          Contact sales
        </Button>
      </div>
      <div className="fg-plans">
        <div className="fg-plan">
          <div className="fg-b-col" style={{ gap: 8 }}>
            <span className="fg-b-h3">Starter</span>
            <span className="fg-price">
              €0 <small>/ month</small>
            </span>
          </div>
          <Button>Go back to Starter</Button>
          <ul className="fg-feat">
            <Feature>3 seats</Feature>
            <Feature>10,000 credits a month</Feature>
            <Feature>1 team, unlimited projects</Feature>
            <Feature icon={XIcon} faint>
              Automations
            </Feature>
          </ul>
        </div>
        <div className="fg-plan fg-on">
          <div className="fg-b-col" style={{ gap: 8 }}>
            <div className="fg-b-row" style={{ justifyContent: "space-between" }}>
              <span className="fg-b-h3">Team</span>
              <Badge tone="strong">Current plan</Badge>
            </div>
            <span className="fg-price">
              {yearly ? "€10" : "€12"}{" "}
              <small>{yearly ? "/ seat / month, billed yearly" : "/ seat / month"}</small>
            </span>
          </div>
          <Button disabled>
            <Icon icon={CheckIcon} size={12} variant="mono" />
            Current plan
          </Button>
          <ul className="fg-feat">
            <Feature>Unlimited seats</Feature>
            <Feature>110,000 credits a month</Feature>
            <Feature>Unlimited teams and cycles</Feature>
            <Feature>Automations and API</Feature>
          </ul>
        </div>
        <div className="fg-plan">
          <div className="fg-b-col" style={{ gap: 8 }}>
            <span className="fg-b-h3">Enterprise</span>
            <span className="fg-price">On quote</span>
          </div>
          <Button variant="primary">Ask for a quote</Button>
          <ul className="fg-feat">
            <Feature icon={PlusIcon} faint>
              Everything in Team
            </Feature>
            <Feature>SAML and provisioning</Feature>
            <Feature>Audit log</Feature>
            <Feature>Priority support</Feature>
          </ul>
        </div>
      </div>
    </div>
  );
}
