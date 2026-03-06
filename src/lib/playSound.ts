export type SoundPreset = "gentle" | "alert" | "alarm" | "buzzer";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function playGentle(ctx: AudioContext) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = "sine";
  osc.frequency.setValueAtTime(880, ctx.currentTime);
  osc.frequency.setValueAtTime(1760, ctx.currentTime + 0.1);

  gain.gain.setValueAtTime(0.5, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.5);
}

function playAlert(ctx: AudioContext) {
  // Two clear beeps with a short gap
  for (let i = 0; i < 2; i++) {
    const offset = i * 0.25;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "square";
    osc.frequency.setValueAtTime(1200, ctx.currentTime + offset);

    gain.gain.setValueAtTime(0, ctx.currentTime + offset);
    gain.gain.linearRampToValueAtTime(0.6, ctx.currentTime + offset + 0.02);
    gain.gain.setValueAtTime(0.6, ctx.currentTime + offset + 0.12);
    gain.gain.exponentialRampToValueAtTime(
      0.01,
      ctx.currentTime + offset + 0.2,
    );

    osc.start(ctx.currentTime + offset);
    osc.stop(ctx.currentTime + offset + 0.2);
  }
}

function playAlarm(ctx: AudioContext) {
  // Three rapid high-pitched beeps, repeated twice
  for (let round = 0; round < 2; round++) {
    for (let i = 0; i < 3; i++) {
      const offset = round * 0.55 + i * 0.15;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = "square";
      osc.frequency.setValueAtTime(1800, ctx.currentTime + offset);

      gain.gain.setValueAtTime(0, ctx.currentTime + offset);
      gain.gain.linearRampToValueAtTime(0.7, ctx.currentTime + offset + 0.01);
      gain.gain.setValueAtTime(0.7, ctx.currentTime + offset + 0.08);
      gain.gain.exponentialRampToValueAtTime(
        0.01,
        ctx.currentTime + offset + 0.12,
      );

      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + 0.12);
    }
  }
}

function playBuzzer(ctx: AudioContext) {
  // Low, harsh buzzing sound
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(150, ctx.currentTime);
  osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.8);

  gain.gain.setValueAtTime(0.8, ctx.currentTime);
  gain.gain.setValueAtTime(0.8, ctx.currentTime + 0.6);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.9);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.9);
}

const players: Record<SoundPreset, (ctx: AudioContext) => void> = {
  gentle: playGentle,
  alert: playAlert,
  alarm: playAlarm,
  buzzer: playBuzzer,
};

export function playSound(preset: SoundPreset): void {
  try {
    const ctx = getAudioContext();
    players[preset](ctx);
  } catch {
    // Audio not supported — fail silently
  }
}
