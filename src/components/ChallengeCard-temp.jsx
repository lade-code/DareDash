
import { Check, SkipForward, Sparkles } from "lucide-react";

import {
  playRevealSound,
  playCompleteSound,
  playSkipSound,
} from "../utils/soundEffects";

import { useEffect } from "react";

function ChallengeCard({ challenge, category, onComplete, onSkip }) {
  useEffect(() => {
    if (challenge && category) {
      playRevealSound();
    }
  }, [challenge, category]);

  if (!challenge || !category) return null;

  function handleComplete() {
    playCompleteSound();
    onComplete();
  }

  function handleSkip() {
    playSkipSound();
    onSkip();
  }

  return (
    <div className="challenge-card">
      <div className="challenge-card-top">
        <span className="challenge-icon">
          <Sparkles size={18} />
        </span>

        <span className="challenge-category">
          {category.name}
        </span>
      </div>

      <span className="challenge-label">
        YOUR CHALLENGE
      </span>

      <h3>{challenge.text}</h3>

      <div className="challenge-actions">
        <button
          className="complete-button"
          onClick={handleComplete}
        >
          <Check size={18} />
          Completed
        </button>

        <button
          className="skip-button"
          onClick={handleSkip}
        >
          <SkipForward size={17} />
          Skip
        </button>
      </div>

      <p className="challenge-footer">
        One spin. One challenge. Let the fun continue!
      </p>
    </div>
  );
}

export default ChallengeCard;
