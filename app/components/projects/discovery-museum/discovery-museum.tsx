import "./discovery-museum.scss";

// Detail body for the Interactive discovery museum — the live site, embedded
// full-bleed. Loaded on demand by ShowcaseLinear, so the iframe is only created
// once the project is opened.
export default function ProjectDiscoveryMuseum() {
  return (
    <div className="nsc-project-discovery-museum">
      <iframe src="https://discovery-museum.vercel.app/" title="Interactive discovery museum, live site" allow="fullscreen" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </div>
  );
}
