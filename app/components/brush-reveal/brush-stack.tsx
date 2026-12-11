import type { StaticImageData } from "next/image";
import { BrushReveal, strokeMs } from "./brush-reveal";
import "./brush-stack.scss";

// A thumbnail built from ONE sprite of four pictures, stacked top to bottom:
//
//   0  the resting picture
//   1  its plain version, which fades in under the first stroke so whatever
//      only the resting picture has (a title on the wall) gives way rather
//      than showing through the paint
//   2  painted in by the brush on hover
//   3  painted over that with the same stroke, half a second after it ends,
//      while 2 fades to a fifth
//
// One file and one request for all four: the two flat frames are the sprite as
// a background, the two painted ones are cut from it by BrushReveal.
const FRAMES = 4;

export function BrushStack({ sprite }: { sprite: StaticImageData }) {
  const at = (i: number): React.CSSProperties => ({ backgroundImage: `url(${sprite.src})`, backgroundPosition: `0 ${(i / (FRAMES - 1)) * 100}%` });
  return (
    <span className="nsc-brush-stack" style={{ aspectRatio: `${sprite.width} / ${sprite.height / FRAMES}`, "--under-fade": `${Math.round(strokeMs())}ms` } as React.CSSProperties}>
      <span className="frame" style={at(0)} />
      <span className="frame under" style={at(1)} />
      <BrushReveal src={sprite} frame={2} frames={FRAMES} />
      <BrushReveal src={sprite} frame={3} frames={FRAMES} follow={500} dim={0.2} />
    </span>
  );
}
