import type { StaticImageData } from "next/image";

// What opening an entry is called when it does not say otherwise (viewLabel) —
// on a project's button, and on the card at the pointer over any thumbnail.
// One wording for both bands, so a frame never promises something its button
// calls by another name.
export const VIEW_LABEL = "View project";

export type ProjectProps = {
  title: string;
  // A shorter title for the vertical sidebar in the detail pane, for a title
  // too long to stand there whole. The card keeps `title`.
  railTitle?: string;
  // A box in the embed (px from the top, and height) to centre that sidebar
  // title on, instead of its usual place under the button.
  railTitleBox?: { top: number; height: number };
  // Experiments carry no date, so this is optional — everything else reads it
  // as "print it if it is there".
  year?: string;
  role: string;
  stack?: string;
  summary?: React.ReactNode;
  points?: React.ReactNode;
  // Selects the detail component in app/components/projects/registry.ts.
  slug: string;
  // Thumbnail for the index. Without one the block stays a flat placeholder.
  thumb?: StaticImageData;
  // A second thumbnail, shown beside the first. For a project where one frame
  // does not say enough on its own; both open the same detail.
  thumbAlt?: StaticImageData;
  // In place of `thumb`: a sprite of four pictures, top to bottom — the
  // resting one, its plain version, and two painted in by a brush on hover.
  // See brush-stack.tsx.
  thumbLayers?: StaticImageData;
  // Prints the title over the thumbnail. For the frames that are a texture or a
  // field of noise rather than a picture of a screen: there is nothing in them
  // to recognise, so they say what they are. Opt-in, because a screenshot of a
  // tool does not need a caption stamped on it.
  thumbLabel?: boolean;
  // The thumbnail is a transparent picture cut to its own outline (a map, an
  // object) rather than a rectangle. It loses the box's border and plate, gets
  // the same 2px border drawn around its edge instead, and its hatch shadow
  // takes the same shape — see .entry-thumb.cutout in globals.scss.
  thumbCutout?: boolean;
  // A thumbnail that is built rather than photographed, for the entry where
  // neither a still nor a live frame is the right answer — see RadioThumb,
  // which assembles the prototype's own television out of two files instead of
  // booting the page that draws one. Wins over `thumb` and over the iframe.
  thumbNode?: React.ReactNode;
  // Embeds fill the detail pane edge to edge; everything else gets padding.
  embed?: boolean;
  href?: string;
  // Replaces the wording on the entry's button and on the card its thumbnail
  // shows at the pointer: VIEW_LABEL on a project, "View" on an experiment.
  viewLabel?: string;
  // Which band this belongs to. Everything is one list with one detail pane
  // behind it — the groups differ in how an entry is laid out, not in what
  // happens when it is opened. No group means the projects band.
  group?: "experiments" | "data" | "tools" | "various";
  // Put on the entry's root, next to .scroll-entry. "large" and "small" are the
  // off-size thumbnails in band-projects.scss; anything else you add there is
  // reachable the same way.
  className?: string;
};

// What a cutout thumbnail's button needs on top of .entry-thumb: the variant
// class, and its own picture handed to CSS as the shadow's mask. Shared by both
// bands so a cutout behaves the same wherever it lands.
export function cutoutProps(props: ProjectProps) {
  if (!props.thumbCutout || !props.thumb) return { className: "", style: undefined };
  return { className: " cutout", style: { "--thumb-mask": `url(${props.thumb.src})` } as React.CSSProperties };
}

// Declaration only. ShowcaseLinear reads these props off its children to build
// the projects band and the detail pane, so this renders nothing itself.
export function LinearProject(_props: ProjectProps) {
  return null;
}
