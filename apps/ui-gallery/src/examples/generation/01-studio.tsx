import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  HistoryIcon,
  ImportIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  ReloadIcon,
  RotateCcwIcon,
  Share01Icon,
  WandIcon,
} from "@forgeron/icons";
import {
  Badge,
  Breadcrumb,
  Button,
  Chip,
  Icon,
  IconButton,
  ProgressRing,
  Slider,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  Waveform,
} from "@forgeron/ui";
import { useEffect, useState } from "react";

/** Plays a waveform: one more bar every tick, until the end. */
function usePlayer(bars: number, start = 0) {
  const [played, setPlayed] = useState(start);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const timer = setInterval(
      () => {
        setPlayed((p) => {
          if (p >= bars) {
            setOn(false);
            return p;
          }
          return p + 1;
        });
      },
      Math.round(5200 / bars),
    );
    return () => clearInterval(timer);
  }, [on, bars]);
  const toggle = () => {
    if (!on && played >= bars) setPlayed(0);
    setOn(!on);
  };
  return { played, on, toggle };
}

function Take({ n, seed }: { n: number; seed: number }) {
  const { played, on, toggle } = usePlayer(52);
  return (
    <div className="fg-take">
      <button
        type="button"
        className="fg-play"
        aria-label={`${on ? "Pause" : "Play"} take ${n}`}
        onClick={toggle}
      >
        <Icon icon={on ? PauseIcon : PlayIcon} size={12} variant="mono" />
      </button>
      <div className="fg-grow">
        <span className="fg-take-label">Take {n}</span>
        <Waveform bars={52} seed={seed} played={played} />
      </div>
      <IconButton icon={ImportIcon} label={`Download take ${n}`} size="sm" />
    </div>
  );
}

function Voice({ name, hue }: { name: string; hue: "vio" | "green" }) {
  return (
    <Chip>
      <span className={`fg-orb fg-c-${hue}`} aria-hidden="true" />
      {name}
    </Chip>
  );
}

export default function Studio() {
  const player = usePlayer(90, 30);
  const [busy, setBusy] = useState(false);
  const seconds = Math.round((player.played / 90) * 42);
  return (
    <div className="fg-gen">
      <div className="fg-gen-main">
        <div className="fg-tb">
          <Breadcrumb
            items={[
              { label: "Studio", href: "#studio" },
              { label: <b>Release 14 announcement</b> },
            ]}
          />
          <Badge tone="info">Draft</Badge>
          <span className="fg-tb-end" style={{ gap: 6 }}>
            <Button variant="ghost" size="sm">
              <Icon icon={HistoryIcon} size={12} variant="mono" />
              History
            </Button>
            <Button size="sm">
              <Icon icon={Share01Icon} size={12} variant="mono" />
              Share
            </Button>
          </span>
        </div>
        <div className="fg-gen-text">
          <div>
            <Voice name="Alba" hue="vio" />
            <p contentEditable suppressContentEditableWarning>
              <mark>[cheerful]</mark> Hello and welcome to release 14. <mark>[calm]</mark> This
              month the command palette learns to search your issues, and the dark theme finally
              follows the one of your system.
            </p>
          </div>
          <div>
            <Voice name="Marius" hue="green" />
            <p contentEditable suppressContentEditableWarning>
              Just type a word of the title. <mark>[amused]</mark> Or “prd129”, without the dash, if
              you are in a hurry.
            </p>
          </div>
          <Button variant="ghost" size="sm" style={{ alignSelf: "center" }}>
            <Icon icon={PlusIcon} size={12} variant="mono" />
            Add a voice
          </Button>
        </div>
        <div className="fg-gen-bar" style={{ paddingBottom: 10 }}>
          <Take n={1} seed={3} />
          <Take n={2} seed={8} />
        </div>
        <div className="fg-gen-bar">
          <ProgressRing value={82} size="sm" />
          <span className="fg-muted" style={{ fontSize: 12 }}>
            108,199 credits left
          </span>
          <span className="fg-sp fg-muted fg-mono" style={{ fontSize: 12 }}>
            318 / 5,000
          </span>
          <Button>
            <Icon icon={WandIcon} size={12} variant="mono" />
            Enhance
          </Button>
          <Button
            variant="primary"
            disabled={busy}
            onClick={() => {
              setBusy(true);
              setTimeout(() => setBusy(false), 1400);
            }}
          >
            {busy ? "Generating…" : "Generate the voice"}
          </Button>
        </div>
        <div className="fg-player">
          <div className="fg-player-what">
            <div>Hello and welcome to the…</div>
            <div>Take 2, Alba and Marius</div>
          </div>
          <IconButton icon={RotateCcwIcon} label="Back 10 seconds" size="sm" />
          <button
            type="button"
            className="fg-play"
            aria-label={player.on ? "Pause" : "Play"}
            onClick={player.toggle}
          >
            <Icon icon={player.on ? PauseIcon : PlayIcon} size={12} variant="mono" />
          </button>
          <IconButton icon={ReloadIcon} label="Forward 10 seconds" size="sm" />
          <span className="fg-mono fg-faint" style={{ fontSize: 12 }}>
            0:{String(seconds).padStart(2, "0")}
          </span>
          <Waveform bars={90} seed={8} played={player.played} />
          <span className="fg-mono fg-faint" style={{ fontSize: 12 }}>
            0:42
          </span>
          <IconButton icon={ImportIcon} label="Download" size="sm" />
        </div>
      </div>
      <aside className="fg-gen-side" aria-label="Settings">
        <Tabs defaultValue="settings">
          <TabsList>
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="fg-gen-set">
          <div className="fg-gen-field">
            <span>Voice</span>
            <Button
              className="fg-model-select"
              style={{ justifyContent: "flex-start", width: "100%" }}
            >
              <span className="fg-orb fg-c-vio" aria-hidden="true" />
              Alba, clear and calm
              <Icon
                icon={ArrowRight01Icon}
                size={12}
                variant="mono"
                style={{ marginLeft: "auto" }}
              />
            </Button>
          </div>
          <div className="fg-gen-field">
            <span>Model</span>
            <button type="button" className="fg-model">
              <Badge tone="neutral" mono>
                v3
              </Badge>
              <div className="fg-grow">
                <b style={{ fontWeight: 500 }}>Multilingual model v3</b>
                <p>The most expressive, 70 languages.</p>
              </div>
              <Icon
                icon={ArrowRight01Icon}
                size={12}
                variant="mono"
                style={{ color: "var(--ink-3)" }}
              />
            </button>
          </div>
          <div className="fg-gen-field" style={{ gap: 2 }}>
            <Slider label="Speed" defaultValue={60} />
            <div className="fg-range-l">
              <span>Slower</span>
              <span>Faster</span>
            </div>
          </div>
          <div className="fg-gen-field" style={{ gap: 2 }}>
            <Slider label="Stability" defaultValue={50} />
            <div className="fg-range-l">
              <span>More varied</span>
              <span>More stable</span>
            </div>
          </div>
          <div className="fg-gen-field" style={{ gap: 2 }}>
            <Slider label="Similarity" defaultValue={75} />
            <div className="fg-range-l">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>
          <div className="fg-b-row" style={{ justifyContent: "space-between" }}>
            <b style={{ fontWeight: 500 }}>Force the language</b>
            <Switch aria-label="Force the language" />
          </div>
          <div className="fg-gen-field">
            <span>Output format</span>
            <Button style={{ justifyContent: "space-between", width: "100%" }}>
              MP3, 128 kb/s
              <Icon icon={ArrowDown01Icon} size={12} variant="mono" />
            </Button>
          </div>
          <Button variant="ghost" size="sm" style={{ alignSelf: "flex-end" }}>
            <Icon icon={RotateCcwIcon} size={12} variant="mono" />
            Reset the values
          </Button>
        </div>
      </aside>
    </div>
  );
}
