
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useInstrument } from "../../context/useInstrument";
import { useProgress } from "../../context/useProgress";
import "../violin/Lesson5-FirstNotes.css";

function RhythmArticulation() {
  const [mode, setMode] = useState("learn");

  const { instrument } = useInstrument();
  const { completeLesson } = useProgress();
  const navigate = useNavigate();

  const handleComplete = () => {
    completeLesson(instrument, 9);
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
          <p className="eyebrow">LESSON 9 OF 10 • TRUMPET</p>
          <h1>Rhythm, Articulation & Tonguing</h1>
          <p>
            Learn how to control the timing of your notes and use your tongue
            to produce clear, controlled beginnings.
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
        <span>🎺</span>
      </div>

      <section className="lesson-section">
        <h2>1. What Is Rhythm?</h2>

        <p>
          Rhythm is the pattern of sounds and silences in music. It tells you
          when to play a note, how long to hold it, and when to move to the
          next note.
        </p>

        <p>
          Good rhythm means keeping your notes evenly spaced and following
          the beat. Even when you play the correct notes, the music can sound
          wrong if the timing is inconsistent.
        </p>

        <p>
          A steady beat is the foundation of rhythm. Try tapping your foot
          evenly while counting along with the music.
        </p>
      </section>

      <section className="lesson-section">
        <h2>2. Understanding Note Lengths</h2>

        <p>
          Different note symbols tell you how long to hold a sound. Here are
          three basic note values to begin with:
        </p>

        <div className="note-grid">
          <div className="note-card">
            <h3>𝅝</h3>
            <p><strong>Whole note</strong></p>
            <p>Hold for 4 beats</p>
          </div>

          <div className="note-card">
            <h3>𝅗𝅥</h3>
            <p><strong>Half note</strong></p>
            <p>Hold for 2 beats</p>
          </div>

          <div className="note-card">
            <h3>♩</h3>
            <p><strong>Quarter note</strong></p>
            <p>Hold for 1 beat</p>
          </div>
        </div>

        <p>
          For example, if you count four steady beats:
        </p>

        <div className="play-sequence">
          <span>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
        </div>

        <p>
          A whole note lasts for all four beats, a half note lasts for two,
          and a quarter note lasts for one.
        </p>
      </section>

      <section className="lesson-section">
        <h2>3. What Is Articulation?</h2>

        <p>
          Articulation describes how a note begins and ends. It helps give
          music its character and makes notes sound connected, separated,
          soft, or sharp.
        </p>

        <p>
          On the trumpet, articulation is especially important because the
          way you start a note affects how clearly it can be heard.
        </p>

        <p>
          Beginners should first focus on producing clean, consistent
          beginnings for each note.
        </p>
      </section>

      <section className="lesson-section">
        <h2>4. Learning to Use Your Tongue</h2>

        <p>
          Tonguing is the technique used to start individual notes by
          briefly interrupting the airflow with your tongue.
        </p>

        <p>
          Think of saying the syllable <strong>"too"</strong> or
          <strong> "doo"</strong>. Your tongue makes a small movement near
          the front of your mouth, helping the note begin clearly.
        </p>

        <p>To tongue a note correctly:</p>

        <ul>
          <li>Keep your lips in your normal playing position.</li>
          <li>Start with steady air moving through the instrument.</li>
          <li>Use the tip of your tongue to briefly interrupt the airflow.</li>
          <li>Release your tongue to let the air start the note.</li>
          <li>Keep the airflow steady after the note begins.</li>
        </ul>

        <p>
          Your tongue should not push the air or create a hard attack.
          The air supports the sound while the tongue helps control its start.
        </p>
      </section>

      <section className="lesson-section">
        <h2>5. Single Tonguing</h2>

        <p>
          Single tonguing is the basic technique of starting each note with
          one tongue movement. It is used in many beginner trumpet exercises
          and melodies.
        </p>

        <p>
          Try saying "too, too, too, too" evenly. Each syllable represents
          the beginning of a new note.
        </p>

        <p>
          When playing, aim for every note to have a similar beginning and
          volume. Avoid making the first note much louder than the others.
        </p>
      </section>

      <section className="lesson-section">
        <h2>6. Connected Notes and Separated Notes</h2>

        <p>
          Notes can be played in different ways depending on the music.
        </p>

        <div className="note-grid">
          <div className="note-card">
            <h3>Legato</h3>
            <p>
              Notes are played smoothly and connected, with little or no
              silence between them.
            </p>
          </div>

          <div className="note-card">
            <h3>Staccato</h3>
            <p>
              Notes are played shorter and more separated, leaving a small
              space between sounds.
            </p>
          </div>
        </div>

        <p>
          Do not confuse short notes with weak notes. A short note can still
          have a clear, supported sound.
        </p>
      </section>

      <section className="lesson-section">
        <h2>7. Common Mistakes to Avoid</h2>

        <ul>
          <li>Using too much tongue movement when starting a note.</li>
          <li>Stopping the airflow completely between every note.</li>
          <li>Playing notes at uneven speeds.</li>
          <li>Making each note begin too aggressively.</li>
          <li>Holding your breath or tightening your throat.</li>
          <li>Rushing through a rhythm before you understand it.</li>
        </ul>

        <p>
          Remember that good tonguing comes from coordination between your
          tongue and steady airflow, not from forcing either one.
        </p>
      </section>

      <section className="lesson-section">
        <h2>What You Should Remember</h2>

        <ul>
          <li>Rhythm controls when notes happen and how long they last.</li>
          <li>A steady beat helps keep music in time.</li>
          <li>Articulation controls how notes begin and end.</li>
          <li>Tonguing helps create clear individual notes.</li>
          <li>Single tonguing uses one tongue movement per note.</li>
          <li>Legato notes are connected, while staccato notes are separated.</li>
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

        <h2>Develop Your Rhythm and Tonguing</h2>

        <p>
          These exercises will help you coordinate your tongue, airflow,
          and timing. Start slowly and focus on making every note clear.
        </p>

        <div className="practice-card">
          <h3>Step 1: Find a Steady Beat</h3>

          <p>
            Tap your foot or clap your hands while counting:
          </p>

          <div className="play-sequence">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
          </div>

          <p>
            Keep the spaces between each number equal. Repeat until you can
            maintain a steady beat without speeding up.
          </p>
        </div>

        <div className="practice-card">
          <h3>Step 2: Practice Tonguing</h3>

          <p>
            Without playing, gently say "too, too, too, too" at an even pace.
            Notice how your tongue moves to begin each syllable.
          </p>

          <p>
            Now play a comfortable note on your trumpet. Use one gentle
            tongue movement for each new note while keeping your airflow
            steady.
          </p>

          <p>
            Repeat four times, aiming for notes that start clearly and sound
            similar to one another.
          </p>
        </div>

        <div className="practice-card">
          <h3>Step 3: Practice Repeated Notes</h3>

          <p>
            Play the same note four times, using one tongue movement for
            each note.
          </p>

          <div className="play-sequence">
            <span>C</span>
            <span>C</span>
            <span>C</span>
            <span>C</span>
          </div>

          <p>
            Keep the notes evenly spaced. Do not change your fingering
            between repetitions.
          </p>
        </div>

        <div className="practice-card">
          <h3>Step 4: Practice Changing Notes</h3>

          <p>
            Now play this sequence, tonguing each note clearly:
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

          <p>
            Change your fingering smoothly while keeping the timing even.
          </p>
        </div>

        <div className="practice-tip">
          <p>
            💡Start slowly. It is better to play four clear notes at a steady
            pace than to play quickly with uneven timing or unclear attacks.
            Rest if your lips become tired.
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

        <h2>Play with Clear Rhythm and Tonguing</h2>

        <p>
          Your challenge is to play the sequence below. Each note should
          have a clear beginning, and the notes should stay evenly spaced.
        </p>

        <p>
          Use one gentle tongue movement for every note. Keep your airflow
          steady and change your fingering when the note changes.
        </p>

        <div className="play-sequence">
          <span>C</span>
          <span>→</span>
          <span>C</span>
          <span>→</span>
          <span>D</span>
          <span>→</span>
          <span>D</span>
          <span>→</span>
          <span>E</span>
          <span>→</span>
          <span>E</span>
          <span>→</span>
          <span>F</span>
          <span>→</span>
          <span>G</span>
        </div>

        <div className="practice-card">
          <h3>How to Play the Test</h3>

          <ul>
            <li>Count each note evenly as you play.</li>
            <li>Tongue gently at the beginning of every note.</li>
            <li>Keep repeated notes at the same pitch.</li>
            <li>Change your fingering when moving to a new note.</li>
            <li>Keep the sound steady and avoid rushing.</li>
          </ul>
        </div>

        <div className="play-status">
          🎤 Listening for your notes...
        </div>

        <div className="practice-tip">
          <strong>Remember:</strong>
          <p>
            The goal is not speed. Focus on clear note beginnings, even
            timing, and controlled airflow.
          </p>
        </div>

        <div className="lesson-completion">
          <h3>Lesson Complete!</h3>

          <p>
            You have learned how rhythm, articulation, and tonguing work
            together to help you play clearer and more controlled music.
          </p>

          <button className="complete-button" onClick={onComplete}>
            Complete Lesson
          </button>
        </div>
      </div>
    </div>
  );
}

export default RhythmArticulation;
