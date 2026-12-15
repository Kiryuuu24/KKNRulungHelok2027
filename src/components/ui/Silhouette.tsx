export default function Silhouette({ color }: { color: string }) {
  return (<svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMax meet" aria-hidden style={{ color }}>
    <circle cx="150" cy="120" r="62" fill="currentColor" opacity=".6" />
    <path d="M20 420C20 290 70 228 150 228S280 290 280 420Z" fill="currentColor" opacity=".6" /></svg>);
}
