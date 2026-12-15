import React, { useEffect, useState } from "react";
import "./classroom.css";
const token = document
  .querySelector("meta[name=classroom]")
  ?.getAttribute("content");
const phases = ["Orient", "Model", "Experiment", "Challenge", "Synthesize"];
export default function Classroom({ week }) {
  return token ? (
    <Studio week={week} />
  ) : (
    <small>
      PDF tutoring and lecture notes are available in local classroom mode.
    </small>
  );
}
/** @typedef {{page:number,quote:string}} Citation
 * @typedef {{title?:string,board?:string,question?:string,body:string,citation?:Citation}} Entry
 * @typedef {{step:number,revision:number,cloud:boolean,name?:string,citation?:Citation,log:Entry[],notes:string,marks:[number,string][],attempts:{correct:boolean,expected:string}[]}} Session */
function Studio({ week }) {
  const [s, set] = useState(/** @type {Session|null} */ (null)),
    [error, fail] = useState(""),
    [busy, wait] = useState(false);
  const [question, ask] = useState(""),
    [notes, edit] = useState(""),
    [mark, draw] = useState(""),
    [answer, respond] = useState(""),
    [cloud, enable] = useState(false),
    [voice, sound] = useState(false);
  const speech = window.speechSynthesis;
  function stop() {
    speech?.cancel();
  }
  function speak(entry) {
    stop();
    const local = speech
      ?.getVoices()
      .find((v) => v.localService && v.lang.startsWith("en"));
    if (!local) {
      fail("No local English voice available. Read the transcript below.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(
      entry.body +
        (entry.question && entry.citation ? " " + entry.citation.quote : ""),
    );
    utterance.voice = local;
    speech.speak(utterance);
  }
  async function run(command, text = "", file) {
    wait(true);
    fail("");
    try {
      const res = await fetch(
        "/api/" +
          week.id +
          (file ? "?name=" + encodeURIComponent(file.name) : ""),
        {
          method: file ? "PUT" : command ? "POST" : "GET",
          headers: {
            "X-Classroom": token,
            "Content-Type": file ? "application/pdf" : "application/json",
          },
          body:
            file ||
            (command
              ? JSON.stringify({ command, text, revision: s?.revision, cloud })
              : undefined),
        },
      );
      const next = await res.json();
      if (!res.ok)
        throw Error(
          typeof next.detail === "string"
            ? next.detail
            : "Check file size or input length.",
        );
      set(next);
      if (!command) edit(next.notes);
      if (command === "ask") ask("");
      if (command === "mark") draw("");
      if (voice && ["advance", "ask"].includes(command)) speak(next.log.at(-1));
    } catch (e) {
      fail(e.message + " • Reload if the local service restarted.");
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    run();
    speech?.getVoices();
    return stop;
  }, []);
  const lesson = s?.log.filter((l) => l.board) ?? [],
    current = lesson.at(-1),
    result = s?.attempts.at(-1);
  return (
    <section className="studio">
      <div className="section-label">
        LOCAL CLASSROOM · {s?.revision ? "CHECKPOINT " + s.revision : "PRIVATE"}
      </div>
      {error && <p role="alert">{error}</p>}
      {busy && <small role="status">Working…</small>}
      {s && (
        <fieldset disabled={busy}>
          {!s.name ? (
            <label>
              Link a text PDF to this week • 10 MB max
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => {
                  const f = e.target.files[0];
                  if (f) run(null, "", f);
                  e.target.value = "";
                }}
              />
            </label>
          ) : (
            <>
              <p>
                {s.name} ·{" "}
                {s.citation
                  ? "p. " + s.citation.page
                  : "No objective match. Try a specific question."}
              </p>
              <small>
                Five guided activities · allow 4–6 minutes each.{" "}
                {week.id === "s1-w6"
                  ? "Quadratic optimization"
                  : "Independent reading workshop"}
              </small>
              <ol>
                {phases.map((p, i) => (
                  <li key={p} aria-current={i === s.step ? "step" : undefined}>
                    {p}
                  </li>
                ))}
              </ol>
              {s.cloud ? (
                <label>
                  <input
                    type="checkbox"
                    checked={cloud}
                    onChange={(e) => enable(e.target.checked)}
                  />{" "}
                  Use paid OpenAI explanations (20 requests per server run).
                  Sends the objective, matched excerpt and question or board
                  prompt per request.
                </label>
              ) : (
                <small>
                  Offline guide · questions search your PDF for exact terms. AI
                  generation requires a server key.
                </small>
              )}
              {speech && (
                <label>
                  <input
                    type="checkbox"
                    checked={voice}
                    onChange={(e) => {
                      sound(e.target.checked);
                      stop();
                    }}
                  />{" "}
                  Read aloud using a local English voice
                </label>
              )}
              {current && (
                <>
                  <div className="board">
                    {lesson.map((l, i) => (
                      <div key={i}>
                        <small>
                          0{i + 1} / {l.title}
                        </small>
                        <strong>{l.board}</strong>
                        {s.marks
                          .filter(([n]) => n === i)
                          .map(([, m], j) => (
                            <em key={j}>{m}</em>
                          ))}
                      </div>
                    ))}
                    {week.id === "s1-w6" && (
                      <svg
                        viewBox="0 0 300 110"
                        role="img"
                        aria-label="Quadratic loss with successive weights approaching zero"
                      >
                        <path d="M10 100H290M150 0V108" stroke="#627590" />
                        <path
                          d="M30 10 Q150 190 270 10"
                          stroke="#39d9b3"
                          fill="none"
                          strokeWidth="2"
                        />
                        {Array.from({ length: s.step + 1 }, (_, i) => (
                          <circle
                            key={i}
                            cx={150 + 120 * 0.75 ** i}
                            cy={100 - 90 * 0.75 ** (2 * i)}
                            r="4"
                            fill="#ffc36a"
                          />
                        ))}
                      </svg>
                    )}
                    <input
                      placeholder="Annotate this step"
                      maxLength={160}
                      value={mark}
                      onChange={(e) => draw(e.target.value)}
                    />
                    <button
                      disabled={!mark.trim()}
                      onClick={() => run("mark", mark)}
                    >
                      Add label
                    </button>
                    {!!s.marks.length && (
                      <button onClick={() => run("undo")}>Undo label</button>
                    )}
                  </div>
                  <h3>{current.title}</h3>
                  <p>{current.body}</p>
                  {voice && (
                    <>
                      <button onClick={stop}>Interrupt</button>
                      <button onClick={() => speak(current)}>
                        Replay step
                      </button>
                    </>
                  )}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      stop();
                      run("ask", question);
                    }}
                  >
                    <input
                      required
                      maxLength={800}
                      placeholder="Ask about your source"
                      onFocus={stop}
                      value={question}
                      onChange={(e) => ask(e.target.value)}
                    />
                    <button disabled={!question.trim()}>Ask</button>
                  </form>
                  <div aria-live="polite">
                    {s.log.at(-1).question && <p>{s.log.at(-1).body}</p>}
                    {s.log.at(-1).citation && (
                      <blockquote>
                        p. {s.log.at(-1).citation.page} ·{" "}
                        {s.log.at(-1).citation.quote}
                      </blockquote>
                    )}
                  </div>
                </>
              )}
              {s.step < 4 ? (
                <button className="go" onClick={() => run("advance")}>
                  {current
                    ? "Continue lecture →"
                    : cloud
                      ? "Start AI Lecture"
                      : "Start guided lecture"}
                </button>
              ) : (
                <>
                  <p>
                    {week.id === "s1-w6"
                      ? "For L = w²/2, w = 2 and η = 0.25, what is the next weight?"
                      : "Recall the exact weekly evidence deliverable."}
                  </p>
                  <input
                    placeholder="Your answer"
                    value={answer}
                    onChange={(e) => respond(e.target.value)}
                  />
                  <button
                    disabled={!answer.trim()}
                    onClick={() => run("quiz", answer)}
                  >
                    Check recall
                  </button>
                  {result && (
                    <p>
                      {result.correct
                        ? "Correct"
                        : "Review the worked step. Expected " +
                          result.expected}{" "}
                      · Practice only
                    </p>
                  )}
                </>
              )}
              <textarea
                placeholder="Private notes"
                value={notes}
                maxLength={5000}
                onChange={(e) => edit(e.target.value)}
              />
              <button
                disabled={s.notes === notes}
                onClick={() => run("notes", notes)}
              >
                Save notes
              </button>
              <a
                download={week.id + ".json"}
                href={
                  "data:application/json;charset=utf-8," +
                  encodeURIComponent(JSON.stringify(s, null, 2))
                }
              >
                Export checkpoint
              </a>
              <details>
                <summary>Transcript ({s.log.length})</summary>
                {s.log.map((l, i) => (
                  <p key={i}>
                    <b>{l.question || l.title}</b> · {l.body}{" "}
                    {l.citation && " [p. " + l.citation.page + "]"}
                  </p>
                ))}
              </details>
            </>
          )}
        </fieldset>
      )}
    </section>
  );
}

export function ProgressTransfer({ progress, update }) {
  const [message, show] = useState("");
  async function merge(file) {
    try {
      if (file?.size > 100000) throw Error();
      const data = file ? JSON.parse(await file.text()) : progress;
      const response = await fetch("/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Classroom": token },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw Error();
      const imported = await response.json();
      update((old) => {
        const next = { ...old };
        for (const [week, tasks] of Object.entries(imported))
          next[week] = { ...next[week], ...tasks };
        return next;
      });
      show("Merged completed checks. Existing checks retained.");
    } catch {
      show("Cannot merge. Check progress format and server connection.");
    }
  }
  return (
    <details style={{ marginBottom: 20 }}>
      <summary>Transfer self-reported progress</summary>
      <a
        className="text-button"
        download="checklist.json"
        href={
          "data:application/json," +
          encodeURIComponent(JSON.stringify(progress))
        }
      >
        Export browser checklist
      </a>
      {token && (
        <div>
          <p>
            Merge adds completed checks to SQLite and restores saved checks to
            this browser. It never clears checks or awards mastery.
          </p>
          <button className="secondary" onClick={() => merge()}>
            Merge this browser
          </button>
          <label>
            Merge checklist file{" "}
            <input
              type="file"
              accept=".json"
              onChange={(e) => {
                if (e.target.files[0]) merge(e.target.files[0]);
              }}
            />
          </label>
          <p role="status">{message}</p>
        </div>
      )}
    </details>
  );
}
