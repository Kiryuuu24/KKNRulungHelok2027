import { useEffect, useRef } from 'react';
import { Member } from '../../lib/stage3d';
import Silhouette from '../ui/Silhouette';
export default function RosterStrip({ members, index, go }: { members: Member[]; index: number; go: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null), first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    (ref.current?.children[index] as HTMLElement)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [index]);
  return (<div className="ros" ref={ref} role="listbox" aria-label="Daftar anggota">
    {members.map((m, i) => <button key={m.id} role="option" aria-selected={i === index} aria-current={i === index} aria-label={`${m.nama}, ${m.peran}`} style={{ '--tc': m.warna } as React.CSSProperties} onClick={() => go(i)}>
      {m.foto ? <img src={m.foto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} /> : <Silhouette color={m.warna} />}</button>)}
  </div>);
}
