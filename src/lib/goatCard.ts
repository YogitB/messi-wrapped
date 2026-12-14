import { closingLine, duels, stats, tally } from "../data/stats";

/**
 * Draws the share card onto a canvas and downloads it as a PNG.
 * The on-screen card is HTML. This path does not depend on html-to-image,
 * so the download still works if a CSS filter misbehaves.
 */

const WIDTH = 1080;
const HEIGHT = 1350;

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > max && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function draw(ctx: CanvasRenderingContext2D) {
  const sky = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  sky.addColorStop(0, "#071018");
  sky.addColorStop(0.55, "#12315c");
  sky.addColorStop(1, "#071018");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = "#75aadb";
  ctx.fillRect(0, 0, WIDTH, 18);
  ctx.fillStyle = "#f4f7fb";
  ctx.fillRect(0, 18, WIDTH, 18);
  ctx.fillStyle = "#75aadb";
  ctx.fillRect(0, 36, WIDTH, 18);

  ctx.fillStyle = "#f5c451";
  ctx.font = "500 34px Outfit, sans-serif";
  ctx.fillText("MESSI WRAPPED", 72, 140);

  ctx.fillStyle = "#f4f7fb";
  ctx.font = "400 132px Anton, sans-serif";
  ctx.fillText("GOAT", 72, 290);
  ctx.fillText("CARD", 72, 410);

  ctx.strokeStyle = "#f5c451";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(72, 450);
  ctx.lineTo(280, 450);
  ctx.stroke();

  const cells = [
    [String(stats.messi.ballons.value), "Ballon d'Or"],
    [String(stats.messi.worldCupTitles.value), "World Cup"],
    [String(stats.messi.ucl.value), "Champions Leagues"],
    [String(stats.messi.goldenShoes.value), "Golden Shoes"],
    [String(stats.messi.seniorTrophies.value), "Senior trophies"],
    [stats.messi.careerGoals.value.toLocaleString("en-US"), "Career goals"],
  ];

  cells.forEach((cell, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = 72 + col * 320;
    const y = 540 + row * 210;
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(x, y, 290, 180);
    ctx.fillStyle = "#f5c451";
    ctx.font = "400 86px Anton, sans-serif";
    ctx.fillText(cell[0], x + 24, y + 96);
    ctx.fillStyle = "#d5deea";
    ctx.font = "600 26px Outfit, sans-serif";
    ctx.fillText(cell[1], x + 24, y + 146);
  });

  ctx.fillStyle = "#f4f7fb";
  ctx.font = "500 32px Outfit, sans-serif";
  const lines = wrap(ctx, closingLine, 920);
  lines.forEach((line, i) => ctx.fillText(line, 72, 1010 + i * 44));

  const score = tally(duels);
  ctx.fillStyle = "#9fb0c6";
  ctx.font = "500 24px Outfit, sans-serif";
  ctx.fillText(
    `Verdict ${score.messi}–${score.ronaldo}  ·  December 2026  ·  Yogit Bharane`,
    72,
    1260,
  );
  ctx.fillText("Figures from Wikipedia, FIFA, MLS, and ESPN.", 72, 1296);
}

export async function downloadGoatCard(): Promise<void> {
  await document.fonts.load("132px Anton");
  await document.fonts.load("32px Outfit");
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");
  draw(ctx);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Could not encode the PNG");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "messi-goat-card.png";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
