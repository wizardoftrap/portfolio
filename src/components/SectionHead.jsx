// src/components/SectionHead.jsx
const JP = { Experience: '歩み', Skills: '道具', Work: '作品', Education: '学び', Certifications: '証' };

const SectionHead = ({ index, title, meta }) => (
  <div className="section-head">
    <span className="section-index">
      <em>{index}</em> /
    </span>
    <h2 className="section-title">{title}</h2>
    {JP[title] && <span className="section-jp" lang="ja" aria-hidden="true">{JP[title]}</span>}
    <span className="section-rule" aria-hidden="true" />
    {meta && <span className="section-index">{meta}</span>}
  </div>
);

export default SectionHead;
