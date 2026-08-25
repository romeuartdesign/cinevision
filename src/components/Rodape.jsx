import { RODAPE, CONTATO } from '../data/content';

export default function Rodape() {
  return (
    <footer>
      <div className="foot-logo">
        Cine<span style={{ color: 'var(--red-bright)' }}>vision</span>
      </div>
      <div className="mono">{RODAPE.slogan}</div>
      <div className="mono">{RODAPE.local}</div>

      <div className="foot-social">
        <a
          href={CONTATO.instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
          </svg>
        </a>

        <a
          href={CONTATO.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 3.5a8.4 8.4 0 0 0-7.2 12.7L3.5 20.5l4.44-1.26A8.4 8.4 0 1 0 12 3.5Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M8.7 8.4c.18-.4.37-.41.55-.42h.42c.14 0 .32-.05.5.38.18.44.62 1.52.67 1.63.05.11.09.24.02.38-.07.14-.11.23-.22.35-.11.13-.23.28-.33.38-.11.11-.22.22-.1.44.13.22.57.95 1.23 1.55.85.77 1.55 1 1.78 1.12.23.11.36.09.5-.06.14-.15.6-.68.75-.92.16-.23.32-.19.53-.11.22.08 1.4.66 1.63.78.24.11.4.17.46.27.05.1.05.58-.15 1.14-.19.55-1.11 1.06-1.53 1.13-.4.07-.9.1-1.46-.09a12.4 12.4 0 0 1-2.4-.9c-2.1-1-3.47-3.07-3.58-3.22-.11-.14-.87-1.15-.87-2.2 0-1.04.55-1.55.75-1.76Z"
              fill="currentColor"
            />
          </svg>
        </a>
      </div>
    </footer>
  );
}
