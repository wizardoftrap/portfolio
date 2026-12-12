// src/components/Scene.jsx
// A quiet pause between chapters: one Studio Ghibli still, a line of handwriting.
// Resolve against the page, not the stylesheet that reads the custom property.
const src = (name) => new URL(`${import.meta.env.BASE_URL}assets/ghibli/${name}.webp`, document.baseURI).href;

const Scene = ({ day, night, film, caption }) => (
  <figure
    className="scene"
    aria-label={`Still from ${film}`}
    style={{
      '--day': `url(${src(day)})`,
      '--night': `url(${src(night || day)})`,
    }}
  >
    <div className="scene-frame" data-has-night={night ? 'true' : 'false'}>
      <div className="scene-img" />
    </div>
    <figcaption className="scene-caption">
      <span className="scene-line">{caption}</span>
      <span className="scene-film">{film} · © Studio Ghibli</span>
    </figcaption>
  </figure>
);

export default Scene;
