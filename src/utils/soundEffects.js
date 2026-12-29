
let audioContext = null;
let spinInterval = null;

function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return null;

    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  return audioContext;
}

// Play a single tone
function playTone(frequency, duration, type = "sine", volume = 0.15, delay = 0) {
  const ctx = getAudioContext();

  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  const startTime = ctx.currentTime + delay;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.02);
}

// Wheel spinning tick
function playTick() {
  playTone(650 + Math.random() * 250, 0.045, "square", 0.045);
}

// Start wheel sound
export function startSpinSound() {
  stopSpinSound();

  getAudioContext();

  let tickSpeed = 110;

  spinInterval = setInterval(() => {
    playTick();

    // Gradually increase the ticking speed
    tickSpeed = Math.max(55, tickSpeed - 2);

  }, tickSpeed);
}

// Stop wheel sound
export function stopSpinSound() {
  if (spinInterval) {
    clearInterval(spinInterval);
    spinInterval = null;
  }

  playTone(180, 0.25, "triangle", 0.2);
}

// Challenge reveal sound
export function playRevealSound() {
  playTone(523, 0.12, "sine", 0.15);
  playTone(659, 0.12, "sine", 0.15, 0.1);
  playTone(784, 0.22, "sine", 0.18, 0.2);
}

// Challenge completed sound
export function playCompleteSound() {
  playTone(523, 0.12, "sine", 0.16);
  playTone(659, 0.12, "sine", 0.16, 0.12);
  playTone(784, 0.12, "sine", 0.16, 0.24);
  playTone(1047, 0.3, "sine", 0.18, 0.36);
}

// Challenge skipped sound
export function playSkipSound() {
  playTone(500, 0.12, "triangle", 0.15);
  playTone(350, 0.16, "triangle", 0.13, 0.1);
}
