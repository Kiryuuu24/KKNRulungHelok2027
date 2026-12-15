import { scrollToId } from '../../hooks/useLenis';
const L = [['desa', 'Desa'], ['anggota', 'Anggota'], ['progress', 'Progress'], ['galeri', 'Galeri'], ['kontak', 'Kontak']];
export default function Navbar() {
  return (<nav><a className="logo" href="#hero" onClick={e => scrollToId(e, 'hero')}>KKN UNILA</a>
    <ul>{L.map(([id, t]) => <li key={id}><a href={'#' + id} onClick={e => scrollToId(e, id)}>{t}</a></li>)}</ul></nav>);
}
