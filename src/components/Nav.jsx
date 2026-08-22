import { NAV_LINKS } from '../data/content';

/* Logo pequena e discreta. mix-blend-mode:difference adapta a cor
   automaticamente as secoes claras e escuras. */
export default function Nav() {
  return (
    <nav>
      <div className="logo-mark">
        CINE<span>VISION</span>
      </div>
      <div className="nav-links">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
      </div>
    </nav>
  );
}
