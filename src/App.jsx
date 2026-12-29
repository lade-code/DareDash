
import { useState } from "react";
import {
  Settings,
  History,
  Volume2,
  Sparkles,
  Zap,
} from "lucide-react";

import Wheel from "./components/Wheel-temp";
import ChallengeCard from "./components/ChallengeCard-temp";

import { categories } from "./data/categories";
import { challenges } from "./data/challenges";

import {
  getRandomCategory,
  getRandomChallenge,
} from "./utils/randomizer";

import { calculateWheelRotation } from "./utils/wheelCalculator";

import {
  startSpinSound,
  stopSpinSound,
} from "./utils/soundEffects";

import "./App.css";

function App() {
  // Wheel states
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);

  // Selected category and challenge
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedChallenge, setSelectedChallenge] = useState(null);

  // Track the last challenge shown in each category
  const [lastChallengeIds, setLastChallengeIds] = useState({});

  // Challenge history
  const [history, setHistory] = useState([]);

  // Spin the wheel
  function handleSpin() {
    if (spinning || selectedCategory) return;

    // Randomly select a category
    const randomIndex = getRandomCategory(categories);
    const category = categories[randomIndex];

    // Select a challenge from that category
    const challenge = getRandomChallenge(
      challenges,
      category.id,
      lastChallengeIds[category.id]
    );

    if (!challenge) return;

    // Store the selected category and challenge
    setSelectedCategory(category);
    setSelectedChallenge(challenge);

    // Calculate wheel rotation
    const newRotation = calculateWheelRotation(
      rotation,
      randomIndex,
      categories.length
    );

    // Start party spinning sound
    startSpinSound();

    setRotation(newRotation);
    setSpinning(true);
  }

  // Called when wheel animation finishes
  function handleSpinEnd() {
    setSpinning(false);

    // Stop spinning sound and play stopping effect
    stopSpinSound();
  }

  // End the current turn
  function endTurn(status) {
    if (!selectedChallenge || spinning) return;

    // Remember the challenge to prevent immediate repetition
    setLastChallengeIds((previous) => ({
      ...previous,
      [selectedCategory.id]: selectedChallenge.id,
    }));

    // Record the challenge in history
    setHistory((previous) => [
      {
        id: selectedChallenge.id,
        category: selectedCategory.name,
        challenge: selectedChallenge.text,
        status,
        date: new Date().toISOString(),
      },
      ...previous,
    ]);

    // Clear the current turn
    setSelectedChallenge(null);
    setSelectedCategory(null);
  }

  return (
    <main className="app">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="/" className="brand">
          <span className="brand-icon">
            <Zap size={21} fill="currentColor" />
          </span>

          <span>
            Dare<span className="brand-highlight">Dash</span>
          </span>
        </a>

        <div className="nav-actions">
          <button
            className="icon-button"
            aria-label="History"
            title="History"
          >
            <History size={19} />
          </button>

          <button
            className="icon-button"
            aria-label="Sound"
            title="Sound settings"
          >
            <Volume2 size={19} />
          </button>

          <button
            className="icon-button"
            aria-label="Settings"
            title="Settings"
          >
            <Settings size={19} />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="eyebrow">
          <Sparkles size={14} />
          THE ULTIMATE PARTY GAME
        </div>

        <h1>
          Let the fun
          <br />
          <span>begin.</span>
        </h1>

        <p className="hero-description">
          Gather your people, spin the wheel and see what
          fate has in store for you.
        </p>
      </section>

      {/* GAME AREA */}
      <section className="game-area">
        <div className="game-heading">
          <div>
            <span className="section-label">
              YOUR GAME STARTS HERE
            </span>

            <h2>Spin the wheel</h2>
          </div>

          <span className="category-count">
            08 CATEGORIES
          </span>
        </div>

        {/* SPINNING WHEEL */}
        <Wheel
          categories={categories}
          rotation={rotation}
          spinning={spinning}
          onSpinEnd={handleSpinEnd}
        />

        {/* WHEEL STATUS */}
        <div className="wheel-caption">
          <span className="caption-dot" />

          {spinning
            ? "The wheel is spinning..."
            : selectedChallenge
              ? "Your challenge is ready!"
              : "The wheel is ready. Are you?"}
        </div>

        {/* SPIN BUTTON */}
        <div className="spin-controls">
          <button
            className="spin-button"
            onClick={handleSpin}
            disabled={spinning || Boolean(selectedCategory)}
          >
            <Zap size={19} fill="currentColor" />

            {spinning
              ? "Spinning..."
              : selectedCategory
                ? "Complete your challenge"
                : "SPIN THE WHEEL"}
          </button>
        </div>

        {/* CHALLENGE RESULT */}
        {selectedCategory && !spinning && selectedChallenge && (
          <ChallengeCard
            challenge={selectedChallenge}
            category={selectedCategory}
            onComplete={() => endTurn("Completed")}
            onSkip={() => endTurn("Skipped")}
          />
        )}

        {/* CATEGORY LIST */}
        {/* <div className="category-section">
          <div className="category-heading">
            <h3>What's on the wheel?</h3>
            <span>8 unique experiences</span>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <div
                className="category-item"
                key={category.id}
              >
                <span
                  className="category-dot"
                  style={{ background: category.color }}
                />

                {category.name}
              </div>
            ))}
          </div>
        </div> */}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span>DAREDASH © 2026</span>
        <span>SPIN. PICK. DARE.</span>
      </footer>
    </main>
  );
}

export default App;