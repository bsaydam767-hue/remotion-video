// 15 sn'lik gerilim sesi üretir: alçak drone, kalp atışı, telefon titreşimi, final vuruşu.
import { writeFileSync } from "node:fs";
const SR = 44100, DUR = 15, N = SR * DUR;
const L = new Float32Array(N);
const env = (t, a, b) => (t < a ? 0 : t > b ? 1 : (t - a) / (b - a));
let seed = 1; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  // drone: 0-13 sn yükselir, finalde kesilir
  const dAmp = (0.08 + 0.22 * env(t, 0, 13)) * (t < 13 ? 1 : Math.max(0, 1 - (t - 13) * 4)) * env(t, 0, 1.2);
  const trem = 0.8 + 0.2 * Math.sin(2 * Math.PI * (0.5 + t * 0.3) * t);
  L[i] += dAmp * trem * (Math.sin(2 * Math.PI * 55 * t) + 0.6 * Math.sin(2 * Math.PI * 82.4 * t) + 0.25 * Math.sin(2 * Math.PI * 110.5 * t)) * 0.5;
}
const add = (start, fn, len) => { for (let i = 0; i < len * SR; i++) { const k = Math.floor(start * SR) + i; if (k < N) L[k] += fn(i / SR); } };
// kalp atışı 6.5-13 sn, hızlanarak
let t = 6.5, bpm = 70;
while (t < 13) {
  for (const off of [0, 0.22]) add(t + off, (x) => (off ? 0.35 : 0.5) * Math.sin(2 * Math.PI * (60 - x * 40) * x) * Math.exp(-x * 18), 0.3);
  t += 60 / bpm; bpm += 9;
}
// telefon titreşimi (iki mesaj)
for (const s of [8.0, 10.6]) for (const p of [0, 0.45]) add(s + p, (x) => 0.18 * Math.sign(Math.sin(2 * Math.PI * 160 * x)) * Math.min(1, x * 40, (0.32 - x) * 40), 0.32);
// glitch tıkırtıları (isim değişimi ~6.6 sn)
for (const s of [6.6, 6.75, 6.83, 7.0]) add(s, (x) => 0.25 * rnd() * Math.exp(-x * 60), 0.08);
// final vuruşu 13 sn
add(13.0, (x) => 0.9 * Math.sin(2 * Math.PI * (45 - x * 15) * x) * Math.exp(-x * 2.2) + 0.3 * rnd() * Math.exp(-x * 14), 2.0);
// normalize + WAV yaz
let peak = 0; for (const v of L) peak = Math.max(peak, Math.abs(v));
const buf = Buffer.alloc(44 + N * 2);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 2, 4); buf.write("WAVEfmt ", 8);
buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
buf.write("data", 36); buf.writeUInt32LE(N * 2, 40);
for (let i = 0; i < N; i++) buf.writeInt16LE(Math.round((L[i] / peak) * 0.85 * 32767), 44 + i * 2);
writeFileSync(new URL("../public/gerilim.wav", import.meta.url), buf);
console.log("public/gerilim.wav yazıldı");
