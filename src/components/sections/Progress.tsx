import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap-setup';
import progress from '../../data/progress.json';
import members from '../../data/members.json';
import { scrollToId } from '../../hooks/useLenis';
import Chip from '../ui/Chip';
import SegmentBar from '../ui/SegmentBar';
const SL: Record<string, string> = { belum: 'Belum Mulai', berjalan: 'Berjalan', selesai: 'Selesai' };
export default function Progress() {
  const [flt, setFlt] = useState('semua'), [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null), tl = useRef<HTMLDivElement>(null), fill = useRef<HTMLDivElement>(null);
  const list = useMemo(() => progress.filter(p => flt === 'semua' || p.status === flt), [flt]);
  const done = progress.filter(p => p.status === 'selesai').length;
  useGSAP(() => { // garis timeline "tergambar" mengikuti scroll
    gsap.fromTo(fill.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl.current, start: 'top 60%', end: 'bottom 60%', scrub: true, invalidateOnRefresh: true } });
  }, { scope: root });
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 600); return () => clearTimeout(t); }, [flt, open]);
  return (
    <section id="progress" ref={root}><div className="wrap">
      <div className="lbl"><b>//</b> PROGRAM KERJA</div><h2 style={{ margin: '16px 0 var(--s5)' }}>Quest log</h2>
      <div className="pg">
        <div className="sum"><div className="big">{done} / {progress.length}</div><div className="lbl">PROGRAM SELESAI</div>
          <SegmentBar total={progress.length} done={done} />
          <div className="chips">{['semua', 'berjalan', 'selesai', 'belum'].map(f => <Chip key={f} active={flt === f} onClick={() => setFlt(f)}>{f === 'semua' ? 'Semua' : SL[f]}</Chip>)}</div></div>
        <div className="tl" ref={tl}><div className="fl" ref={fill} />
          <AnimatePresence mode="popLayout">
            {list.map(p => { const pj = members.find(m => m.id === p.pj)!, o = open === p.id; return (
              <motion.div layout key={p.id} className={'qs' + (o ? ' open' : '')} data-s={p.status} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: .4, ease: [.16, 1, .3, 1] }}>
                <button className="qh" aria-expanded={o} onClick={() => setOpen(o ? null : p.id)}><div><div className="lbl">{p.tanggalMulai}</div><h3>{p.judul}</h3></div><span className={'st ' + p.status}>{SL[p.status]}</span></button>
                <motion.div initial={false} animate={{ height: o ? 'auto' : 0 }} transition={{ duration: .45, ease: [.16, 1, .3, 1] }} style={{ overflow: 'hidden' }}>
                  <p style={{ margin: '0 0 16px', color: 'var(--mut)' }}>{p.deskripsi}</p>
                  <div className="pj">Penanggung jawab: <a href="#anggota" onClick={e => { scrollToId(e, 'anggota'); dispatchEvent(new CustomEvent('select-member', { detail: pj.id })); }}>{pj.nama}</a></div>
                  {(p.foto as string[]).length ? <div className="thg">{(p.foto as string[]).map(src => <img key={src} src={src} alt={p.judul} loading="lazy" />)}</div> : <div className="th">foto dokumentasi</div>}
                </motion.div>
              </motion.div>); })}
          </AnimatePresence>
        </div>
      </div>
    </div></section>);
}
