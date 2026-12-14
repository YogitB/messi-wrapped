/**
 * Original synthesized pulse for this project.
 * It is not a recording, and it is not a copyrighted track.
 * Sound stays off until the listener turns it on.
 */

let ctx: AudioContext | null = null;
let timer: number | null = null;

const NOTES = [130.81, 155.56, 196.0, 233.08, 174.61];

function blip(frequency: number, when: number) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(frequency, when);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.045, when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.22);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + 0.24);
}

export function musicIsOn(): boolean {
  return timer !== null;
}

export async function setMusic(on: boolean): Promise<boolean> {
  if (!on) {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    await ctx?.close();
    ctx = null;
    return false;
  }
  if (timer !== null) return true;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return false;
  ctx = new AudioCtx();
  await ctx.resume();
  let step = 0;
  const tick = () => {
    if (!ctx) return;
    blip(NOTES[step % NOTES.length], ctx.currentTime);
    if (step % 4 === 0) blip(NOTES[0] / 2, ctx.currentTime);
    step += 1;
  };
  tick();
  timer = window.setInterval(tick, 480);
  return true;
}
