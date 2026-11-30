import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useInstrument } from "../../context/useInstrument";
import { useProgress } from "../../context/useProgress";
// Reuse the same lesson stylesheet as the previous trumpet lesson.
import "../violin/Lesson5-FirstNotes.css";

function LongTones() {
  const [mode, setMode] = useState("learn");

  const { instrument } = useInstrument();
  const { completeLesson } = useProgress();
  const navigate = useNavigate();

  const handleComplete = () => {
    completeLesson(instrument, 6);
    navigate("/lessons");
  };

  const nextMode = () => {
    if (mode === "learn") {
      setMode("practice");
    } else if (mode === "practice") {
      setMode("play");
    }
  };

  return (
    <div className="app">
      <header className="top-bar">
        <div className="logo">Long Tones &amp; Tone Quality</div>

        <div className="profile">
          <span>🎺</span>
        </div>
      </header>

      <main className="lesson-page">
        <Link to="/lessons" className="back-link">
          ← Back to Lessons
        </Link>

        <section className="lesson-header">
          <p className="eyebrow">LESSON 6 OF 10 • TRUMPET</p>

          <h1>Long Tones &amp; Tone Quality</h1>

          <p>Learn to hold notes with a steady, clear sound.</p>
        </section>

        <div className="lesson-modes">
          <button
            className={
              mode === "learn" ? "mode-button active" : "mode-button"
            }
            onClick={() => setMode("learn")}
          >
            Learn
          </button>

          <button
            className={
              mode === "practice" ? "mode-button active" : "mode-button"
            }
            onClick={() => setMode("practice")}
          >
            Practice
          </button>

          <button
            className={
              mode === "play" ? "mode-button active" : "mode-button"
            }
            onClick={() => setMode("play")}
          >
            Play
          </button>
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
        <div className="instrument-display">
          <span>🎺</span>
        </div>

        <div className="lesson-section">
          <h2>What Are Long Tones?</h2>

          <p>
            A long tone is a note that you hold for several seconds instead of
            playing it briefly. Long tones help you develop control over your
            airflow and build a more consistent trumpet sound.

            You already know how to play C, D, E, and F. In this lesson, you
            will use those familiar notes in a different way: instead of
            moving quickly from one note to another, you will focus on keeping
            each note steady from beginning to end.

            Start with a comfortable note and hold it for four slow counts.
            Do not worry about playing loudly. Aim for a relaxed, even sound.
          </p>
        </div>

        <div className="lesson-section">
          <h2>How to Hold a Steady Note</h2>

          <p>
            Before you play, sit or stand upright and let your shoulders
            relax. Take a comfortable breath, then begin the note with a
            gentle, controlled start.

            Keep the air moving throughout the entire note. Try not to let
            the sound become weaker at the end, and avoid pushing extra air
            suddenly to keep it going.

            Keep your lips comfortably firm around the mouthpiece, but do not
            squeeze them tightly. Use only the mouthpiece pressure needed to
            keep a comfortable seal. If your lips become tired, stop and rest
            before continuing.

            When you finish the note, release the air naturally. Take a
            relaxed breath before starting the next one.
          </p>
        </div>

        <div className="lesson-section">
          <h2>Listen to Your Tone</h2>

          <p>
            A clear tone should sound steady and centered. As you hold a
            note, listen for changes in the sound.

            A wavering note may mean your airflow is changing. A note that
            starts with a bump or a burst of air may need a gentler beginning.
            A thin or strained sound can happen when you tighten your lips
            or press the mouthpiece too hard.

            Do not try to fix every problem by blowing harder. Relax, take a
            comfortable breath, and try again with steady air and an
            easy embouchure.

            Long tones are about control, not volume. A quiet, comfortable
            note that stays even is better practice than a loud note that
            feels forced.
          </p>
        </div>

        <div className="lesson-section">
          <h2>Use the Notes You Already Know</h2>

          <p>
            You can practice long tones with the four notes from your first
            song. Use the same fingerings you learned in the previous lesson.
            Play one note at a time and focus on holding it evenly.
          </p>

          <div className="note-grid">
            <div className="note-card">
              <strong>C</strong>
              <span>No valves pressed</span>
            </div>

            <div className="note-card">
              <strong>D</strong>
              <span>Valves 1 and 3</span>
            </div>

            <div className="note-card">
              <strong>E</strong>
              <span>Valves 1 and 2</span>
            </div>

            <div className="note-card">
              <strong>F</strong>
              <span>Valve 1</span>
            </div>
          </div>
        </div>

        <div className="lesson-section">
          <h2>Remember</h2>

          <p>
            Keep your posture relaxed, breathe comfortably, and maintain
            steady airflow from the start of each note to the finish.

            Do not force a longer note by tightening your lips or pressing
            the mouthpiece harder. If you feel strain or your lips become
            tired, take a break.

            Practice for a short time with good control rather than trying
            to hold notes for as long as possible. Your goal is a clear,
            even sound that feels comfortable to produce.
          </p>
        </div>
      </section>

      <div className="lesson-next">
        <button onClick={onNext}>Next →</button>
      </div>
    </>
  );
}

function PracticeSection({ onNext }) {
  return (
    <>
      <section className="practice-card">
        <p className="eyebrow">PRACTICE</p>

        <h2>Hold Each Note for Four Counts</h2>

        <p>
          Start with the written note C, using the same fingering from your
          first song. Take a comfortable breath and hold the note for four
          slow counts.

          Keep the sound even. Listen carefully to make sure it does not
          suddenly get louder, softer, or shaky. Rest for a moment, then
          repeat the exercise.

          When C feels comfortable, try the same exercise with D, E, and F.
          Play each note separately and give yourself a short rest between
          attempts.
        </p>

        <div className="practice-note">C</div>

        <div className="practice-tip">
          💡 Keep the air moving steadily for all four counts. Do not squeeze
          your lips or press the mouthpiece harder as the note continues.
          Take a break if your lips feel tired.
        </div>
      </section>

      <div className="lesson-next">
        <button onClick={onNext}>Next →</button>
      </div>
    </>
  );
}

function PlaySection({ onComplete }) {
  return (
    <>
      <section className="play-card">
        <p className="eyebrow">PLAY</p>

        <h2>Play the Long-Tone Exercise</h2>

        <p>
          For your final challenge, play the four notes from your first song
          as long tones: C, D, E, and F.

          Hold each note for four slow counts. Take a comfortable breath
          before the first note, and allow yourself a short breath between
          notes if you need one.

          Keep each note steady from beginning to end. Focus on a clear,
          comfortable sound instead of playing loudly or trying to hold the
          notes for as long as possible.

          Use the fingerings you already know:
          C uses no valves, D uses valves 1 and 3, E uses valves 1 and 2,
          and F uses valve 1.

          When you finish the sequence, repeat it if you would like another
          try. Take a rest if your lips become tired.
        </p>

        <div className="play-sequence">
          <span>C</span>
          <span>→</span>
          <span>D</span>
          <span>→</span>
          <span>E</span>
          <span>→</span>
          <span>F</span>
        </div>

        <div className="play-status">
          🎤 Listening for your notes...
        </div>
      </section>

      <div className="lesson-completion">
        <p>Ready to complete the lesson?</p>

        <button className="complete-button" onClick={onComplete}>
          Complete Lesson →
        </button>
      </div>
    </>
  );
}

export default LongTones;
