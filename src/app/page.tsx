"use client";
//test
// Home page for the classroom Bluebook spinner.
import Link from "next/link";
import { useMemo, useState } from "react";
import WheelOfFortune from "@armin-eslami/wheel-of-fortune";
import { SPINNER_ITEMS, type SpinnerItem } from "@/lib/spinner-items";

import { SPINNER_ITEMS, type SpinnerItem } from "@/lib/spinner-items";`r`n`r`nexport default function Home() {
  const [selectedItem, setSelectedItem] = useState<SpinnerItem | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [targetSegmentId, setTargetSegmentId] = useState<number>();

  const segments = useMemo(
    () =>
      SPINNER_ITEMS.map((item, index) => ({
        id: index + 1,
        title: `${item.ref}\n${item.label.toUpperCase()}`,
        color: index % 5 === 0 ? "#9a772f" : index % 2 === 0 ? "#2f6494" : "#0e2a47",
        textColor: "#ffffff",
      })),
    [],
  );

  function spinWheel() {
    if (isSpinning) {
      return;
    }

    const nextIndex = Math.floor(Math.random() * SPINNER_ITEMS.length);
    setTargetSegmentId(nextIndex + 1);
    setIsSpinning(true);
  }

  function handleStop() {
    if (!targetSegmentId) {
      setIsSpinning(false);
      return;
    }

    setSelectedItem(SPINNER_ITEMS[targetSegmentId - 1]);
    setIsSpinning(false);
  }

  return (
    <main className="page-shell">
      <section className="hero-card">
        <p className="eyebrow">Bluebook 22nd Edition Classroom Tool</p>
        <h1>Spin for a Bluebook rule, table, or review prompt.</h1>
        <p className="lede">
          Each spin lands on a Bluebook reference for students to find,
          explain, and apply. The wheel uses short references and prompts
          rather than reproducing the book itself.
        </p>
        <div className="hero-ornament" aria-hidden="true">
          <div className="ornament-card ornament-card-main">
            <span>Rule</span>
            <strong>R10</strong>
            <em>Cases</em>
          </div>
          <div className="ornament-card ornament-card-accent">
            <span>Table</span>
            <strong>T6</strong>
            <em>Case Names</em>
          </div>
          <div className="ornament-ring" />
        </div>
        <div className="hero-actions">
          <button className="spin-button" onClick={spinWheel} disabled={isSpinning}>
            {isSpinning ? "Spinning..." : "Spin the Wheel"}
          </button>
          <a
            className="source-link"
            href="https://www.legalbluebook.com/bluebook/v22/quick-style-guide"
            target="_blank"
            rel="noreferrer"
          >
            Bluebook Style Guide
          </a>
          <Link className="source-link answer-link" href="/answer-key">
            Answer Key
          </Link>
        </div>
      </section>

      <section className="spinner-layout">
        <div className="wheel-panel">
          <div className="wheel-stack">
            <WheelOfFortune
              className="wheel-widget"
              segments={segments}
              spinning={isSpinning}
              targetSegementId={targetSegmentId}
              onStop={handleStop}
              spinDuration={4600}
              resetDuration={0}
              spinPerSecond={2.8}
              fontFamily="Aptos, Segoe UI, sans-serif"
              fontSize="19px"
              stripLight
              numberOfLights={26}
              lightBlinkInterval={120}
              lightColor="#f4d487"
              dimmedLightColor="#8e6e32"
              lightBorderColor="#fff8ea"
              lightBorderSize={2}
              borderColorGradients={{
                stop1: "#f8f0df",
                stop2: "#dcc08b",
                stop3: "#c89f4b",
                stop4: "#a77c36",
                stop5: "#f7ebcf",
              }}
              innerCircleBorderColor="#fff8ea"
              innerCircleColorGradients={{
                stop1: "#f8f1e0",
                stop2: "#f1e5ca",
                stop3: "#ebd7aa",
                stop4: "#dfc283",
                stop5: "#cca462",
                stop6: "#b8863c",
                stop7: "#a7742d",
                stop8: "#8f6324",
              }}
              innerCircleShineColors={{
                color1: "rgba(255,255,255,0.85)",
                color2: "rgba(255,255,255,0.55)",
                color3: "rgba(255,255,255,0.75)",
              }}
              arrowColorGradients={{
                color1: "#8a2d2b",
                color2: "#c14b46",
              }}
              arrowBorderColorGradients={{
                color1: "#f2d28d",
                color2: "#e5bb63",
                color3: "#fff4d6",
              }}
              shouldArrowBlink={false}
              styles={{ width: "100%", maxWidth: "680px" }}
            />
          </div>
        </div>

        <aside className="result-card">
          <p className="result-kicker">Current prompt</p>
          {selectedItem ? (
            <>
              <h2>
                {selectedItem.ref}: {selectedItem.title}
              </h2>
              <p className="result-type">{selectedItem.type}</p>
              <p>{selectedItem.prompt}</p>
              <div className="challenge-box">
                <p className="challenge-label">In-class challenge</p>
                <p>{selectedItem.inClass}</p>
              </div>
              <div className="challenge-box challenge-box-secondary">
                <p className="challenge-label">Take-home challenge</p>
                <p>{selectedItem.takeHome}</p>
              </div>
            </>
          ) : (
            <>
              <h2>Ready for the first spin</h2>
              <p>
                Use the wheel to call on a Bluebook topic, then have a student
                locate the rule or table and share the proper citation form.
              </p>
              <div className="challenge-box">
                <p className="challenge-label">In class</p>
                <p>Spin, find the reference, and give one quick explanation or correction.</p>
              </div>
              <div className="challenge-box challenge-box-secondary">
                <p className="challenge-label">Take home</p>
                <p>After class, expand the topic into a full citation example or short written rule summary.</p>
              </div>
            </>
          )}
        </aside>
      </section>
    </main>
  );
}


