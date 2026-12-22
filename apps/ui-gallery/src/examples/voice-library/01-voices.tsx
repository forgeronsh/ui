import { CheckIcon, PauseIcon, PlayIcon, PlusIcon } from "@forgeron/icons";
import { Badge, Blueprint, Button, Icon, Pills, SearchBox, Waveform } from "@forgeron/ui";
import { useEffect, useState } from "react";

type Lang = "en" | "fr";
type Kind = "narration" | "conversation";

interface Voice {
  name: string;
  hue: "vio" | "green" | "amber" | "blue" | "red" | "gray";
  line: string;
  lang: Lang;
  kind: Kind;
  seed: number;
}

const VOICES: ReadonlyArray<Voice> = [
  {
    name: "Alba",
    hue: "vio",
    line: "Clear and calm, made for announcements",
    lang: "fr",
    kind: "narration",
    seed: 3,
  },
  {
    name: "Marius",
    hue: "green",
    line: "Warm, the pace of a conversation",
    lang: "fr",
    kind: "conversation",
    seed: 8,
  },
  {
    name: "Céleste",
    hue: "amber",
    line: "Deep and slow, for documentaries",
    lang: "fr",
    kind: "narration",
    seed: 5,
  },
  {
    name: "Octave",
    hue: "blue",
    line: "Neutral and quick, for online support",
    lang: "en",
    kind: "conversation",
    seed: 11,
  },
  {
    name: "Lou",
    hue: "red",
    line: "Upbeat, for short videos",
    lang: "en",
    kind: "narration",
    seed: 14,
  },
  {
    name: "Basile",
    hue: "gray",
    line: "Calm, for phone support",
    lang: "fr",
    kind: "conversation",
    seed: 17,
  },
];

const FILTERS = [
  { value: "", label: "All" },
  { value: "fr", label: "French" },
  { value: "en", label: "English" },
  { value: "narration", label: "Narration" },
  { value: "conversation", label: "Conversation" },
] as const;

const BARS = 28;

/** Plays one voice at a time: one more bar every tick, until the end. */
function usePlayer() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [played, setPlayed] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setPlayed((p) => {
        if (p >= BARS) {
          setPlaying(null);
          return 0;
        }
        return p + 1;
      });
    }, 110);
    return () => clearInterval(timer);
  }, [playing]);
  const toggle = (name: string) => {
    setPlayed(0);
    setPlaying((p) => (p === name ? null : name));
  };
  return { playing, played, toggle };
}

export default function Voices() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["value"]>("");
  const [query, setQuery] = useState("");
  const [added, setAdded] = useState<ReadonlySet<string>>(new Set());
  const { playing, played, toggle } = usePlayer();
  const q = query.trim().toLowerCase();
  const shown = VOICES.filter(
    (v) =>
      (!filter || v.lang === filter || v.kind === filter) &&
      (!q || `${v.name} ${v.line}`.toLowerCase().includes(q)),
  );

  return (
    <div className="fg-frame">
      <div className="fg-tb">
        <span className="fg-b-h3">Voice library</span>
        <span className="fg-tb-end">
          <SearchBox
            style={{ width: 220 }}
            placeholder="Search a voice"
            aria-label="Search a voice"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button variant="primary">
            <Icon icon={PlusIcon} size={12} variant="mono" />
            Create a voice
          </Button>
        </span>
      </div>
      <div className="fg-tb fg-tb-sub">
        <Pills label="Filter the voices" options={FILTERS} value={filter} onChange={setFilter} />
        <span className="fg-faint fg-tb-end">
          {shown.length} voice{shown.length === 1 ? "" : "s"}
        </span>
      </div>
      <div className="fg-vlist">
        {shown.map((v) => {
          const on = playing === v.name;
          const isAdded = added.has(v.name);
          return (
            <div key={v.name} className="fg-vrow">
              <button
                type="button"
                className="fg-play"
                aria-label={`${on ? "Pause" : "Play"} ${v.name}`}
                onClick={() => toggle(v.name)}
              >
                <Icon icon={on ? PauseIcon : PlayIcon} size={12} variant="mono" />
              </button>
              <span className={`fg-orb fg-c-${v.hue}`} aria-hidden="true" />
              <div className="fg-grow">
                <b>{v.name}</b>
                <span className="fg-muted fg-trunc">{v.line}</span>
              </div>
              <Waveform bars={BARS} seed={v.seed} played={on ? played : 0} />
              <Badge variant="plain">{v.lang === "fr" ? "French" : "English"}</Badge>
              <Badge variant="plain" dot tone={v.kind === "narration" ? "info" : "success"}>
                {v.kind === "narration" ? "Narration" : "Conversation"}
              </Badge>
              <Button
                size="sm"
                aria-pressed={isAdded}
                onClick={() =>
                  setAdded((s) => {
                    const next = new Set(s);
                    if (next.has(v.name)) next.delete(v.name);
                    else next.add(v.name);
                    return next;
                  })
                }
              >
                <Icon icon={isAdded ? CheckIcon : PlusIcon} size={12} variant="mono" />
                {isAdded ? "Added" : "Add"}
              </Button>
            </div>
          );
        })}
        {shown.length === 0 ? (
          <div className="fg-bempty" style={{ height: "auto", padding: 28 }}>
            <Blueprint scene="search" />
            <b>No voice matches</b>
            <p>Remove a filter or try another word.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
