"use client";

import { useEffect, useReducer, useRef, useState } from "react";

const TICK_MS = 900;
const VISIBLE_SLOTS = 12;

interface State {
  tick: number;
  committed: number;
  delivered: number;
  outbox: number[]; // committed events waiting for the relay
  inFlight: number | null; // event leased by the relay, not yet acknowledged
  brokerUp: boolean;
}

type Action = "tick" | "toggle-broker";

const INITIAL: State = {
  tick: 0,
  committed: 3,
  delivered: 1,
  outbox: [3],
  inFlight: 2,
  brokerUp: true,
};

function reducer(s: State, action: Action): State {
  if (action === "toggle-broker") {
    // Losing the broker mid-send returns the leased event to the front of the outbox.
    const returned = s.brokerUp && s.inFlight !== null ? [s.inFlight] : [];
    return { ...s, brokerUp: !s.brokerUp, inFlight: null, outbox: [...returned, ...s.outbox] };
  }

  const tick = s.tick + 1;
  const delivered = s.delivered + (s.inFlight === null ? 0 : 1);
  let { committed, outbox } = s;
  let inFlight: number | null = null;

  // Writes land every other tick and the relay sends every tick, so a backlog drains.
  if (tick % 2 === 0) {
    committed += 1;
    outbox = [...outbox, committed];
  }
  if (s.brokerUp && outbox.length > 0) {
    [inFlight, ...outbox] = outbox;
  }
  return { ...s, tick, committed, delivered, outbox, inFlight };
}

function Wire({ label, packet, down }: { label: string; packet: number | null; down?: boolean }) {
  return (
    <div className="wire" data-down={down || undefined}>
      <span className="wire-label">{label}</span>
      <span className="wire-line">{packet !== null && <i key={packet} className="packet" />}</span>
    </div>
  );
}

export default function OutboxDemo() {
  const [s, dispatch] = useReducer(reducer, INITIAL);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = setInterval(() => dispatch("tick"), TICK_MS);
    return () => clearInterval(timer);
  }, [playing, visible]);

  const waiting = s.outbox.length + (s.inFlight === null ? 0 : 1);
  const lost = s.committed - s.delivered - waiting;
  const overflow = Math.max(0, s.outbox.length - VISIBLE_SLOTS);

  let status = "Broker is up. Events are relayed as soon as they commit.";
  if (!s.brokerUp) status = "Broker is down. Writes still commit and their events wait in the outbox.";
  else if (s.outbox.length > 1) status = "Broker is back. The relay is draining the backlog in order.";

  return (
    <div ref={ref} className="demo" data-paused={!playing || undefined}>
      <div className="demo-flow">
        <div className="node">
          <span className="node-title">service</span>
          <span className="node-sub">handles a write</span>
        </div>

        <Wire label="commit" packet={s.committed} />

        <div className="node node-db">
          <span className="node-title">database</span>
          <span className="node-sub">one transaction</span>
          <div className="db-table">
            <span>orders</span>
            <span className="tabular-nums">{s.committed} rows</span>
          </div>
          <div className="db-table">
            <span>outbox</span>
            <span className="tabular-nums">{overflow > 0 ? `+${overflow} more` : `${s.outbox.length} waiting`}</span>
          </div>
          <div className="slots" aria-hidden>
            {Array.from({ length: VISIBLE_SLOTS }, (_, i) => (
              <i key={i} data-full={i < s.outbox.length || undefined} />
            ))}
          </div>
        </div>

        <Wire label={s.brokerUp ? "relay" : "retrying"} packet={s.inFlight} down={!s.brokerUp} />

        <div className="node" data-down={!s.brokerUp || undefined}>
          <span className="node-title">broker</span>
          <span className="node-sub">{s.brokerUp ? "up" : "down"}</span>
        </div>
      </div>

      <p className="demo-status" role="status">{status}</p>

      <div className="demo-bar">
        <dl>
          <div><dt>committed</dt><dd>{s.committed}</dd></div>
          <div><dt>delivered</dt><dd>{s.delivered}</dd></div>
          <div><dt>waiting</dt><dd>{waiting}</dd></div>
          <div><dt>lost</dt><dd className="text-[var(--status-shipped)]">{lost}</dd></div>
        </dl>
        <div className="flex gap-2">
          <button
            type="button"
            className="demo-button demo-button-primary"
            onClick={() => {
              dispatch("toggle-broker");
              setPlaying(true);
            }}
          >
            {s.brokerUp ? "Kill the broker" : "Restore the broker"}
          </button>
          <button type="button" className="demo-button" onClick={() => setPlaying((p) => !p)}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
    </div>
  );
}
