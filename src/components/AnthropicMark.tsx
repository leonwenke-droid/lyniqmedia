export default function AnthropicMark({
  height = 12,
}: {
  height?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      height={height}
      viewBox="0 0 88 14"
      fill="currentColor"
      style={{ display: "block", flexShrink: 0 }}
    >
      <text
        x="0"
        y="11"
        fontFamily="system-ui, sans-serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.6"
      >
        ANTHROP\C
      </text>
    </svg>
  );
}
