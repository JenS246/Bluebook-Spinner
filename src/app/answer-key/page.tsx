import Link from "next/link";
import { ANSWER_KEY_ENTRIES } from "@/lib/answer-key";
import { SPINNER_ITEMS } from "@/lib/spinner-items";

const answerByRef = new Map(ANSWER_KEY_ENTRIES.map((entry) => [entry.ref, entry]));

export default function AnswerKeyPage() {
  return (
    <main className="page-shell answer-page-shell">
      <section className="hero-card answer-hero">
        <p className="eyebrow">Bluebook 22nd Edition Reference</p>
        <h1>Answer key for students and instructors.</h1>
        <p className="lede">
          Every live spinner topic on the wheel appears below with the exact prompt,
          the quick in-class question, the take-home task, and a matching answer guide.
        </p>
        <p className="answer-count">{SPINNER_ITEMS.length} distinct spinner options, {SPINNER_ITEMS.length} matching answer entries.</p>
        <div className="answer-chip-row" aria-label="Spinner references covered in this guide">
          {SPINNER_ITEMS.map((item) => (
            <span className="answer-chip" key={item.ref}>{item.ref}</span>
          ))}
        </div>
        <div className="hero-actions">
          <Link className="spin-button" href="/">
            Back to Spinner
          </Link>
          <a
            className="source-link"
            href="https://www.legalbluebook.com/bluebook/v22/quick-style-guide"
            target="_blank"
            rel="noreferrer"
          >
            Bluebook Style Guide
          </a>
        </div>
      </section>

      <section className="answer-layout">
        <div className="answer-column">
          <div className="answer-header-card">
            <p className="eyebrow">Student Key</p>
            <h2>What students should know</h2>
            <p>Each card mirrors one exact wheel option and gives a concise student-facing answer.</p>
          </div>
          {SPINNER_ITEMS.map((item) => {
            const entry = answerByRef.get(item.ref);
            if (!entry) {
              return null;
            }

            return (
              <article className="answer-card student-card" key={`student-${item.ref}`}>
                <p className="answer-ref">{item.ref}</p>
                <p className="answer-type">{item.type}</p>
                <h3>{item.ref}: {item.title}</h3>
                <p><strong>Spinner prompt:</strong> {item.prompt}</p>
                <p><strong>In-class question:</strong> {item.inClass}</p>
                <p><strong>Take-home task:</strong> {item.takeHome}</p>
                <p><strong>Focus:</strong> {entry.studentFocus}</p>
                <p><strong>Quick answer:</strong> {entry.sample}</p>
              </article>
            );
          })}
        </div>

        <div className="answer-column">
          <div className="answer-header-card instructor-header-card">
            <p className="eyebrow">Instructor Key</p>
            <h2>What to listen for</h2>
            <p>Use these notes to check each wheel question quickly and consistently during class.</p>
          </div>
          {SPINNER_ITEMS.map((item) => {
            const entry = answerByRef.get(item.ref);
            if (!entry) {
              return null;
            }

            return (
              <article className="answer-card instructor-card" key={`instructor-${item.ref}`}>
                <p className="answer-ref">{item.ref}</p>
                <p className="answer-type">{item.type}</p>
                <h3>{item.ref}: {item.title}</h3>
                <p><strong>Spinner prompt:</strong> {item.prompt}</p>
                <p><strong>Listen for:</strong> {entry.instructorLookFor}</p>
                <p><strong>Acceptable answer:</strong> {entry.instructorAnswer}</p>
                <p><strong>Common miss:</strong> {entry.commonMiss}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
