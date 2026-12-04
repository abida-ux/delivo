import './MaintenancePage.css';
import { ArrowUpRight, MessageCircle, Wrench } from 'lucide-react';

const OFFICIAL_CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb80B4rC6ZvYtmpbxz2T';

export default function MaintenancePage() {
  return (
    <main className="maintenance-page" aria-labelledby="maintenance-title">
      <div className="maintenance-decoration maintenance-decoration-left" aria-hidden="true" />
      <div className="maintenance-decoration maintenance-decoration-right" aria-hidden="true" />

      <section className="maintenance-card">
        <header className="maintenance-header">
          <div className="maintenance-brand" aria-label="Delivo">
            <img src="/delivo.jpg" alt="" />
            <span>Delivo</span>
          </div>
          <div className="maintenance-status">
            <span className="maintenance-status-dot" aria-hidden="true" />
            Maintenance
          </div>
        </header>

        <div className="maintenance-content">
          <div className="maintenance-icon-wrap" aria-hidden="true">
            <span className="maintenance-icon-ring" />
            <div className="maintenance-icon">
              <Wrench size={30} strokeWidth={2} />
            </div>
          </div>

          <p className="maintenance-kicker">We will be right back</p>
          <h1 id="maintenance-title">Delivo is getting a little better</h1>
          <p className="maintenance-message">
            We are making improvements behind the scenes to serve you better.
            Follow our official channel for updates and get notified when we are back.
          </p>

          <a
            className="maintenance-channel-link"
            href={OFFICIAL_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={19} strokeWidth={2.2} aria-hidden="true" />
            <span>Join WhatsApp Channel</span>
            <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        <footer className="maintenance-footer">
          <span>Delivo Team</span>
          <span className="maintenance-footer-divider" aria-hidden="true" />
          <span>Thank you for your patience</span>
        </footer>
      </section>
    </main>
  );
}