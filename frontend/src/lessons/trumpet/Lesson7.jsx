import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useInstrument } from "../../context/useInstrument";
import { useProgress } from "../../context/useProgress";
import "../violin/Lesson5-FirstNotes.css";

function ExpandingRange() {
  const [mode, setMode] = useState("learn");
  const { instrument } = useInstrument();
  const { completeLesson } = useProgress();
  const navigate = useNavigate();

  const handleComplete = () => {
    completeLesson(instrument, 7);
    navigate("/lessons");
  };

  const nextMode = () => {
    if (mode === "learn") setMode("practice");
    else if (mode === "practice") setMode("play");
  };

  return (
    <div className="app">
      <header className="top-bar">
        <div className="logo">Expanding Your Note Range</div>
        <div className="profile"><span>🎺</span></div>
      </header>

      <main className="lesson-page">
        <Link to="/lessons" className="back-link">← Back to Lessons</Link>

        <section className="lesson-header">
          <p className="eyebrow">LESSON 7 OF 10 • TRUMPET</p>
          <h1>Expanding Your Note Range</h1>
          <p>Learn to reach higher notes with control and comfort.</p>
        </section>

        <div className="lesson-modes">
          <button className={mode === "learn" ? "mode-button active" : "mode-button"} onClick={() => setMode("learn")}>Learn</button>
          <button className={mode === "practice" ? "mode-button active" : "mode-button"} onClick={() => setMode("practice")}>Practice</button>
          <button className={mode === "play" ? "mode-button active" : "mode-button"} onClick={() => setMode("play")}>Play</button>
        </div>

        {mode === "learn" && <LearnSection onNext={nextMode} />}
        {mode === "practice" && <PracticeSection onNext={nextMode} />}
        {mode === "play" && <PlaySection onComplete={handleComplete} />}
      </main>
      <Navbar />
    </div>
  );
}

function LearnSection({ onNext }) {
  return (
    <>
      <section className="lesson-content">
        <div className="instrument-display"><span>🎺</span></div>

        <div className="lesson-section">
          <h2>What Is Your Note Range?</h2>
          <p>
            Your note range is the collection of low and high notes you can
            play comfortably on your trumpet. So far, you have practiced the
            beginner notes C, D, E, and F.

            In this lesson, you will begin extending that range by learning
            two notes above F: G and A. These notes give you a chance to
            explore a higher part of the trumpet without needing to learn a
            completely new set of techniques.

            Expanding your range takes time. Do not expect to reach every
            higher note immediately. The goal is to produce each new note
            comfortably and with a clear sound.
          </p>
        </div>

        <div className="lesson-section">
          <h2>How to Approach Higher Notes</h2>
          <p>
            Higher notes require a more focused combination of air and
            embouchure. Keep your air moving steadily and let your lips
            adjust naturally as you move upward.

            Avoid squeezing your lips together, clenching your jaw, or
            pressing the mouthpiece harder against your face. These habits
            can make higher notes feel more difficult and can cause your
            lips to tire quickly.

            Keep your shoulders relaxed and use a comfortable breath.
            Think of keeping the airflow focused and supported rather than
            simply blowing harder.

            If a note does not come out clearly, stop, relax, and try again
            at a comfortable volume. Do not force the note.
          </p>
        </div>

        <div className="lesson-section">
          <h2>Meet Your New Notes</h2>
          <p>
            The next two notes in this exercise are written G and A. Review
            their valve combinations below before playing.

            Written G uses no valves, just like the C you already know.
            Written A uses the first and second valves together. Keep your
            fingers relaxed and press the valves straight down.
          </p>
          <div className="note-grid">
            <div className="note-card"><strong>G</strong><span>No valves pressed</span></div>
            <div className="note-card"><strong>A</strong><span>Valves 1 and 2</span></div>
          </div>
        </div>

        <div className="lesson-section">
          <h2>Move Up One Step at a Time</h2>
          <p>
            Before trying the new notes, play a note you already know,
            such as C or E. Then move through the familiar notes toward F
            before attempting G.

            Once G feels comfortable, rest briefly and try A. Keep each
            attempt short and relaxed. You can return to a familiar note
            whenever you need to reset your embouchure.

            You do not need to play higher and higher in one breath. Take
            breaks between attempts, especially if your lips begin to feel
            tired.
          </p>
        </div>

        <div className="lesson-section">
          <h2>Remember</h2>
          <p>
            Building your range is gradual. A clear, comfortable note is
            more useful than a high note produced by squeezing or forcing.

            Keep your posture relaxed, maintain steady airflow, and allow
            your lips to adjust without excessive pressure. Practice the
            new notes for short periods and take rests when needed.

            If G or A feels difficult today, return to C, D, E, and F and
            try the new notes again another time. Consistent, relaxed
            practice will help you develop control.
          </p>
        </div>
      </section>
      <div className="lesson-next"><button onClick={onNext}>Next →</button></div>
    </>
  );
}

function PracticeSection({ onNext }) {
  return (
    <>
      <section className="practice-card">
        <p className="eyebrow">PRACTICE</p>
        <h2>Practice Reaching G and A</h2>
        <p>
          Begin with a familiar note such as C. Play it comfortably, then
          move through D, E, and F at a relaxed pace.

          Next, try written G. Leave all three valves open and focus on
          keeping your airflow steady. Play the note briefly, rest, and
          repeat if it feels comfortable.

          When G feels secure, try written A by pressing the first and
          second valves. Do not force the note or push the mouthpiece
          harder against your lips.

          Finish by returning to a familiar note. Notice whether you can
          keep your sound relaxed and controlled as you move between the
          familiar notes and the new ones.
        </p>
        <div className="practice-note">G</div>
        <div className="practice-tip">
          💡 Try G first, then A. Use a comfortable volume, keep your
          shoulders relaxed, and rest between attempts. If your lips feel
          strained, stop and take a break.
        </div>
      </section>
      <div className="lesson-next"><button onClick={onNext}>Next →</button></div>
    </>
  );
}

function PlaySection({ onComplete }) {
  return (
    <>
      <section className="play-card">
        <p className="eyebrow">PLAY</p>
        <h2>Play the Range-Building Exercise</h2>
        <p>
          Your final challenge is to play a short sequence that moves from
          your familiar notes into the two new notes from this lesson.

          Play C, D, E, F, G, and A in order. Keep each note comfortable
          and clear. You may take a short breath or pause between notes if
          needed.

          Remember the fingerings:
          C uses no valves, D uses valves 1 and 3, E uses valves 1 and 2,
          F uses valve 1, G uses no valves, and A uses valves 1 and 2.

          Focus on reaching G and A without squeezing your lips or forcing
          extra air. If either new note feels uncomfortable, stop and rest
          before trying again.
        </p>
        <div className="play-sequence">
          <span>C</span><span>→</span><span>D</span><span>→</span>
          <span>E</span><span>→</span><span>F</span><span>→</span>
          <span>G</span><span>→</span><span>A</span>
        </div>
        <div className="play-status">🎤 Listening for your notes...</div>
      </section>

      <div className="lesson-completion">
        <p>Ready to complete the lesson?</p>
        <button className="complete-button" onClick={onComplete}>Complete Lesson →</button>
      </div>
    </>
  );
}

export default ExpandingRange;
