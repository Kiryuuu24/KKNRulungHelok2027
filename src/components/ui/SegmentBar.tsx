export default function SegmentBar({ total, done }: { total: number; done: number }) {
  return <div className="seg" aria-hidden>{Array.from({ length: total }, (_, i) => <i key={i} className={i < done ? 'on' : ''} />)}</div>;
}
