import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap-setup';
const STATS: [number, string][] = [[2.932 , 'Penduduk'], [8, 'Dusun'], [1338, 'Hektare'], [11, 'Mahasiswa KKN']];
export default function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.fromTo('.ph', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.ph', start: 'top 80%', once: true } });
    gsap.utils.toArray<HTMLElement>('[data-n]').forEach(el => {
      const o = { v: 0 };
      gsap.to(o, { v: Number(el.dataset.n), duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true }, onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('id-ID'); } });
    });
  }, { scope: root });
  return (
    <section id="desa" ref={root}><div className="wrap ab">
      <div><div className="lbl"><b>//</b> TENTANG DESA</div><h2 style={{ margin: '16px 0 24px' }}>Desa Rulung Helok</h2>
        <p style={{ maxWidth: '52ch', color: 'var(--mut)' }}>Desa Rulung Helok adalah salah satu dari 26 desa yang ada di Kecamatan Natar, Kabupaten Lampung Selatan. Desa ini diperkirakan sudah terbentuk sejak tahun1700 an, hal tersebut karna desa ini telah berumur 12 keturunan menurut cerita masyarakat setempat. Dengan dipimpin seorang tokoh adat lampung yang bergelar Tuan Kuasa. Baru kemudian setelah masa kemerdekaan Desa ini di bentuk pada tahun 1900-an.Sebagian penduduk desa berpendapatan dari hasil pertanian, perkebunan, dan ternak (ternak itik). Sebagian penduduk yang lain menghasilkan pendapatan-pendapatan dari usaha keluarga seperti pembuatan pakaian (penjahit), usaha angkutan umum, air siap minum (ASM), dan warung-warung sembako.</p>
        <div className="stats">{STATS.map(([n, t]) => <div key={t}><b data-n={n}>0</b>{t}</div>)}</div></div>
      <div className="ph"><svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden><path d="M0 330 Q100 260 200 330 T400 300 V500 H0Z" /><path d="M0 400 Q120 350 240 400 T400 390 V500 H0Z" /><circle cx="300" cy="120" r="44" /></svg></div>
    </div></section>);
}
