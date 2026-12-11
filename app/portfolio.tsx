import { Children, isValidElement } from "react";
import { ShowcaseLinear, LinearProject, type ProjectProps } from "@/app/components/showcase-linear/showcase-linear";
import advisorThumb from "@/app/assets/projects/advisor.jpg";
import clasaZeroThumb from "@/app/assets/projects/clasa-zero-2.jpg";
import mapThumb from "@/app/assets/projects/map.jpg";
import casedeschiseThumb from "@/app/assets/projects/case-deschise.jpg";
import photographyThumb from "@/app/assets/projects/photo.jpg";
import photographyThumbAlt from "@/app/assets/projects/photo-2.jpg";
import fourInOneThumb from "@/app/assets/projects/4in1-3.jpg";
import optimizeThumb from "@/app/assets/projects/optimize.jpg";
import firstWebsiteThumb from "@/app/assets/projects/first-website.jpg";
import textureStudioThumb from "@/app/assets/projects/texture-studio.jpg";
import lightStudyThumb from "@/app/assets/projects/flashlight-webcam-2.jpg";
import romanianBordersThumb from "@/app/assets/projects/romanian-borders.webp";
import stopMotionEditorThumb from "@/app/assets/projects/stop-motion-editor.webp";
// The museum's four thumbnail pictures in one sprite — see brush-stack.tsx.
import museumLayers from "@/app/assets/projects/discovery-museum-layers.webp";
import { Highlight } from "@/app/components/highlight/highlight";
import { RadioThumb } from "@/app/components/radio-thumb/radio-thumb";
import { RandomizeThumb } from "@/app/components/randomize-thumb/randomize-thumb";
import { StaticThumb } from "@/app/components/static-thumb/static-thumb";
import { FluidThumb } from "@/app/components/fluid-thumb/fluid-thumb";
import { LightStudyThumb } from "@/app/components/light-study-thumb/light-study-thumb";
import { MotionThumb } from "@/app/components/motion-thumb/motion-thumb";
import { DataVizThumb } from "@/app/components/data-viz-thumb/data-viz-thumb";
// The two Romania maps are drawn, not photographed — see map-thumb.tsx.
import { RiversThumb, PowerGridThumb } from "@/app/components/map-thumb/map-thumb";
import { ParticlesThumb } from "@/app/components/particles-thumb/particles-thumb";

// `slug` selects the detail component in ShowcaseLinear's DETAILS registry.
// Each one lives in app/components/projects/<slug>/ with its own stylesheet and
// is fetched only when the project is opened.
//
// `className` lands on the entry in the index. "large" and "small" are the
// off-size thumbnails — set them per project by eye, drop the prop for the
// middle size. They are defined in band-projects.scss.
//
// Order is position: entries appear in the order they are written here. In the
// experiments band a `group` (tools = Design Tooling, various = Archive) shows
// as one row where its FIRST entry is written, so keep a group's entries
// together.
//
// Lives here rather than in page.tsx so "/" and every "/<slug>" route render
// the same list.
export const entries = (
  <>
    <LinearProject
      slug="advisor"
      className="xxl"
      thumb={advisorThumb}
      title="Accounting platform"
      year="2018 —"
      role=""
      stack="git, .NET, jQuery, kendo ui, figma, snowplow, cypress, signalR"
      summary={<></>}
      points={
        <>

          <li className="small-heading">Notable project features:</li>

          <li>accounting SaaS for nordic markets, 40k active users</li>
          <li><Highlight>complex UI with dense functionality</Highlight>, occasional keyboard focused UI</li>
          <li>styled components (KendoUI), in-house design system, custom behaviour</li>
          <li>configurable dashboards: resizable, draggable, lazy-loading</li>
          <li>multi-step flows with branching logic (reversible wizard)</li>
          <li>dynamic grids: reorderable columns, persistent filtering, endless scroll</li>
          <li>live updates over SignalR for long-running tasks</li>

          <li className="small-heading">My contributions:</li>

          <li><Highlight>long-standing contribution</Highlight> to product development and maintenance, knowledge sharing and documentation</li>
          <li>implemented an in-house ajax library and modernized the existing .NET MVC into a <Highlight>custom SPA</Highlight></li>
          <li><Highlight>led modernization effort</Highlight> on the UI to reduce complexity, remodel ux, adopt design system, centralize components, improve dx</li>
          <li>complemented AI development by setting up <Highlight>skills, .md instructions</Highlight> and documenting existing <Highlight>confirmed patterns</Highlight></li>
                  
          
        </>
      }
    />

    <LinearProject
      slug="casedeschise"
      thumb={casedeschiseThumb}
      embed
      title="casedeschise.ro"
      year="2025 — 2026"
      role="Event website: design, dev, cms, analytics"
      stack="react, next.js, sanity, webhooks, google maps, resend, umami, vscode, github actions, vercel"
      href="https://www.casedeschise.ro"
      viewLabel="View Live"
      summary={<>website for annual 'open house' event, in collaboration with <Highlight>local architects guild 'OAR'</Highlight></>}
      points={
        <>
          <li>web platform for annual <Highlight>architecture open-house event</Highlight>, connecting visitors with participating buildings through registration, QR-based access, attendance tracking, and event coordination.</li>
          <li><Highlight>end-to-end ownership</Highlight> : designed, developed, tested, deployed, and maintained the platform across 3 editions, in 2 cities</li>
          <li><Highlight>strong visual design and UX focus</Highlight>, client is local architects guild</li>
          <li>registration, participation tracking, location quotas, and QR-based attendance, stress tested the QR flow, <Highlight>polished cms experience</Highlight> (sanity).</li>
          {/* <li>twin events in cities Sibiu and Valcea</li> */}
          {/* <li>registration for each location : build-in form + email QR (Resend) + <Highlight>built-in QR validator</Highlight></li> */}
          {/* <li>reports via dashbord in Sanity</li> */}
          {/* <li><Highlight>organizers handle content</Highlight> in Sanity</li> */}
          <li>heavy media content: architectural photography</li>
          <li>focus on <Highlight>performance and optimization</Highlight> (uses sanity free plan) : <Highlight>aggressive caching</Highlight> cms queries - webhooks, revalidate, next cache</li>
          <li>strenuous usage for 1-2 month around the event date</li>
          <li>analytics tracked via Umami</li>
          <li>map views with google maps api</li>
          <li><Highlight>mobile-first</Highlight> design</li>
        </>
      }
    />

    {/* <LinearProject
      slug="photography"
      className="medium"
      thumb={photographyThumb}
      thumbAlt={photographyThumbAlt}
      embed
      title="Photography Portfolio"
      year="2026"
      role="concept, design, dev"
      stack="Next.js, React, TypeScript, Sanity, SCSS, Swiper"
      href="https://photography-prototype.vercel.app"
      summary={<>Portfolio concept for a photography studio — <Highlight>minimal, restrained</Highlight>, and fully editable by the studio.</>}
      points={
        <>
          <li>minimal, restrained design highlights photography</li>

          <li>high content flexibility, individaul gallery <Highlight>layouts are composed in Sanity Studio</Highlight> width weighted columns and relative widths keeps it responsive</li>
          
          <li>separate desktop and touch galleries — the desktop one zooms a card open with an in-card slideshow whose controls are portalled outside the transform so they stay crisp</li>
          <li>features <Highlight>availability calendar</Highlight> contact form, generate .pdf contracts from templates</li>
        </>
      }
    /> */}

    <LinearProject
      group="experiments"
      slug="discovery-museum"
      className="xl"
      thumbLayers={museumLayers}
      embed
      title="Interactive discovery museum"
      railTitle="Discovery museum"
      year="2026"
      role="concept, ux, design, dev"
      stack="js, canvas 2d, webgl, perspective projection, playwright, claude code"
      href="https://discovery-museum.vercel.app/"
      viewLabel="Visit Museum"
      summary={<>museum rooms that <Highlight>reveal their artwork as visitors paint</Highlight> the walls</>}
      points={
        <>
          <li><Highlight>interactive concept</Highlight> for presenting content, by gradually revealing museum spaces and pieces</li>
          <li>invites exploration and discovery but also creative control to create your own designs</li>
          <li>initially empty and uninviting, the museum comes to life by <Highlight>painting over the walls</Highlight></li>
          <li>features an in-house <Highlight>composing canvas</Highlight> where the magic happens to set up perspectives, textures, wall pieces and cutouts via an intuitive ui </li>
          <li><Highlight>toggle the canvas</Highlight> with <Highlight>ctrl + e</Highlight>, upload custom assets and create your own experiences</li>
          <li>changes persist in the browser's storage</li>
        </>
      }
    />

    <LinearProject
      group="experiments"
      embed
      slug="motion"
      thumbNode={<MotionThumb />}
      title="GSAP, motion, 3d"
      year=""
      stack="GSAP, three.js, webgl, glsl, claude code"
      role=""
      summary={<>collection of motion based concepts, tools, experiments, demos</>}
      href="https://experiments-five-bice.vercel.app/motion/"
      viewLabel="View Demos"
      railTitle="Demos"
      // Centred on the motion page's sidebar: --nav-top (240px) down, and its
      // min-height (300px), in effects-collection/motion/index.html. Change one,
      // change both.
      railTitleBox={{ top: 240, height: 300 }}
      points={
        <>
          <li><Highlight>purposeful motion</Highlight>: transitions, <Highlight>scroll-based animation</Highlight> and micro-interactions, with gsap and native css</li>
          <li>interactive 3d and webgl scenes with <Highlight>three.js</Highlight> and custom shaders</li>
          <li>editorial and <Highlight>storytelling prototypes</Highlight> and concepts</li>
          <li><Highlight>reusable motion patterns</Highlight>, built to be dropped into other projects</li>
          <li>demos expose relevant animation params: sensitivity, position, duration, easing, distances, <Highlight>can be refined live</Highlight> with designers for a more natural feel</li>
        </>
      }
    />

    {/* First in the data group, so it is the feature: the globe against the
        divider, with the maps after it stacked beside it. The row's copy is
        dataRow() in band-experiments.tsx. */}
    <LinearProject
      group="data"
      embed
      slug="carbon-divide"
      thumbNode={<DataVizThumb />}
      href="https://data-viz-phi.vercel.app/"
      title="The carbon divide"
      year="2026"
      role="click to view"
      summary={<>Interactive data visualization of country-level CO₂ emissions on an interactive 3d globe, built with angular, d3 and three.js</>}
    />

    {/* No href: the live pages open from the detail (see registry.ts). */}
    <LinearProject
      group="data"
      embed
      slug="romanian-rivers"
      thumbNode={<RiversThumb />}
      title="Romania's Rivers"
      year="2026"
      role="click to view"
      summary={<>Rivers, river basins, cities and roads across Romania</>}
    />

    <LinearProject
      group="data"
      embed
      slug="romanian-power-grid"
      thumbNode={<PowerGridThumb />}
      title="Romania's Power Grid"
      year="2026"
      role="click to view"
      summary={<>Power plants by source, the 400 and 220 kV lines and the flow between them</>}
    />

    {/* After the data row. The thumbnail is the effect drawn on a plain canvas
        (particles-thumb.tsx); three.js only loads with the real page, in the
        detail. */}
    <LinearProject
      group="experiments"
      embed
      slug="interactive-particles"
      className="plain-thumb particles-entry"
      thumbNode={<ParticlesThumb />}
      href="https://experiments-five-bice.vercel.app/interactive-particles/"
      title="Particle effect"
      viewLabel="Open playground"
      year="2026"
      role=""
      stack="three.js, webgl, glsl, canvas, claude code"
      summary="Playground to experiment and tune the effect"
      points={
        <>
          <li><Highlight>use any image or text</Highlight> as source</li>
          <li>generates a prompt for rebuilding the effect in any project</li>
        </>
      }
    />

    <LinearProject
      group="tools"
      embed
      slug="randomize-studio"
      thumbNode={<RandomizeThumb />}
      title="Randomize Studio"
      role="click to view"
      stack="Google Fonts"
      href="https://experiments-five-bice.vercel.app/randomize-studio/intro/"
      summary={<>Generate random combinations of typography, color, layout and effects.</>}
    />

    <LinearProject
      group="tools"
      embed
      slug="texture-studio"
      thumb={textureStudioThumb}
      thumbLabel
      title="Texture Studio"
      role="click to view"
      href="https://experiments-five-bice.vercel.app/background-experiments/"
      summary={<>Try out svg overlays and blending modes over images</>}
    />

    <LinearProject
      group="tools"
      embed
      slug="fluid-hover"
      thumbNode={<FluidThumb />}
      title="Fluid hover"
      role="click to view"
      stack=""
      href="https://experiments-five-bice.vercel.app/effect/"
      summary={<> Model a mouse driven visual effect using webGL </>}
    />

    <LinearProject
      group="tools"
      embed
      slug="static-background"
      thumbNode={<StaticThumb />}
      thumbLabel
      title="Static background"
      role="click to view"
      href="https://experiments-five-bice.vercel.app/static-background/"
      summary={<>Generate animated film-grain overlays</>}
    />

    <LinearProject
      group="experiments"
      embed
      slug="light-study"
      className="light-study"
      thumb={lightStudyThumb}
      thumbNode={<LightStudyThumb />}
      title="Light this scene with your phone"
      railTitle="Light this scene"
      year="2026"
      role=""
      stack="three.js, webgl, glsl, webcam, claude code"
      href="https://experiments-five-bice.vercel.app/3d-lighting-camera/"
      viewLabel="Try it"
      points={
        <>
          <li>1. Turn on the <Highlight>webcam</Highlight>.</li>
          <li>2. Use phone's <Highlight>flashlight</Highlight>.</li>
          <li>3. Point it at the webcam: it's now the <Highlight>light source for the scene</Highlight>.</li>
        </>
      }
    />

    <LinearProject
      slug="four-in-one"
      className="large"
      thumb={fourInOneThumb}
      title="White-label product"
      year="2015"
      role="concept, design, dev, 2017"
      stack="Design concept, .net, jquery, sammy.js , bootstrap, photoshop"
      summary={<>Design concept for a micro-payment product, standardising the product structure <Highlight>across devices and clients</Highlight>.</>}
      points={
        <>

          <li>the established micro-payment service used by multiple clients had accumulated fragmented designs, increasingly reflecting in the codebase. </li>
          
          <li>proposed design concept <Highlight>decouples client branding from the functional UI</Highlight></li>
          <li>now client branding is carried by background media with a fixed UI structure</li>
          <li>as a result the dev and support teams had <Highlight>shorter delivery cycles</Highlight> and lower operational overhead</li>

          <li>several clients were migrated to this concept, and was a starting point for all new ones. Clients include: <Highlight>O2 Germany, Tesco, 3Roi, FooCall UK</Highlight></li>
        
        </>
      }
    />

    <LinearProject
      slug="stop-motion"
      className="large"
      thumb={stopMotionEditorThumb}
      embed
      title="Stop-Motion Studio"
      year="2026"
      role="concept, ux, design, testing, dev"
      stack="next.js, react, zustand, dexie (indexeddb), canvas 2d, design system, vitest, playwright, claude code, web-worker"
      href="https://stop-motion.studiosibiu.com/"
      viewLabel="View Studio"
      summary={<>a stop-motion studio <Highlight>made for children</Highlight>, cut from cardboard like the sets they build</>}
      points={
        <>
          <li>stop-motion studio I use for <Highlight>kids workshops</Highlight>, with intuitive UI and a cardboard-craft visual language</li>
          <li><Highlight>concept:</Highlight> simple, entirely web-based, no download, no account, no server storage, no ads, works offline, full control to refine</li>
          <li>allows <Highlight>manual drawing</Highlight> over photos, onion skinning, <Highlight>undo-redo</Highlight>, adding text, sound effects and music, persistent settings, multiple projects</li>
          <li>works well with external webcam and  wireless presenter setup, focused on laptop use, proper touch device support is on the roadmap</li>
          <li>uses browser storage via <Highlight>dexie (indexeddb)</Highlight>, projects can be downloaded as .zip to continue projects on other devices, exports .mp4 and .gif </li>
          <li><Highlight>4-layer architecture</Highlight> : react ui, zustand store, a plain-typescript core (model, commands, renderer) and adapters for storage, camera and encoding; lint keeps the <Highlight>core framework-free</Highlight></li>
          <li>testing: <Highlight>vitest + playwright</Highlight>, design system <Highlight><a href="https://stop-motion.studiosibiu.com/design" target="_blank" rel="noreferrer">here</a></Highlight> </li>
          <li><Highlight>measured performance</Highlight>: 2000 pictures open in  ~1s and scroll at 60fps</li>
          
          
        </>
      }
    />

    <LinearProject
      slug="romanian-borders"
      className="wide"
      thumb={romanianBordersThumb}
      thumbCutout
      embed
      title="Interactive history of Romania"
      railTitle="Interactive history"
      year="2026"
      role="concept, design, dev"
      stack="storytelling, motion, angular, sanity, gsap, d3-geo, node scripts, claude code"
      href="https://interactive-learning-omega.vercel.app/"
      summary={<>An illustrated history of how the lands of today's Romania changed, from the Dacians to 2007, <Highlight>for primary school history lessons</Highlight></>}
      points={
        <>
          <li>volunteer initiative built in collaboration with primary school teachers</li>
          <li>web based, <Highlight>interactive support for history lessons</Highlight>, in line with official curriculum (3-4 grades)</li>
          <li>supports teaching history as narrative, adding visual structure via <Highlight>timeline and maps</Highlight> </li>
          <li>optimized for use on <Highlight>interactive whiteboards</Highlight></li>
          <li>interactive elements link history, stories and legends to real places pupils can still visit today</li>
          

          <li><Highlight>d3-geo</Highlight> projection over topojson map data</li>
        </>
      }
    />

    {/* First in the group, so it opens the Archive row's first line, left
        of Paint (see .various-entry in band-experiments.scss). */}
    <LinearProject
      group="various"
      embed
      slug="map"
      className="wide"
      thumb={mapThumb}
      title="Sibiu, city center"
      year="2022"
      role="click to view"
      stack="vue, nuxt, MapLibre, sanity, vercel, git, github copilot, claude code"
      href="https://vue-playground-mauve.vercel.app/map?curated&sort=year"
      summary={<>Map of the city centre that highlights notable architecture and tells its story</>}
    />

    <LinearProject
      group="various"
      embed
      slug="paint"
      className="wide"
      title="Paint"
      year="2016"
      role="click to view"
      href="https://experiments-five-bice.vercel.app/paint-concept/"
      summary={<>Win95  MS Paint rebuilt with claude and css</>}
    />

    <LinearProject
      group="various"
      embed
      slug="clasa-zero"
      thumb={clasaZeroThumb}
      title="Kids STEM puzzles"
      year="2021"
      role="click to view"
      stack="react, next.js, zustand, sanity, github copilot, vscode"
      href="https://clasa-zero.vercel.app/game"
      summary={<>Randomly generated puzzles for kids, the iframe demo highlights the correct answer</>}
    />


    {/* The two oldest things here, both still running off the same static
        files they shipped with — served from the playground repo, which is
        where the portfolio they were built for now lives. */}
    <LinearProject
      group="various"
      embed
      slug="radio"
      className="tv"
      thumbNode={<RadioThumb />}
      title="Instant dance party"
      year="2014"
      role="click to view"
      stack="jQuery, Bootstrap"
      href="https://instant-party-chi.vercel.app/index.html?curated"
      summary={<>Plays random music and visuals</>}
    />

    <LinearProject
      group="various"
      embed
      slug="optimize-studio"
      className="static-hover"
      thumb={optimizeThumb}
      title="Optimize Studio"
      year="2016"
      role="click to view"
      stack=".NET MVC, jQuery, Photoshop"
      href="https://ux-studio-sibiu.github.io/playground/projects/old-portfolio/index.html"
      summary={<>Small collage of ui interactions, effects and techniques</>}
    />

    {/* Last, so it takes the Archive row's third line on its own, under the
        television and Optimize Studio. */}
    <LinearProject
      group="various"
      embed
      slug="first-website"
      className="first-site"
      thumb={firstWebsiteThumb}
      title="My first website"
      year="2013"
      role="click to view"
      stack="jQuery, Sly, fancyBox"
      href="https://experiments-five-bice.vercel.app/arh-portfolio/"
      summary={<>Architecture portfolio, rows of projects to scroll and drag through</>}
    />

  </>
);

// The page itself, shared by "/" and "/<slug>". With a slug it opens straight
// into that project's detail — see initialSlug in showcase-linear.tsx.
export function Portfolio({ initialSlug }: { initialSlug?: string }) {
  return <ShowcaseLinear initialSlug={initialSlug}>{entries.props.children}</ShowcaseLinear>;
}

// Every entry's props, in page order — what app/[slug]/page.tsx builds its
// routes and link previews from, so a new entry above gets its URL for free.
export const entryProps = () => (Children.toArray(entries.props.children).filter(isValidElement) as React.ReactElement<ProjectProps>[]).map((child) => child.props);
