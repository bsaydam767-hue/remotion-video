import { AbsoluteFill, Composition, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

const SCENE = 75; // 2.5 sn @ 30fps
const TR = 15;

const scenes = [
  { title: "Remotion", sub: "Koddan video üret", bg: "#0f172a" },
  { title: "Tek prompt", sub: "Sahneler otomatik kurulur", bg: "#1e3a8a" },
  { title: "Sınırsız video", sub: "Birleştirme · Altyazı · Render", bg: "#7c2d12" },
];

const Scene: React.FC<{ title: string; sub: string; bg: string }> = ({ title, sub, bg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ backgroundColor: bg, justifyContent: "center", alignItems: "center", fontFamily: "sans-serif" }}>
      <div style={{ color: "white", fontSize: 130, fontWeight: 800, transform: `scale(${0.8 + 0.2 * s})`, opacity: s }}>{title}</div>
      {/* altyazı katmanı */}
      <div style={{
        position: "absolute", bottom: 260, padding: "18px 36px", borderRadius: 16,
        background: "rgba(0,0,0,0.6)", color: "white", fontSize: 54,
        opacity: interpolate(frame, [10, 25], [0, 1], { extrapolateRight: "clamp" }),
      }}>{sub}</div>
    </AbsoluteFill>
  );
};

const VideoOutComp: React.FC = () => (
  <TransitionSeries>
    {scenes.flatMap((sc, i) => [
      <TransitionSeries.Sequence key={`s${i}`} durationInFrames={SCENE}><Scene {...sc} /></TransitionSeries.Sequence>,
      ...(i < scenes.length - 1
        ? [<TransitionSeries.Transition key={`t${i}`} presentation={i % 2 ? slide() : fade()} timing={linearTiming({ durationInFrames: TR })} />]
        : []),
    ])}
  </TransitionSeries>
);

export const MyComposition = () => (
  <Composition
    id="VideoOut"
    component={VideoOutComp}
    durationInFrames={scenes.length * SCENE - (scenes.length - 1) * TR}
    fps={30}
    width={1080}
    height={1920}
  />
);
