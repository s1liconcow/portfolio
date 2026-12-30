/* Small diagrams of the code graph, append log and patch review. */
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
      <circle cx="44" cy="37" r="10" fill="var(--paper-light)" />
      <circle cx="44" cy="37" r="7" className="fill-vermilion stroke-none" />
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
        className="fill-vermilion stroke-none"
      />
    </>
  );
}

function PatchReview() {
  return (
    <>
      <path d="M12 14v56h43M17 10v55h43M22 6h34l10 10v44H22ZM56 6v11h10M31 17h13M31 24h22M31 31h24M31 38h12M31 45h15M31 52h9" />
      <circle cx="60" cy="47" r="17" fill="var(--paper-light)" />
      <path d="m71 60 11 11 3-3-11-11" fill="currentColor" />
      <path d="m51 47 6 6 12-13" strokeWidth="4" className="stroke-vermilion" />
    </>
  );
}

const diagrams = {
  memento: CodeGraph,
  "s3-append-proxy": Storage,
  intentcheck: PatchReview,
};

export function ProjectDiagram({ repo }: { repo: keyof typeof diagrams }) {
  const Diagram = diagrams[repo];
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
