import React from 'react';
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
} from 'lucide-react';

function Footer({
  t,
  lang,
  isArabic,
  services,
  navTargets,
  phone,
  instagram,
  mapsUrl,
  onNavigate,
  onWhatsApp,
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <section className="footer-brand-block">
          <button className="footer-brand" type="button" onClick={() => onNavigate('home')}>
            <span>Picasso Salon</span>
            <small>صالون بيكاسو</small>
          </button>
          <p>{t.footerText}</p>

          <div className="footer-badges">
            <span>
              <Clock3 size={17} />
              {t.open}
            </span>
            <a href={mapsUrl} target="_blank" rel="noreferrer">
              <MapPin size={17} />
              {t.location}
            </a>
          </div>

          <div className="footer-actions">
            <button className="primary footer-cta" type="button" onClick={() => onNavigate('appointment')}>
              <CalendarDays size={18} />
              {t.bookNow}
            </button>
            <button className="footer-whatsapp" type="button" onClick={onWhatsApp}>
              <MessageCircle size={18} />
              {t.whatsapp}
            </button>
          </div>
        </section>

        <nav className="footer-column" aria-label={t.footerExplore}>
          <h3>{t.footerExplore}</h3>
          {navTargets.map((target, index) => (
            <button key={target} type="button" onClick={() => onNavigate(target)}>
              {t.nav[index]}
              {isArabic ? <ArrowRight className="flip" size={15} /> : <ArrowRight size={15} />}
            </button>
          ))}
        </nav>

        <div className="footer-column">
          <h3>{t.footerServices}</h3>
          {services.slice(0, 5).map((service) => (
            <button key={service.key} type="button" onClick={() => onNavigate('appointment')}>
              <Scissors size={15} />
              {service[lang].title}
            </button>
          ))}
        </div>

        <div className="footer-column footer-contact">
          <h3>{t.footerContact}</h3>
          <a href={`tel:+${phone}`}>
            <Phone size={16} />
            +965 9718 4818
          </a>
          <a href={instagram} target="_blank" rel="noreferrer">
            <Instagram size={16} />
            {t.instagram}
          </a>
          <a href={mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={16} />
            {t.address}
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {year} Picasso Salon Kuwait</span>
        <span>{t.footerCredit}</span>
      </div>
    </footer>
  );
}

export default Footer;
