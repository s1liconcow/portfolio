/* Small diagrams of the code graph, append log and access control. */
function CodeGraph() {
  const nodes = [
    [9, 35],
    [29, 10],
    [59, 9],
    [80, 33],
    [67, 63],
    [35, 69],
    [19, 56],
  ];
  return (
    <>
      <path d="M9 35 29 10 59 9 80 33 67 63 35 69 19 56ZM9 35 59 9 67 63 29 10 19 56 80 33 35 69Z" />
      <path
        d="M9 35 67 63M29 10 80 33M35 69 59 9M19 56 67 63"
        strokeDasharray="2 3"
      />
      {nodes.map(([x, y], i) => (
        <g key={x}>
          <path d={`M${x} ${y} 44 37`} />
          <circle
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 4.5 : 3}
            fill={i % 3 === 0 ? "var(--paper-light)" : "currentColor"}
          />
        </g>
      ))}
      <path d="m44 25 11 6v12l-11 6-11-6V31z" fill="var(--paper-light)" />
      <path
        d="m44 28 8 4.5v9L44 46l-8-4.5v-9z"
        className="fill-accent stroke-none"
      />
    </>
  );
}

function Storage() {
  return (
    <>
      {[52, 35, 18].map((y) => (
        <g key={y} transform={`translate(42 ${y})`}>
          <path fill="var(--paper-light)" d="M-31 0v10a31 10 0 0 0 62 0V0" />
          <ellipse rx="31" ry="10" fill="var(--paper-light)" />
          {[14, 17, 20, 23, 25.5, 28].map((x) => (
            <path key={x} d={`M${x} ${10 * Math.sqrt(1 - (x / 31) ** 2)}v10`} />
          ))}
          <circle cx="-21" cy="13" r="1" fill="currentColor" />
          <circle cx="-16" cy="14" r="1" fill="currentColor" />
        </g>
      ))}
      <ellipse
        cx="42"
        cy="18"
        rx="25"
        ry="6.5"
        className="fill-accent stroke-none"
      />
    </>
  );
}

function AccessControl() {
  return (
    <>
      <path d="M45 5C34 12 24 15 15 16v18c0 18 13 31 30 39 17-8 30-21 30-39V16C66 15 56 12 45 5Z" />
      <path d="M45 11c-8 5-17 8-25 9v14c0 15 10 26 25 34 15-8 25-19 25-34V20c-8-1-17-4-25-9Z" />
      <path d="M34 34v-5a11 11 0 0 1 22 0v5M38 34v-5a7 7 0 0 1 14 0v5" />
      <rect
        x="29"
        y="34"
        width="32"
        height="21"
        rx="3"
        className="fill-accent"
      />
      <path
        d="M43.5 45a3.5 3.5 0 1 1 3 0l1 5h-5z"
        fill="var(--paper-light)"
        stroke="none"
      />
      <path d="M53 51h5V39" className="stroke-paper-light" opacity=".7" />
    </>
  );
}

const diagrams = {
  Memento: CodeGraph,
  "S3 Append Proxy": Storage,
  JustAuth: AccessControl,
};

export function ProjectDiagram({ name }: { name: keyof typeof diagrams }) {
  const Diagram = diagrams[name];
  return (
    <svg
      aria-hidden="true"
      className="h-16 w-auto lg:h-[76px]"
      viewBox="0 0 90 78"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <Diagram />
    </svg>
  );
}
