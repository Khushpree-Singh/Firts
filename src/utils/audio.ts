// Web Audio API Synthesizer for Birthday Melodies and Sound Effects

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play Pop Sound Effect (for balloons and gift opening)
export function playPopSound() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {
    console.log('Audio not allowed yet:', e);
  }
}

// Play Fanfare / Party Celebration Chime
export function playFanfareSound() {
  try {
    const ctx = getAudioContext();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = ctx.currentTime + idx * 0.12;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.25, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.4);
    });
  } catch (e) {
    console.log('Audio play error:', e);
  }
}

// Play Candle Blow / Whoosh Sound
export function playCandleBlowSound() {
  try {
    const ctx = getAudioContext();
    const bufferSize = ctx.sampleRate * 0.5; // 0.5 sec noise
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.5);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  } catch (e) {
    console.log('Audio blow error:', e);
  }
}

// Happy Birthday Song Synthesizer Melody
interface Note {
  freq: number;
  duration: number;
}

const HAPPY_BIRTHDAY_NOTES: Note[] = [
  // Happy birthday to you
  { freq: 261.63, duration: 0.35 }, // C4
  { freq: 261.63, duration: 0.25 }, // C4
  { freq: 293.66, duration: 0.5 },  // D4
  { freq: 261.63, duration: 0.5 },  // C4
  { freq: 349.23, duration: 0.5 },  // F4
  { freq: 329.63, duration: 0.8 },  // E4

  // Happy birthday to you
  { freq: 261.63, duration: 0.35 }, // C4
  { freq: 261.63, duration: 0.25 }, // C4
  { freq: 293.66, duration: 0.5 },  // D4
  { freq: 261.63, duration: 0.5 },  // C4
  { freq: 392.00, duration: 0.5 },  // G4
  { freq: 349.23, duration: 0.8 },  // F4

  // Happy birthday dear Khushpreet
  { freq: 261.63, duration: 0.35 }, // C4
  { freq: 261.63, duration: 0.25 }, // C4
  { freq: 523.25, duration: 0.5 },  // C5
  { freq: 440.00, duration: 0.5 },  // A4
  { freq: 349.23, duration: 0.5 },  // F4
  { freq: 329.63, duration: 0.5 },  // E4
  { freq: 293.66, duration: 0.8 },  // D4

  // Happy birthday to you
  { freq: 466.16, duration: 0.35 }, // Bb4
  { freq: 466.16, duration: 0.25 }, // Bb4
  { freq: 440.00, duration: 0.5 },  // A4
  { freq: 349.23, duration: 0.5 },  // F4
  { freq: 392.00, duration: 0.5 },  // G4
  { freq: 349.23, duration: 1.0 },  // F4
];

let songTimeoutIds: number[] = [];

export function playHappyBirthdaySong(onEnded?: () => void): boolean {
  stopHappyBirthdaySong();
  try {
    const ctx = getAudioContext();
    let currTime = ctx.currentTime + 0.1;

    HAPPY_BIRTHDAY_NOTES.forEach((note, index) => {
      const timeoutId = window.setTimeout(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.freq, ctx.currentTime);

        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + note.duration * 0.9);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + note.duration * 0.9);

        if (index === HAPPY_BIRTHDAY_NOTES.length - 1 && onEnded) {
          setTimeout(onEnded, note.duration * 1000);
        }
      }, (currTime - ctx.currentTime) * 1000);

      songTimeoutIds.push(timeoutId);
      currTime += note.duration + 0.05;
    });

    return true;
  } catch (e) {
    console.error('Playback error:', e);
    return false;
  }
}

export function stopHappyBirthdaySong() {
  songTimeoutIds.forEach(id => clearTimeout(id));
  songTimeoutIds = [];
}
