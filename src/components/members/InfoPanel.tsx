import { AnimatePresence, motion } from 'motion/react';
import { Member } from '../../lib/stage3d';
const box = { h: {}, s: { transition: { staggerChildren: .06, delayChildren: .15 } }, x: { opacity: 0, transition: { duration: .2 } } };
const line = { h: { opacity: 0, y: 14 }, s: { opacity: 1, y: 0, transition: { duration: .42, ease: [.16, 1, .3, 1] as any } } };
const L = (p: any) => <motion.span variants={line} {...p} />;
export function InfoLeft({ m }: { m: Member }) {
  return (<AnimatePresence mode="wait"><motion.div key={m.id} className="info l" variants={box} initial="h" animate="s" exit="x">
    <L className="lbl">NAMA</L><L className="nm">{m.nama}</L><L className="role gl">{m.peran}</L><L className="lbl">{m.jurusan}</L><L className="q">“{m.kutipan}”</L>
  </motion.div></AnimatePresence>);
}
export function InfoRight({ m, index, total, onPhoto }: { m: Member; index: number; total: number; onPhoto: (f: File) => void }) {
  return (<AnimatePresence mode="wait"><motion.div key={m.id} className="info r" variants={box} initial="h" animate="s" exit="x">
    <L className="cnt">{String(index + 1).padStart(2, '0')} / {total}</L>
    <L className="sk">{m.skill.map(s => <i key={s}>{s}</i>)}</L>
    {import.meta.env.DEV && ( // hanya muncul saat `npm run dev`, tidak ikut ke build produksi
      <motion.label variants={line} className="up">Pasang foto<input type="file" accept="image/*" hidden onChange={e => e.target.files?.[0] && onPhoto(e.target.files[0])} /></motion.label>
    )}
  </motion.div></AnimatePresence>);
}
