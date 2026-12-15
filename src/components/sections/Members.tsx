import { useEffect, useRef, useState } from 'react';
import { Observer } from '../../lib/gsap-setup';
import { useCharacterSelect } from '../../hooks/useCharacterSelect';
import raw from '../../data/members.json';
import { Member } from '../../lib/stage3d';
import CharacterStage from '../members/CharacterStage';
import RosterStrip from '../members/RosterStrip';
import { InfoLeft, InfoRight } from '../members/InfoPanel';
export default function Members() {
  const [members, setMembers] = useState<Member[]>(raw as Member[]);
  const { index, dir, go, next, prev } = useCharacterSelect(members.length);
  const stage = useRef<HTMLDivElement>(null), m = members[index];
  useEffect(() => { // drag / swipe (GSAP Observer)
    const o = Observer.create({ target: stage.current!, type: 'touch,pointer', tolerance: 50, dragMinimum: 20, onLeft: next, onRight: prev });
    return () => o.kill();
  }, [next, prev]);
  useEffect(() => { // dari link penanggung jawab di Progress
    const h = (e: Event) => { const i = members.findIndex(x => x.id === (e as CustomEvent).detail); if (i >= 0) setTimeout(() => go(i), 500); };
    addEventListener('select-member', h); return () => removeEventListener('select-member', h);
  }, [members, go]);
  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key; if (k === 'ArrowLeft') prev(); else if (k === 'ArrowRight') next(); else if (k === 'Home') go(0, -1); else if (k === 'End') go(members.length - 1, 1); else return;
    e.preventDefault();
  };
  const arrow = (d: string) => <svg width="18" height="18" viewBox="0 0 18 18"><path d={d} stroke="currentColor" strokeWidth="2" fill="none" /></svg>;
  return (
    <section id="anggota">
      <div className="head"><div className="lbl"><b>//</b> ANGGOTA</div><h2 style={{ marginTop: 16 }}>Pilih karakter</h2></div>
      <div ref={stage} className="stage" tabIndex={0} role="group" aria-roledescription="carousel" aria-label="Anggota tim. Gunakan panah kiri dan kanan." onKeyDown={onKey} style={{ '--c': m.warna } as React.CSSProperties}>
        <div className="glow" />
        <CharacterStage member={m} index={index} dir={dir} />
        <button className="arr p" onClick={prev} aria-label="Anggota sebelumnya">{arrow('M12 2 5 9l7 7')}</button>
        <button className="arr n" onClick={next} aria-label="Anggota berikutnya">{arrow('M6 2l7 7-7 7')}</button>
        <InfoLeft m={m} /><div className="fig" />
        <InfoRight m={m} index={index} total={members.length} onPhoto={f => { const u = URL.createObjectURL(f); setMembers(ms => ms.map((x, i) => (i === index ? { ...x, foto: u } : x))); }} />
      </div>
      <RosterStrip members={members} index={index} go={go} />
      <div className="lbl" style={{ textAlign: 'center' }} aria-live="polite">{m.nama}, {m.peran}. {index + 1} dari {members.length}</div>
    </section>);
}
