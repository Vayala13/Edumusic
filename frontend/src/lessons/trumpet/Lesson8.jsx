import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useInstrument } from "../../context/useInstrument";
import { useProgress } from "../../context/useProgress";
import "../violin/Lesson5-FirstNotes.css";

function ReadingTrumpetMusic() {
  const [mode, setMode] = useState("learn");

  const { instrument } = useInstrument();
  const { completeLesson } = useProgress();
  const navigate = useNavigate();

  const handleComplete = () => {
    completeLesson(instrument, 8);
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
        <div className="logo">🎵 EduMusic</div>
        <div className="profile">🎺</div>
      </header>

      <main className="lesson-page">
        <Link to="/lessons" className="back-link">
          ← Back to Lessons
        </Link>

        <div className="lesson-header">
          <p className="eyebrow">LESSON 8 OF 10 • TRUMPET</p>
          <h1>Reading Trumpet Music</h1>
          <p>
            Learn how to read notes on the musical staff and connect written
            notes to the fingerings you already know.
          </p>
        </div>

        <div className="lesson-modes">
          <button
            className={`mode-button ${mode === "learn" ? "active" : ""}`}
            onClick={() => setMode("learn")}
          >
            Learn
          </button>

          <button
            className={`mode-button ${mode === "practice" ? "active" : ""}`}
            onClick={() => setMode("practice")}
          >
            Practice
          </button>

          <button
            className={`mode-button ${mode === "play" ? "active" : ""}`}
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
    <div className="lesson-content">
      <div className="instrument-display">
        <span>🎼</span>
      </div>

      <section className="lesson-section">
        <h2>1. What Is Musical Notation?</h2>

        <p>
          Musical notation is the system musicians use to write down music.
          Instead of relying on memory, musicians can read notes from a
          written piece of music and know what to play.
        </p>

        <p>
          Notes are placed on a set of five horizontal lines called a
          <strong> staff</strong>. The position of each note tells you which
          pitch to play. Notes can be placed directly on a line or in the
          space between two lines.
        </p>

        <p>
          Trumpet music is usually written using the <strong>treble clef</strong>.
          The musical alphabet uses seven letters:
          <strong> A, B, C, D, E, F, and G</strong>. After G, the letters begin
          again at A.
        </p>
      </section>

      <section className="lesson-section">
        <h2>2. The Five Lines and Four Spaces</h2>

        <p>
          The five lines of the treble-clef staff are named from the bottom
          upward:
        </p>

        <div className="note-grid">
          <div className="note-card">
            <h3>E</h3>
            <p>Bottom line</p>
          </div>

          <div className="note-card">
            <h3>G</h3>
            <p>Second line</p>
          </div>

          <div className="note-card">
            <h3>B</h3>
            <p>Middle line</p>
          </div>

          <div className="note-card">
            <h3>D</h3>
            <p>Fourth line</p>
          </div>

          <div className="note-card">
            <h3>F</h3>
            <p>Top line</p>
          </div>
        </div>

        <p>
          A useful way to remember the line notes is:
          <strong> Every Good Boy Does Fine.</strong>
        </p>

        <p>
          The four spaces are also named from the bottom upward:
        </p>

        <div className="note-grid">
          <div className="note-card">
            <h3>F</h3>
            <p>Bottom space</p>
          </div>

          <div className="note-card">
            <h3>A</h3>
            <p>Second space</p>
          </div>

          <div className="note-card">
            <h3>C</h3>
            <p>Third space</p>
          </div>

          <div className="note-card">
            <h3>E</h3>
            <p>Top space</p>
          </div>
        </div>

        <p>
          The spaces spell the word <strong>FACE</strong>, which makes them
          easy to remember.
        </p>

        <p>
          Notes that are too high or too low to fit on the staff use small
          extra lines called <strong>ledger lines</strong>.
        </p>
      </section>

      <section className="lesson-section">
        <h2>3. Recognizing Your Trumpet Notes</h2>

        <p>
          When reading trumpet music, your first job is to identify the
          written note. Once you know its name, you can use the fingering
          knowledge from your earlier lessons to play it.
        </p>

        <p>Review these familiar written notes:</p>

        <div className="note-grid">
          <div className="note-card">
            <h3>C</h3>
            <p>No valves pressed</p>
          </div>

          <div className="note-card">
            <h3>D</h3>
            <p>Valves 1 and 3</p>
          </div>

          <div className="note-card">
            <h3>E</h3>
            <p>Valves 1 and 2</p>
          </div>

          <div className="note-card">
            <h3>F</h3>
            <p>Valve 1</p>
          </div>

          <div className="note-card">
            <h3>G</h3>
            <p>No valves pressed</p>
          </div>
        </div>

        <p>
          Remember that a trumpet can play different pitches using the same
          valve combination. Your lips and airflow help produce the different
          notes.
        </p>
      </section>

      <section className="lesson-section">
        <h2>4. How to Read Music Correctly</h2>

        <p>
          Music is read from left to right. Each note tells you what pitch
          comes next, while its position on the staff tells you which note
          it represents.
        </p>

        <p>When you look at a piece of trumpet music:</p>

        <ul>
          <li>Look at the clef to understand which note system is being used.</li>
          <li>Find the note's position on the staff.</li>
          <li>Identify the written note name.</li>
          <li>Remember the correct trumpet fingering.</li>
          <li>Play the note while keeping a steady sound.</li>
        </ul>
      </section>

      <section className="lesson-section">
        <h2>5. Important Trumpet Reminder</h2>

        <p>
          A standard B-flat trumpet is a transposing instrument. This means
          that the written note and the actual sounding pitch are different.
          For example, written C sounds as concert B-flat.
        </p>

        <p>
          For this lesson, focus on recognizing the written note names in
          trumpet music. You do not need to calculate the concert pitch while
          learning to read the notes.
        </p>
      </section>

      <section className="lesson-section">
        <h2>What You Should Remember</h2>

        <ul>
          <li>Trumpet music is generally written in treble clef.</li>
          <li>The staff contains five lines and four spaces.</li>
          <li>The lines from bottom to top are E, G, B, D, F.</li>
          <li>The spaces from bottom to top spell F, A, C, E.</li>
          <li>Read notes from left to right.</li>
          <li>Identify the note before choosing its fingering.</li>
        </ul>
      </section>

      <div className="lesson-next">
        <button onClick={onNext}>Continue to Practice →</button>
      </div>
    </div>
  );
}

function PracticeSection({ onNext }) {
  return (
    <div className="lesson-content">
      <div className="practice-card">
        <p className="lesson-eyebrow">PRACTICE TIME</p>

        <h2>Read the Notes Before You Play</h2>

        <p>
          Practice identifying each written note before thinking about its
          fingering. Say the note name out loud, then recall how to play it
          on your trumpet.
        </p>

        <div className="practice-card">
          <h3>Step 1: Identify the Notes</h3>

          <div className="note-grid">
            <div className="note-card">
              <h3>C</h3>
              <p>Say: C</p>
            </div>

            <div className="note-card">
              <h3>D</h3>
              <p>Say: D</p>
            </div>

            <div className="note-card">
              <h3>E</h3>
              <p>Say: E</p>
            </div>

            <div className="note-card">
              <h3>F</h3>
              <p>Say: F</p>
            </div>

            <div className="note-card">
              <h3>G</h3>
              <p>Say: G</p>
            </div>
          </div>
        </div>

        <div className="practice-card">
          <h3>Step 2: Recall the Fingerings</h3>

          <p>
            After identifying each note, remember the valve combination
            you learned in your earlier lessons.
          </p>

          <ul>
            <li>C – No valves</li>
            <li>D – Valves 1 and 3</li>
            <li>E – Valves 1 and 2</li>
            <li>F – Valve 1</li>
            <li>G – No valves</li>
          </ul>
        </div>

        <div className="practice-card">
          <h3>Step 3: Read in Order</h3>

          <p>Read this sequence from left to right:</p>

          <div className="play-sequence">
            <span>C</span>
            <span>→</span>
            <span>D</span>
            <span>→</span>
            <span>E</span>
            <span>→</span>
            <span>F</span>
            <span>→</span>
            <span>G</span>
          </div>

          <p>
            Then read it backward:
          </p>

          <div className="play-sequence">
            <span>G</span>
            <span>→</span>
            <span>F</span>
            <span>→</span>
            <span>E</span>
            <span>→</span>
            <span>D</span>
            <span>→</span>
            <span>C</span>
          </div>
        </div>

        <div className="practice-tip">
          
          <p>
            💡 Take your time. Do not rush to play the notes. The goal is to
            recognize each written note without having to guess.
          </p>
        </div>

        <div className="lesson-next">
          <button onClick={onNext}>Continue to Play Test →</button>
        </div>
      </div>
    </div>
  );
}

function PlaySection({ onComplete }) {
  return (
    <div className="lesson-content">
      <div className="play-card">
        <p className="lesson-eyebrow">PLAY TEST</p>

        <h2>Read and Play the Melody</h2>

        <p>
          Your challenge is to read the note sequence below and play each
          note in the correct order.
        </p>

        <p>
          Before playing each note, identify its name and remember the
          correct fingering.
        </p>

        <div className="play-sequence">
          <span>C</span>
          <span>→</span>
          <span>D</span>
          <span>→</span>
          <span>E</span>
          <span>→</span>
          <span>F</span>
          <span>→</span>
          <span>G</span>
          <span>→</span>
          <span>F</span>
          <span>→</span>
          <span>E</span>
          <span>→</span>
          <span>D</span>
          <span>→</span>
          <span>C</span>
        </div>

        <div className="play-status">
          🎤 Listening for your notes...
        </div>

        <div className="practice-tip">
          <strong>Remember:</strong>
          <p>
            Read from left to right. Try to recognize each note before
            playing it. Keep your posture relaxed and your sound steady.
          </p>
        </div>

        <div className="lesson-completion">
          <h3>Lesson Complete!</h3>

          <p>
            You have learned how to recognize notes on the treble-clef staff
            and connect them to your trumpet fingerings.
          </p>

          <button className="complete-button" onClick={onComplete}>
            Complete Lesson
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReadingTrumpetMusic;