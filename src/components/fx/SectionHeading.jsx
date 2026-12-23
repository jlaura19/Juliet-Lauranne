import DecryptText from "./DecryptText.jsx";
import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>
      <DecryptText as="h2" text={title} />
      {children && (
        <Reveal as="p" delay={150}>
          {children}
        </Reveal>
      )}
    </div>
  );
}
