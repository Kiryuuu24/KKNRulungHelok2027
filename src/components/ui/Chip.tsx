export default function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return <button className="chip" aria-pressed={active} onClick={onClick}>{children}</button>;
}
