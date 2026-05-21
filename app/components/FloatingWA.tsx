import { WA_LINK } from '@/lib/constants';
import { WhatsAppIcon } from './icons';

export default function FloatingWA() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mayank on WhatsApp"
      className="floating-wa"
      style={{
        position: 'fixed',
        bottom: 22,
        left: 22,
        zIndex: 40,
        width: 60,
        height: 60,
        borderRadius: '50%',
        background: 'var(--whatsapp)',
        color: '#fff',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow:
          '0 10px 30px -8px rgba(37,211,102,0.7), 0 0 0 6px rgba(37,211,102,0.15)',
      }}
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
