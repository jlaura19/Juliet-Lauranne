import { useInView } from "../../hooks/useInView.js";

/* Fades and slides its children in once they scroll into view. */
export default function Reveal({
  as: Tag = "div",
  delay = 0,
  variant = "up",
  className = "",
  style,
  children,
  ...rest
}) {
  const [ref, inView] = useInView();
  return (
    <Tag
      className={`reveal reveal-${variant} ${inView ? "is-visible" : ""} ${className}`}
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
