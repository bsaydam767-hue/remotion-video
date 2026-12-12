import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { IkiIsim } from "./IkiIsim";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition id="IkiIsim" component={IkiIsim} durationInFrames={450} fps={30} width={1080} height={1920} />
    </>
  );
};
