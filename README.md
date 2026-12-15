# KKN Unila · Desa Rulung Helok
Vite + React + TypeScript · GSAP + ScrollTrigger + Observer · Lenis · Motion · three.js

    npm install
    npm run dev

Ganti konten tanpa menyentuh komponen: `src/data/members.json`, `progress.json`, `gallery.json`.
Foto anggota: taruh PNG cutout di `public/images/members/` lalu isi `"foto": "/images/members/m01.png"`.

## Struktur
    src/components/{layout,sections,members,ui}   komponen
    src/hooks                                      useLenis, useCharacterSelect, useReducedMotion
    src/lib                                        gsap-setup.ts, stage3d.ts (three.js)
    src/data                                       members.json, progress.json, gallery.json
    public/images/{members,progress,gallery}       aset foto

## Deploy
Static: Vercel / Netlify, build command `npm run build`, output `dist`.
