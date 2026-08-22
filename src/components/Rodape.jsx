import { RODAPE } from '../data/content';

export default function Rodape() {
  return (
    <footer>
      <div className="foot-logo">
        CINE<span style={{ color: 'var(--red-bright)' }}>VISION</span>
      </div>
      <div className="mono">{RODAPE.slogan}</div>
      <div className="mono">{RODAPE.local}</div>
    </footer>
  );
}
