import * as THREE from 'three';
export type Member = { id: string; nama: string; panggilan?: string; peran: string; jurusan: string; warna: string; foto: string; skill: string[]; kutipan: string };
const FONT = '"Bebas Neue",Impact,sans-serif';
function tex(w: number, h: number, fn: (x: CanvasRenderingContext2D, w: number, h: number) => void) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const phTex = (col: string) => tex(512, 720, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,.4)'); x.fillStyle = g;
  x.beginPath(); x.arc(w / 2, 230, 118, 0, 6.283); x.fill();
  x.beginPath(); x.moveTo(40, h); x.bezierCurveTo(40, 470, 150, 390, w / 2, 390); x.bezierCurveTo(362, 390, 472, 470, 472, h); x.fill();
  x.fillStyle = '#14233A'; x.font = '700 34px "Inter Tight",Arial,sans-serif'; x.textAlign = 'center'; x.fillText('FOTO ANGGOTA', w / 2, h - 48);
});
function nameMesh(txt: string, col: string | number, stroke: boolean, z: number, op: number) {
  const t = tex(2048, 512, (x, w, h) => {
    x.textAlign = 'center'; x.textBaseline = 'middle'; let s = 420; x.font = `${s}px ${FONT}`;
    const mw = x.measureText(txt).width; if (mw > 1900) { s *= 1900 / mw; x.font = `${s}px ${FONT}`; }
    if (stroke) { x.lineWidth = 7; x.strokeStyle = '#fff'; x.strokeText(txt, w / 2, h / 2); } else { x.fillStyle = '#fff'; x.fillText(txt, w / 2, h / 2); }
  });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(10, 2.5), new THREE.MeshBasicMaterial({ map: t, color: col, transparent: true, opacity: op, depthWrite: false }));
  o.position.set(0, .5, z); return o;
}
export class Stage3D {
  tx = 0; ty = 0; vis = true;
  private R: THREE.WebGLRenderer; private S = new THREE.Scene(); private C = new THREE.PerspectiveCamera(32, 1, .1, 60);
  private base = new THREE.Group(); private pts: THREE.Points; private ents: any[] = [];
  private clk = new THREE.Clock(); private raf = 0; private ns = 1; private narrow = false;
  constructor(private cv: HTMLCanvasElement, private reduce = false) {
    this.R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    this.R.setPixelRatio(Math.min(devicePixelRatio, 2)); this.C.position.set(0, .2, 9);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, .035, 8, 72), new THREE.MeshBasicMaterial({ color: 0x7DB0EE })); ring.rotation.x = Math.PI / 2;
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, .05, 48), new THREE.MeshBasicMaterial({ color: 0x7DB0EE, transparent: true, opacity: .18 }));
    this.base.add(ring, disc); this.base.position.y = -1.75; this.S.add(this.base);
    const pa = new Float32Array(360); for (let k = 0; k < 360; k++) pa[k] = (Math.random() - .5) * (k % 3 == 1 ? 6 : 12);
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pa, 3));
    this.pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x7DB0EE, size: .05 })); this.S.add(this.pts);
    this.loop();
  }
  private build(m: Member, dir: number) {
    const all = new THREE.Group(), ch = new THREE.Group(), mats: [THREE.Material, number][] = [], H = 3.7;
    const mk = (col: string | number, op: number, z: number, k: number) => {
      const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: phTex(m.warna), color: col, transparent: true, opacity: op, depthWrite: false, alphaTest: .02 }));
      o.position.set(0, H * k / 2, z); o.scale.set(H * .71 * k, H * k, 1); ch.add(o); mats.push([o.material as THREE.Material, op]); return o;
    };
    const echo = mk(m.warna, .5, -.45, 1.05), pic = mk(0xffffff, 1, 0, 1);
    ch.position.y = -1.7; all.add(ch);
    const tm = new THREE.MeshBasicMaterial({ transparent: true, map: tex(640, 160, (x, w, h) => {
      x.fillStyle = m.warna; x.beginPath(); x.moveTo(24, 0); x.lineTo(w, 0); x.lineTo(w, h - 24); x.lineTo(w - 24, h); x.lineTo(0, h); x.lineTo(0, 24); x.closePath(); x.fill();
      x.fillStyle = '#0F2342'; x.textBaseline = 'middle'; let fs = 62; const ff = () => (x.font = `700 ${fs}px "Inter Tight",Arial,sans-serif`); ff();
      while (x.measureText(m.peran).width > w - 72 && fs > 26) { fs -= 2; ff(); }
      x.fillText(m.peran, 36, h / 2 + 4);
    }) });
    const tg = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .65), tm); tg.position.set(1.9, .7, .8); all.add(tg); mats.push([tm, 1]);
    const nb = nameMesh((m.panggilan || m.nama).toUpperCase(), m.warna, false, -3, .45), nf = nameMesh((m.panggilan || m.nama).toUpperCase(), 0x2D6CC4, true, -1.4, .55);
    all.add(nb, nf); mats.push([nb.material as THREE.Material, .45], [nf.material as THREE.Material, .55]); this.S.add(all);
    const e = { all, ch, tg, nb, nf, mats, dir, t: 0, out: false, dead: false };
    if (m.foto) new THREE.TextureLoader().load(m.foto, t => {
      if (e.dead) { t.dispose(); return; }
      t.colorSpace = THREE.SRGBColorSpace; const a = t.image.width / t.image.height;
      [pic, echo].forEach((o, k) => { (o.material as THREE.MeshBasicMaterial).map = t; o.material.needsUpdate = true; const z = k ? 1.05 : 1; o.scale.set(H * a * z, H * z, 1); });
    });
    return e;
  }
  private kill(e: any) {
    e.dead = true; this.S.remove(e.all);
    e.all.traverse((o: any) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
  }
  /** dir=0: ganti instan (awal / ganti foto / reduced motion). */
  setChar(m: Member, dir: number) {
    if (this.reduce) dir = 0;
    this.ents.forEach(e => { if (!dir) this.kill(e); else { e.out = true; e.t = 0; e.dir = dir; } });
    if (!dir) this.ents = [];
    const e = this.build(m, dir || 1); e.t = dir ? 0 : 1; this.ents.push(e);
    (this.base.children as THREE.Mesh[]).forEach(o => (o.material as THREE.MeshBasicMaterial).color.set(m.warna));
    (this.pts.material as THREE.PointsMaterial).color.set(m.warna);
  }
  resize() {
    const w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || !h) return;
    this.R.setSize(w, h, false); this.C.aspect = w / h; this.C.updateProjectionMatrix(); this.ns = Math.min(1, w / h * .62); this.narrow = w / h < 1.2; // layar sempit: label peran 3D disembunyikan (sudah ada badge peran di bawah foto)
  }
  private loop = () => {
    this.raf = requestAnimationFrame(this.loop); if (!this.vis) return;
    const dt = Math.min(this.clk.getDelta(), .05), T = this.clk.elapsedTime;
    for (let k = this.ents.length - 1; k >= 0; k--) {
      const e = this.ents[k]; e.t = Math.min(1, e.t + dt / (e.out ? .3 : .6)); let off: number, op: number;
      if (e.out) { off = -e.dir * 7 * e.t ** 3; op = 1 - e.t; } else { const p = e.t - 1; off = e.dir * 7 * -(2.4 * p ** 3 + 1.4 * p ** 2); op = Math.min(1, e.t * 3); }
      e.all.position.x = off; e.nb.position.x = off * .5; e.nf.position.x = -off * .25;
      e.tg.visible = !this.narrow; e.nb.scale.setScalar(this.ns); e.nf.scale.setScalar(this.ns);
      e.mats.forEach(([m, b]: any) => (m.opacity = b * op));
      if (!this.reduce) { e.ch.position.y = -1.7 + Math.sin(T * 1.6) * .06; e.ch.rotation.y = this.tx * .3 + Math.sin(T * .8) * .04; e.ch.rotation.x = this.ty * .08; e.tg.position.y = .7 + Math.sin(T * 1.2 + 1) * .08; }
      if (e.out && e.t >= 1) { this.kill(e); this.ents.splice(k, 1); }
    }
    if (!this.reduce) { this.C.position.x += (this.tx * .9 - this.C.position.x) * .05; this.C.position.y += (.2 - this.ty * .5 - this.C.position.y) * .05; this.pts.rotation.y = T * .05; this.base.rotation.y = T * .4; }
    this.C.lookAt(0, -.2, 0); this.R.render(this.S, this.C);
  };
  dispose() { cancelAnimationFrame(this.raf); this.ents.forEach(e => this.kill(e)); this.R.dispose(); }
}
