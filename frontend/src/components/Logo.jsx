export default function Logo({ onDark = false, className = "" }) {
  return (
    <span
      data-testid="trupoint-logo"
      className={`font-sora font-semibold lowercase leading-none tracking-[-0.03em] text-[1.4rem] select-none ${className}`}
      style={{ color: onDark ? "#F2EDE7" : "#0D1A18" }}
    >
      trupoint
      <span style={{ color: onDark ? "#DCD5CB" : "#183D35" }}>.</span>
    </span>
  );
}
