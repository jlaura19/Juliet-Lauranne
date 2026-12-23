/*
 * A line-drawn Nairobi skyline. The tall tower with the flared top is a nod
 * to the KICC; the rest is an impression of the CBD.
 */
const BASE = 200;

// [width, height] from left to right; "kicc" marks the landmark tower.
const blocks = [
  [46, 38], [30, 62], [52, 48], [26, 92], [40, 70], [58, 54], [34, 110],
  [44, 82], [28, 60], [50, 124], [36, 88], ["kicc"], [42, 96], [30, 132],
  [56, 74], [38, 104], [26, 66], [48, 140], [34, 90], [52, 58], [40, 112],
  [30, 78], [54, 50], [36, 96], [46, 64], [28, 84], [60, 44], [40, 70],
];

function buildSkyline() {
  let x = 0;
  let d = `M0 ${BASE}`;
  const windows = [];
  blocks.forEach((block, index) => {
    if (block[0] === "kicc") {
      const top = BASE - 150;
      d += ` L${x} ${BASE - 40} L${x + 10} ${BASE - 40} L${x + 10} ${top + 22}`;
      d += ` L${x + 4} ${top + 10} L${x + 4} ${top} L${x + 36} ${top}`;
      d += ` L${x + 36} ${top + 10} L${x + 30} ${top + 22} L${x + 30} ${BASE - 40}`;
      d += ` L${x + 40} ${BASE - 40} L${x + 40} ${BASE}`;
      d += ` M${x + 20} ${top} L${x + 20} ${top - 26} M${x + 40} ${BASE}`;
      windows.push({ x: x + 18, y: top + 30, kicc: true });
      x += 40;
      return;
    }
    const [width, height] = block;
    d += ` L${x} ${BASE - height} L${x + width} ${BASE - height} L${x + width} ${BASE}`;
    if (index % 2 === 0) {
      windows.push({ x: x + width / 2 - 2, y: BASE - height + 14 + (index % 3) * 10 });
    }
    x += width;
  });
  return { d, width: x, windows };
}

const skyline = buildSkyline();

export default function Skyline() {
  return (
    <svg
      aria-hidden="true"
      className="skyline"
      preserveAspectRatio="xMidYMax slice"
      viewBox={`0 0 ${skyline.width} ${BASE + 2}`}
    >
      <path className="skyline-path" d={skyline.d} pathLength="1" />
      {skyline.windows.map((light, index) => (
        <rect
          className={`skyline-light ${light.kicc ? "skyline-light-kicc" : ""}`}
          height="4"
          key={`${light.x}-${light.y}`}
          style={{ animationDelay: `${2 + (index % 7) * 0.7}s` }}
          width="4"
          x={light.x}
          y={light.y}
        />
      ))}
    </svg>
  );
}
