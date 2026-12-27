const lines = [
  "                    POWER",
  "                      │",
  "               +------+-------+",
  "               |   MANDATE   |",
  "               +------+-------+",
  "                      │",
  "        +-------------+-------------+",
  "        │             │             │",
  "      C-001         C-002         C-003",
  "   [REVIEW]        [OPEN]       [CONTESTED]",
  "        │             │             │",
  "        +-------------+-------------+",
  "                      │",
  "                 +----+-----+",
  "                 | VERDICT  |",
  "                 |UNALLOCATED|",
  "                 +----------+",
];

export function ResearchSchematic() {
  return (
    <figure
      className="research-schematic"
      aria-label="Investigation 001 research schematic"
    >
      <div className="schematic-topline">
        <span>LIVE RESEARCH MAP</span>
        <span>001 / AB</span>
      </div>
      <pre aria-hidden="true">
        {lines.map((line, index) => (
          <span
            className="schematic-line"
            style={{ "--line-index": index } as React.CSSProperties}
            key={`${index}-${line}`}
          >
            {line}
            {"\n"}
          </span>
        ))}
      </pre>
      <figcaption>
        <span>Evidence before allocation.</span>
        <span>Scroll to inspect ↓</span>
      </figcaption>
    </figure>
  );
}
