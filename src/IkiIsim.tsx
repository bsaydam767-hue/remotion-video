import React from "react";
import {
  AbsoluteFill, Audio, Easing, Sequence, interpolate, random, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from "remotion";

const FONT = "'DejaVu Sans', 'Helvetica Neue', Arial, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Sahne kenarlarında yumuşak giriş/çıkış
const Fade: React.FC<{ dur: number; children: React.ReactNode; inF?: number; outF?: number }> = ({ dur, children, inF = 10, outF = 10 }) => {
  const f = useCurrentFrame();
  const o = Math.min(interpolate(f, [0, inF], [0, 1], clamp), interpolate(f, [dur - outF, dur], [1, 0], clamp));
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const Reveal: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 200 } });
  return <div style={{ opacity: s, transform: `translateY(${(1 - s) * 40}px)`, ...style }}>{children}</div>;
};

/* ---------- SAHNE 1: Gizli kimlik (0-5 sn) ---------- */
const Skyline: React.FC = () => {
  const f = useCurrentFrame();
  const towers = [
    { x: 40, w: 170, h: 900 }, { x: 230, w: 130, h: 1150 }, { x: 380, w: 320, h: 1220 },
    { x: 720, w: 150, h: 1050 }, { x: 890, w: 160, h: 800 },
  ];
  return (
    <AbsoluteFill>
      {towers.map((t, ti) => {
        const cols = Math.floor(t.w / 34), rows = Math.floor(t.h / 46);
        return (
          <div key={ti} style={{ position: "absolute", left: t.x, bottom: 0, width: t.w, height: t.h,
            background: ti === 2 ? "linear-gradient(#141b2e,#0a0e1a)" : "#0b1020", borderTop: "2px solid #1c2640" }}>
            {Array.from({ length: rows * cols }).map((_, k) => {
              const on = random(`w${ti}-${k}`) > 0.55 && random(`w${ti}-${k}-${Math.floor(f / 40)}`) > 0.08;
              return <div key={k} style={{ position: "absolute", left: 10 + (k % cols) * 34, top: 70 + Math.floor(k / cols) * 46,
                width: 16, height: 22, background: on ? "rgba(255,206,120,0.75)" : "rgba(255,255,255,0.04)" }} />;
            })}
          </div>
        );
      })}
      {/* bina tabelası */}
      <div style={{ position: "absolute", left: 380, width: 320, bottom: 1220 - 44, textAlign: "center",
        color: "#ffe2a8", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: 6,
        textShadow: "0 0 18px rgba(255,190,90,0.9)" }}>DEMİR HOLDİNG</div>
    </AbsoluteFill>
  );
};

const PhoneCall: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 20, fps, config: { damping: 18 } });
  const pulse = 0.6 + 0.4 * Math.sin(f / 5);
  return (
    <div style={{ position: "absolute", top: 210, left: 90, right: 90, transform: `translateY(${(1 - s) * -300}px)`, opacity: s,
      background: "rgba(20,24,36,0.85)", backdropFilter: "blur(10px)", borderRadius: 40, padding: "34px 40px",
      border: "1px solid rgba(255,255,255,0.12)", fontFamily: FONT, color: "white" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 22, height: 22, borderRadius: 11, background: "#34c759", opacity: pulse }} />
        <div style={{ fontSize: 30, color: "#9aa3b5" }}>Arama sürüyor · 00:{String(Math.min(59, Math.floor(f / 30) + 12)).padStart(2, "0")}</div>
      </div>
      <div style={{ fontSize: 40, marginTop: 18, lineHeight: 1.35 }}>
        “Kaan Bey, yarınki yönetim kurulu toplantısını unutmayın.”
      </div>
    </div>
  );
};

const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  const scale = interpolate(f, [0, 150], [1, 1.18], { easing: Easing.inOut(Easing.ease) });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 20%, #1b2340 0%, #05070d 70%)" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: "50% 40%" }}><Skyline /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(transparent 45%, rgba(0,0,0,0.95) 80%)" }} />
      <PhoneCall />
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 260, fontFamily: FONT, color: "white" }}>
        <Reveal at={70} style={{ fontSize: 46, color: "#b9c0d0", letterSpacing: 2 }}>Herkes onu</Reveal>
        <Reveal at={80} style={{ fontSize: 120, fontWeight: 800, letterSpacing: 4 }}>KAAN BEY</Reveal>
        <Reveal at={90} style={{ fontSize: 46, color: "#b9c0d0", letterSpacing: 2 }}>olarak tanır.</Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- SAHNE 2: İki isim (5-8 sn) ---------- */
const Scene2: React.FC = () => {
  const f = useCurrentFrame(); // 0..90, glitch ~48 (6.6 sn)
  const glitching = f >= 48 && f < 62;
  const name = f < 48 ? "EMRE" : glitching ? (random(`g${f}`) > 0.5 ? "EMRE" : "KAAN") : "KAAN";
  const jx = glitching ? (random(`x${f}`) - 0.5) * 60 : 0;
  const red = f >= 62;
  return (
    <AbsoluteFill style={{ background: red ? "#12060a" : "#0b0b10", justifyContent: "center", alignItems: "center", fontFamily: FONT, color: "white" }}>
      <Reveal at={4} style={{ fontSize: 48, color: "#c9c3bb", marginBottom: 40 }}>Aslı için o sadece</Reveal>
      <div style={{ position: "relative", fontSize: 260, fontWeight: 900, letterSpacing: 10, transform: `translateX(${jx}px)` }}>
        {glitching && <>
          <span style={{ position: "absolute", left: -12, color: "rgba(255,0,60,0.8)", mixBlendMode: "screen" }}>{name}</span>
          <span style={{ position: "absolute", left: 12, color: "rgba(0,220,255,0.8)", mixBlendMode: "screen" }}>{name}</span>
        </>}
        <span style={{ position: "relative", color: red ? "#ff2d4b" : "white", textShadow: red ? "0 0 40px rgba(255,45,75,0.6)" : "none" }}>{name}</span>
      </div>
      {glitching && Array.from({ length: 6 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: random(`l${f}-${i}`) * 1920, height: 6 + random(`h${f}-${i}`) * 30,
          background: "rgba(255,255,255,0.12)" }} />
      ))}
      <Reveal at={66} style={{ fontSize: 48, color: "#ff9aa9", marginTop: 40 }}>Ama gerçek adı başka.</Reveal>
    </AbsoluteFill>
  );
};

/* ---------- SAHNE 3: Mesajlar (8-13 sn) ---------- */
const Bubble: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 14 } });
  if (f < at) return null;
  return <div style={{ transform: `scale(${0.6 + 0.4 * s})`, transformOrigin: "left bottom", opacity: s, alignSelf: "flex-start",
    maxWidth: "88%", background: "#2a2c33", borderRadius: 34, borderBottomLeftRadius: 8, padding: 18, marginTop: 24 }}>{children}</div>;
};

const EventPhoto: React.FC = () => (
  <div style={{ width: 600, height: 520, borderRadius: 24, overflow: "hidden", position: "relative",
    background: "radial-gradient(circle at 50% 30%, #6b4a2a 0%, #24160d 70%)" }}>
    {Array.from({ length: 14 }).map((_, i) => (
      <div key={i} style={{ position: "absolute", left: random(`b${i}`) * 600, top: random(`c${i}`) * 260, width: 30, height: 30,
        borderRadius: 15, background: "rgba(255,210,140,0.35)", filter: "blur(6px)" }} />
    ))}
    {/* iki siluet */}
    {[{ x: 170, c: "#121212", hair: "#3b2a1e" }, { x: 330, c: "#0d0d0d", hair: "#6a3a22" }].map((p, i) => (
      <div key={i} style={{ position: "absolute", left: p.x, bottom: 0 }}>
        <div style={{ width: 96, height: 110, borderRadius: "48px 48px 44px 44px", background: p.hair, margin: "0 auto",
          boxShadow: "inset 0 -30px 0 #c99a78" }} />
        <div style={{ width: 150, height: 250, borderRadius: "70px 70px 0 0", background: p.c, marginTop: 6 }} />
      </div>
    ))}
    <div style={{ position: "absolute", left: 120, bottom: 70, background: "rgba(0,0,0,0.75)", color: "white",
      fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: 3, padding: "8px 16px", borderRadius: 8 }}>KAAN DEMİR</div>
  </div>
);

const Scene3: React.FC = () => {
  const f = useCurrentFrame(); // 0..150 ; titreşim 0 ve 78
  const vib = (s: number) => (f >= s && f < s + 24 ? Math.sin(f * 3.1) * 10 * (1 - (f - s) / 24) : 0);
  const shake = vib(0) + vib(78);
  const scale = interpolate(f, [0, 150], [0.92, 1.08], { easing: Easing.inOut(Easing.ease) });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #3a2312 0%, #0d0805 75%)", justifyContent: "center", alignItems: "center" }}>
      <div style={{ width: 760, height: 1500, borderRadius: 90, background: "#0e0f12", border: "10px solid #23252b",
        transform: `scale(${scale}) translateX(${shake}px) rotate(${shake * 0.15}deg)`, padding: "110px 50px 50px",
        display: "flex", flexDirection: "column", fontFamily: FONT, color: "white", boxShadow: "0 40px 120px rgba(0,0,0,0.7)" }}>
        <div style={{ textAlign: "center", color: "#8e93a0", fontSize: 30, borderBottom: "1px solid #24262c", paddingBottom: 24 }}>Bilinmeyen Numara</div>
        <Bubble at={2}><EventPhoto /></Bubble>
        <Bubble at={80}><div style={{ fontSize: 40, lineHeight: 1.35, padding: "6px 10px" }}>
          Bu adamın sadece adını değil, evli olduğunu da öğrenmelisin.</div></Bubble>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- SAHNE 4: Final (13-15 sn) ---------- */
const Scene4: React.FC = () => {
  const f = useCurrentFrame(); // 0..60
  const flash = interpolate(f, [0, 6], [0.9, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "black", justifyContent: "center", alignItems: "center", fontFamily: FONT }}>
      <div style={{ color: "#d8d3cc", fontSize: 58, fontStyle: "italic", opacity: interpolate(f, [4, 16, 30, 38], [0, 1, 1, 0], clamp) }}>
        “Asıl adın Kaan mı?”</div>
      <div style={{ position: "absolute", color: "#ff2d4b", fontSize: 150, fontWeight: 900, letterSpacing: 18,
        opacity: interpolate(f, [36, 44], [0, 1], clamp), textShadow: "0 0 50px rgba(255,45,75,0.5)" }}>İKİ İSİM</div>
      <AbsoluteFill style={{ background: "white", opacity: flash }} />
    </AbsoluteFill>
  );
};

/* ---------- Ana kurgu ---------- */
const Vignette = () => <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.75))", pointerEvents: "none" }} />;

export const IkiIsim: React.FC = () => (
  <AbsoluteFill style={{ background: "black" }}>
    <Audio src={staticFile("gerilim.wav")} />
    <Sequence durationInFrames={150}><Fade dur={150} inF={20}><Scene1 /></Fade></Sequence>
    <Sequence from={150} durationInFrames={90}><Fade dur={90}><Scene2 /></Fade></Sequence>
    <Sequence from={240} durationInFrames={150}><Fade dur={150} outF={4}><Scene3 /></Fade></Sequence>
    <Sequence from={390} durationInFrames={60}><Scene4 /></Sequence>
    <Vignette />
  </AbsoluteFill>
);
