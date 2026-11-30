
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useInstrument } from "../../context/useInstrument";
import { useProgress } from "../../context/useProgress";
import "../violin/Lesson5-FirstNotes.css";

function DynamicsExpression() {
  const [mode, setMode] = useState("learn");

  const { instrument } = useInstrument();
  const { completeLesson } = useProgress();
  const navigate = useNavigate();

  const handleComplete = () => {
    completeLesson(instrument, 10);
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
          <p className="eyebrow">LESSON 10 OF 10 • TRUMPET</p>
          <h1>Dynamics & Musical Expression</h1>
          <p>
            Learn how to control your volume, shape musical phrases, and
            bring more expression into your trumpet playing.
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
        <h2>1. What Are Dynamics?</h2>

        <p>
          Dynamics are instructions in music that tell you how loudly or
          softly to play. They help create contrast, emotion, and variety
          in a musical performance.
        </p>

        <p>
          Playing every note at the same volume can make music sound flat.
          Changing your volume at the right moments helps make a melody
          more interesting and expressive.
        </p>

        <p>
          On the trumpet, dynamics are controlled mainly through your
          airflow, breath support, and embouchure. You should be able to
          change volume without losing control of your sound.
        </p>
      </section>

      <section className="lesson-section">
        <h2>2. Understanding Dynamic Symbols</h2>

        <p>
          Music uses Italian words and abbreviations to show how loudly
          or softly a passage should be played.
        </p>

        <div className="note-grid">
          <div className="note-card">
            <h3>pp</h3>
            <p><strong>Pianissimo</strong></p>
            <p>Very softly</p>
          </div>

          <div className="note-card">
            <h3>p</h3>
            <p><strong>Piano</strong></p>
            <p>Softly</p>
          </div>

          <div className="note-card">
            <h3>mp</h3>
            <p><strong>Mezzo-piano</strong></p>
            <p>Moderately softly</p>
          </div>

          <div className="note-card">
            <h3>mf</h3>
            <p><strong>Mezzo-forte</strong></p>
            <p>Moderately loudly</p>
          </div>

          <div className="note-card">
            <h3>f</h3>
            <p><strong>Forte</strong></p>
            <p>Loudly</p>
          </div>

          <div className="note-card">
            <h3>ff</h3>
            <p><strong>Fortissimo</strong></p>
            <p>Very loudly</p>
          </div>
        </div>

        <p>
          These symbols tell you the intended volume. They do not mean
          you should force your lips or blow as hard as possible.
        </p>
      </section>

      <section className="lesson-section">
        <h2>3. Playing Softly (Piano)</h2>

        <p>
          Piano, written as <strong>p</strong>, means to play softly.
          Playing softly on the trumpet requires control rather than simply
          using less air.
        </p>

        <p>When practicing soft notes:</p>

        <ul>
          <li>Use a relaxed and controlled embouchure.</li>
          <li>Keep your airflow steady and supported.</li>
          <li>Avoid letting your lips collapse or become loose.</li>
          <li>Focus on keeping the note clear and centered.</li>
          <li>Avoid squeezing the sound to make it quieter.</li>
        </ul>

        <p>
          A soft note should still have a stable pitch and a clear tone.
          It should not sound weak, airy, or forced.
        </p>
      </section>

      <section className="lesson-section">
        <h2>4. Playing Loudly (Forte)</h2>

        <p>
          Forte, written as <strong>f</strong>, means to play loudly.
          A louder trumpet sound needs stronger, well-supported airflow
          and a stable embouchure.
        </p>

        <p>When playing louder:</p>

        <ul>
          <li>Take a comfortable, full breath.</li>
          <li>Use supported airflow rather than pushing from your throat.</li>
          <li>Keep your lips firm but not excessively tight.</li>
          <li>Maintain a consistent and clear tone.</li>
          <li>Avoid forcing the instrument or straining.</li>
        </ul>

        <p>
          Louder playing should sound fuller, not strained or uncontrolled.
          If your sound becomes harsh or your lips hurt, stop and rest.
        </p>
      </section>

      <section className="lesson-section">
        <h2>5. Crescendo – Gradually Getting Louder</h2>

        <p>
          A crescendo means gradually increasing the volume of your playing.
          It is often shown by a symbol that starts narrow and opens wider.
        </p>

        <div className="note-card">
          <h3>cresc. or &lt;</h3>
          <p>Gradually get louder</p>
        </div>

        <p>
          Imagine holding one note and slowly increasing its volume without
          changing its pitch.
        </p>

        <p>
          The change should be smooth. Do not suddenly jump from soft to loud.
          Maintain a steady tone throughout the increase.
        </p>
      </section>

      <section className="lesson-section">
        <h2>6. Diminuendo – Gradually Getting Softer</h2>

        <p>
          A diminuendo means gradually decreasing the volume of your playing.
          It is also called a decrescendo.
        </p>

        <div className="note-card">
          <h3>dim. or &gt;</h3>
          <p>Gradually get softer</p>
        </div>

        <p>
          Start with a comfortable sound and slowly reduce the volume while
          keeping the note steady and supported.
        </p>

        <p>
          Do not let the note fade into an uncontrolled or airy sound.
          Keep the pitch stable until you finish the note.
        </p>
      </section>

      <section className="lesson-section">
        <h2>7. Musical Expression and Phrasing</h2>

        <p>
          Musical expression is the way you communicate feeling and meaning
          through your playing. Dynamics are one of the tools musicians use
          to create expression.
        </p>

        <p>
          A musical phrase is a group of notes that belong together, similar
          to a sentence in speech. Phrasing helps the melody sound natural
          rather than like a collection of unrelated notes.
        </p>

        <p>To improve your phrasing:</p>

        <ul>
          <li>Think about where a musical phrase begins and ends.</li>
          <li>Use your breathing to support the complete phrase.</li>
          <li>Notice where the music becomes louder or softer.</li>
          <li>Avoid making every note sound exactly the same.</li>
          <li>Keep the melody smooth and connected when appropriate.</li>
        </ul>
      </section>

      <section className="lesson-section">
        <h2>8. Common Mistakes to Avoid</h2>

        <ul>
          <li>Blowing too hard when trying to play loudly.</li>
          <li>Letting your tone become weak when playing softly.</li>
          <li>Changing pitch while trying to change volume.</li>
          <li>Making sudden volume changes instead of gradual ones.</li>
          <li>Tightening your throat or straining your lips.</li>
          <li>Ignoring dynamic markings in written music.</li>
        </ul>

        <p>
          Remember: good dynamic control means changing volume while
          maintaining a steady, clear, and controlled sound.
        </p>
      </section>

      <section className="lesson-section">
        <h2>What You Should Remember</h2>

        <ul>
          <li>Dynamics tell you how loudly or softly to play.</li>
          <li>P means soft and F means loud.</li>
          <li>Crescendo means gradually getting louder.</li>
          <li>Diminuendo means gradually getting softer.</li>
          <li>Good airflow helps maintain tone at different volumes.</li>
          <li>Musical phrasing helps make a melody expressive.</li>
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

        <h2>Control Your Volume</h2>

        <p>
          These exercises will help you play at different volumes and
          gradually change your dynamics without losing your tone.
        </p>

        <div className="practice-card">
          <h3>Step 1: Practice Soft and Loud Notes</h3>

          <p>
            Choose a comfortable note you already know, such as C.
            Play it softly, then rest briefly and play it at a louder volume.
          </p>

          <div className="note-grid">
            <div className="note-card">
              <h3>p</h3>
              <p>Play softly</p>
            </div>

            <div className="note-card">
              <h3>f</h3>
              <p>Play loudly</p>
            </div>
          </div>

          <p>
            Keep the pitch steady in both attempts. Focus on changing
            volume without squeezing your lips or forcing your airflow.
          </p>
        </div>

        <div className="practice-card">
          <h3>Step 2: Practice a Crescendo</h3>

          <p>
            Hold a comfortable note and gradually increase its volume.
            Start softly and slowly build toward a louder sound.
          </p>

          <div className="play-sequence">
            <span>p</span>
            <span>→</span>
            <span>mp</span>
            <span>→</span>
            <span>mf</span>
            <span>→</span>
            <span>f</span>
          </div>

          <p>
            Make the change gradual rather than jumping between volumes.
            Keep the note steady throughout.
          </p>
        </div>

        <div className="practice-card">
          <h3>Step 3: Practice a Diminuendo</h3>

          <p>
            Now reverse the exercise. Begin at a comfortable louder volume
            and gradually become softer.
          </p>

          <div className="play-sequence">
            <span>f</span>
            <span>→</span>
            <span>mf</span>
            <span>→</span>
            <span>mp</span>
            <span>→</span>
            <span>p</span>
          </div>

          <p>
            Keep your tone clear as the volume decreases. Do not allow
            the note to become airy or lose its pitch.
          </p>
        </div>

        <div className="practice-card">
          <h3>Step 4: Shape a Melody</h3>

          <p>
            Play the following notes. Begin softly, gradually become louder
            toward the middle, and then become softer again.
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
          </div>

          <p>
            Think of the first notes as the beginning of a crescendo and
            the final notes as the beginning of a diminuendo.
          </p>
        </div>

        <div className="practice-tip">
          <p>
            💡 Do not try to play as loudly as possible. Your goal is to
            control your volume while keeping a healthy, consistent tone.
            Take breaks between exercises.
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
        <p className="lesson-eyebrow">FINAL PLAY TEST</p>

        <h2>Express Yourself Through Music</h2>

        <p>
          This is your final trumpet lesson challenge. Play the melody
          below while gradually changing your volume.
        </p>

        <p>
          Begin softly, grow louder as you approach the middle, and
          gradually become softer as you finish.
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

        <div className="practice-card">
          <h3>Follow the Dynamic Pattern</h3>

          <div className="play-sequence">
            <span>p</span>
            <span>→</span>
            <span>mp</span>
            <span>→</span>
            <span>mf</span>
            <span>→</span>
            <span>f</span>
            <span>→</span>
            <span>mf</span>
            <span>→</span>
            <span>mp</span>
            <span>→</span>
            <span>p</span>
          </div>

          <p>
            Use the first half of the melody to gradually increase volume.
            Use the second half to gradually decrease volume.
          </p>
        </div>

        <div className="practice-card">
          <h3>What to Focus On</h3>

          <ul>
            <li>Start with a soft but clear sound.</li>
            <li>Gradually increase your volume toward the middle.</li>
            <li>Reach your strongest controlled sound around G.</li>
            <li>Gradually become softer as you play the descending notes.</li>
            <li>Keep your pitch and tone steady throughout.</li>
            <li>Finish the final note gently and with control.</li>
          </ul>
        </div>

        <div className="play-status">
          🎤 Listening for your notes...
        </div>

        <div className="practice-tip">
          <strong>Final Reminder:</strong>
          <p>
            Musical expression is about control, not just volume.
            Make every note clear and let the changes in dynamics
            shape the melody.
          </p>
        </div>

        <div className="lesson-completion">
                  <button className="complete-button" onClick={onComplete}>
            Complete Lesson
          </button>
        </div>
      </div>
    </div>
  );
}

export default DynamicsExpression;
