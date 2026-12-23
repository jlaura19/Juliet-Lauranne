import { useEffect, useState } from "react";
import { useInView } from "../../hooks/useInView.js";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.js";

const GLYPHS = "!<>-_\\/[]{}=+*^?#$%&@01ABCDEFX";
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const scramble = (text) => text.replace(/\S/g, randomGlyph);

/**
 * Text that starts as random characters and "decrypts" into the real
 * text when it scrolls into view. The final text keeps its layout from the
 * start, so nothing jumps while the animation runs.
 */
export default function DecryptText({
  text,
  as: Tag = "span",
  className = "",
  layerClassName = "",
  duration = 1100,
  delay = 0,
}) {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.3, rootMargin: "0px" });
  const [output, setOutput] = useState(() => scramble(text));
  const [done, setDone] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setDone(true);
      return undefined;
    }
    if (!inView) return undefined;

    const revealAt = [...text].map(
      (_, index) => delay + (index / text.length) * duration * 0.75 + Math.random() * duration * 0.25,
    );
    let frame;
    let last = 0;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      if (now - last > 45) {
        last = now;
        setOutput(
          [...text]
            .map((char, index) =>
              char === " " || elapsed >= revealAt[index] ? char : randomGlyph(),
            )
            .join(""),
        );
      }
      if (elapsed < delay + duration) frame = requestAnimationFrame(tick);
      else setDone(true);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, text, delay, duration]);

  return (
    <Tag className={className} ref={ref}>
      {done ? (
        text
      ) : (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true" className="decrypt-wrap">
            <span className="invisible">{text}</span>
            <span className={`decrypt-layer ${layerClassName}`}>{output}</span>
          </span>
        </>
      )}
    </Tag>
  );
}
