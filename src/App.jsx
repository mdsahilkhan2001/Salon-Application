import React, { useEffect, useMemo, useState } from 'react';
import {
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  ExternalLink,
  Instagram,
  Languages,
  MapPin,
  Menu,
  MessageCircle,
  Palette,
  Phone,
  Quote,
  Scissors,
  Send,
  Sparkles,
  Star,
  UserRound,
  WandSparkles,
  Waves,
  Wind,
  X,
} from 'lucide-react';
import Footer from './Footer.jsx';

import heroImage from '../Hero.jpg';
import salonInterior from '../s1.jpeg';
import customerMoment from '../s2.jpeg';
import salonFloor from '../s3.jpeg';
import storefront from '../s4.jpeg';

const PHONE = '96597184818';
const INSTAGRAM = 'https://www.instagram.com/bikasooo_saloon/';
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Picasso%20Salon%20Al%20Farwaniyah%20Kuwait';

const services = [
  {
    key: 'styling',
    icon: Scissors,
    price: '5 KD',
    duration: '35 min',
    en: { title: 'Hair Styling', text: 'Clean cuts, fades and fresh finishing.' },
    ar: { title: 'تصفيف الشعر', text: 'قصات مرتبة، فيد، ولمسة نهائية أنيقة.' },
  },
  {
    key: 'color',
    icon: Palette,
    price: '12 KD',
    duration: '90 min',
    en: { title: 'Hair Colouring', text: 'Balanced colour with premium products.' },
    ar: { title: 'صبغ الشعر', text: 'ألوان متوازنة باستخدام منتجات ممتازة.' },
  },
  {
    key: 'beard',
    icon: UserRound,
    price: '3 KD',
    duration: '20 min',
    en: { title: 'Beard Trim', text: 'Sharp beard shaping and line work.' },
    ar: { title: 'تهذيب اللحية', text: 'تحديد دقيق وتهذيب مرتب للحية.' },
  },
  {
    key: 'balayage',
    icon: WandSparkles,
    price: '18 KD',
    duration: '120 min',
    en: { title: 'Balayage', text: 'Soft highlights with a natural finish.' },
    ar: { title: 'بالياج', text: 'هايلايت ناعم بإطلالة طبيعية.' },
  },
  {
    key: 'keratin',
    icon: Sparkles,
    price: '20 KD',
    duration: '120 min',
    en: { title: 'Keratin Treatment', text: 'Smoothing care for polished hair.' },
    ar: { title: 'علاج الكيراتين', text: 'عناية تنعيم لشعر لامع ومرتب.' },
  },
  {
    key: 'straightening',
    icon: Wind,
    price: '15 KD',
    duration: '80 min',
    en: { title: 'Hair Straightening', text: 'Professional straightening and control.' },
    ar: { title: 'فرد الشعر', text: 'فرد احترافي وتحكم أفضل بالشعر.' },
  },
  {
    key: 'blowdry',
    icon: Waves,
    price: '6 KD',
    duration: '30 min',
    en: { title: 'Blow Dry', text: 'A smooth finish before your occasion.' },
    ar: { title: 'استشوار', text: 'تجفيف وتصفيف ناعم قبل مناسبتك.' },
  },
  {
    key: 'updos',
    icon: Sparkles,
    price: '10 KD',
    duration: '60 min',
    en: { title: 'Braids & Updos', text: 'Creative styling for a refined look.' },
    ar: { title: 'ضفائر وتسريحات', text: 'تسريحات مبتكرة لمظهر راق.' },
  },
];

const copy = {
  en: {
    nav: ['Home', 'Services', 'Gallery', 'Reviews', 'Contact'],
    bookNow: 'Book Now',
    callNow: 'Call Now',
    heroKicker: 'Premium grooming in Al Farwaniyah',
    title: 'Picasso Salon',
    arabicName: 'صالون بيكاسو',
    heroText:
      'Book your salon appointment online in seconds. Open 24 hours for cuts, colour, styling and treatments in Kuwait.',
    heroPrimary: 'Book Appointment',
    heroSecondary: 'WhatsApp Us',
    rating: '5.0 rating',
    reviewCount: '47 reviews',
    customers: 'Trusted by 1000+ customers in Kuwait',
    open: 'Open 24 Hours',
    location: 'Al Farwaniyah',
    quickTitle: 'Quick Appointment',
    quickText: 'Choose your service and preferred time.',
    servicesTitle: 'Our Services',
    servicesText: 'Premium grooming services tailored to your style.',
    galleryTitle: 'Salon Gallery',
    galleryText: 'A real look inside the salon, storefront and customer moments.',
    reviewsTitle: 'Customer Reviews',
    reviewsText: 'What Kuwait customers say after their visit.',
    appointmentTitle: 'Book Online',
    appointmentText: 'Send the appointment request directly to Picasso Salon on WhatsApp.',
    contactTitle: 'Get In Touch',
    contactText: 'Visit us, call us, or send your appointment message today.',
    selectService: 'Select service',
    preferredDate: 'Preferred date',
    preferredTime: 'Preferred time',
    fullName: 'Full name',
    phone: 'Phone number',
    notes: 'Notes',
    notesPlaceholder: 'Any service details or preferred stylist',
    sendBooking: 'Send Booking Request',
    namePlaceholder: 'Your name',
    phonePlaceholder: 'Your phone number',
    required: 'Please complete the required booking details.',
    sent: 'Booking message is ready in WhatsApp.',
    contactMessage: 'Message',
    messagePlaceholder: 'Your message or booking request',
    sendMessage: 'Send Message',
    address: 'Armor Camp, Al Farwaniyah, Kuwait',
    locationLabel: 'Location',
    phoneLabel: 'Phone',
    hoursLabel: 'Hours',
    instagramLabel: 'Instagram',
    whatsapp: 'WhatsApp',
    footerText:
      'Premium 24-hour grooming in Al Farwaniyah with online appointment requests, WhatsApp booking and bilingual support for Kuwait customers.',
    footerExplore: 'Explore',
    footerServices: 'Popular Services',
    footerContact: 'Contact',
    footerCredit: 'Built for fast salon booking in Kuwait',
    instagram: '@bikasooo_saloon',
    map: 'Open in Maps',
    choose: 'Choose',
    selected: 'Selected',
    from: 'From',
    duration: 'Duration',
    next: 'Next',
    close: 'Close',
    lightbox: 'Open photo',
    mobileMenu: 'Open menu',
  },
  ar: {
    nav: ['الرئيسية', 'الخدمات', 'المعرض', 'التقييمات', 'تواصل معنا'],
    bookNow: 'احجز الآن',
    callNow: 'اتصل الآن',
    heroKicker: 'تجربة عناية مميزة في الفروانية',
    title: 'Picasso Salon',
    arabicName: 'صالون بيكاسو',
    heroText:
      'احجز موعدك في الصالون أونلاين خلال ثوان. نعمل 24 ساعة للقص، الصبغ، التصفيف والعلاجات في الكويت.',
    heroPrimary: 'حجز موعد',
    heroSecondary: 'واتساب',
    rating: 'تقييم 5.0',
    reviewCount: '47 تقييم',
    customers: 'موثوق من أكثر من 1000 عميل في الكويت',
    open: 'مفتوح 24 ساعة',
    location: 'الفروانية',
    quickTitle: 'حجز سريع',
    quickText: 'اختر الخدمة والوقت المناسب لك.',
    servicesTitle: 'خدماتنا',
    servicesText: 'خدمات عناية فاخرة تناسب أسلوبك.',
    galleryTitle: 'معرض الصالون',
    galleryText: 'صور حقيقية من داخل الصالون والواجهة ولحظات العملاء.',
    reviewsTitle: 'آراء العملاء',
    reviewsText: 'ماذا يقول عملاء الكويت بعد زيارتهم.',
    appointmentTitle: 'الحجز أونلاين',
    appointmentText: 'أرسل طلب الموعد مباشرة إلى صالون بيكاسو عبر واتساب.',
    contactTitle: 'تواصل معنا',
    contactText: 'زرنا، اتصل بنا، أو أرسل طلب موعدك اليوم.',
    selectService: 'اختر الخدمة',
    preferredDate: 'التاريخ المفضل',
    preferredTime: 'الوقت المفضل',
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    notes: 'ملاحظات',
    notesPlaceholder: 'أي تفاصيل أو مصفف مفضل',
    sendBooking: 'إرسال طلب الحجز',
    namePlaceholder: 'اسمك',
    phonePlaceholder: 'رقم هاتفك',
    required: 'يرجى إكمال بيانات الحجز المطلوبة.',
    sent: 'رسالة الحجز جاهزة في واتساب.',
    contactMessage: 'الرسالة',
    messagePlaceholder: 'رسالتك أو طلب الحجز',
    sendMessage: 'إرسال الرسالة',
    address: 'أرمر كامب، الفروانية، الكويت',
    locationLabel: 'الموقع',
    phoneLabel: 'الهاتف',
    hoursLabel: 'ساعات العمل',
    instagramLabel: 'انستغرام',
    whatsapp: 'واتساب',
    footerText:
      'خدمات عناية مميزة على مدار 24 ساعة في الفروانية مع طلبات حجز أونلاين وواتساب ودعم عربي لعملاء الكويت.',
    footerExplore: 'تصفح',
    footerServices: 'الخدمات الشائعة',
    footerContact: 'تواصل',
    footerCredit: 'مصمم لحجز مواعيد الصالون بسرعة في الكويت',
    instagram: '@bikasooo_saloon',
    map: 'افتح في الخرائط',
    choose: 'اختيار',
    selected: 'مختار',
    from: 'ابتداء من',
    duration: 'المدة',
    next: 'التالي',
    close: 'إغلاق',
    lightbox: 'فتح الصورة',
    mobileMenu: 'فتح القائمة',
  },
};

const gallery = [
  {
    image: salonInterior,
    en: 'Styling stations',
    ar: 'محطات التصفيف',
  },
  {
    image: storefront,
    en: 'Farwaniyah storefront',
    ar: 'واجهة الفروانية',
  },
  {
    image: customerMoment,
    en: 'Customer moment',
    ar: 'لحظة مع العميل',
  },
  {
    image: salonFloor,
    en: 'Salon interior',
    ar: 'داخل الصالون',
  },
];

const reviews = [
  {
    name: 'Ahmed Al-Rashid',
    date: { en: 'January 15, 2026', ar: '15 يناير 2026' },
    en: 'Best salon in Kuwait. Clean work and friendly staff.',
    ar: 'أفضل صالون في الكويت. شغل نظيف وتعامل راق.',
  },
  {
    name: 'Mohammed Hassan',
    date: { en: 'January 10, 2026', ar: '10 يناير 2026' },
    en: 'Excellent service, professional team and fast booking.',
    ar: 'خدمة ممتازة وفريق محترف والحجز سريع.',
  },
  {
    name: 'Khalid Ibrahim',
    date: { en: 'January 5, 2026', ar: '5 يناير 2026' },
    en: 'Amazing experience. I highly recommend Picasso Salon.',
    ar: 'تجربة رائعة وأنصح بزيارة صالون بيكاسو.',
  },
];

const navTargets = ['home', 'services', 'gallery', 'reviews', 'contact'];

function todayValue() {
  return new Date().toISOString().slice(0, 10);
}

function openWhatsApp(message) {
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function App() {
  const [lang, setLang] = useState('en');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(services[0].key);
  const [lightbox, setLightbox] = useState(null);
  const [status, setStatus] = useState('');
  const [booking, setBooking] = useState({
    name: '',
    phone: '',
    date: todayValue(),
    time: '19:00',
    notes: '',
  });
  const [contact, setContact] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const t = copy[lang];
  const isArabic = lang === 'ar';
  const selected = useMemo(
    () => services.find((service) => service.key === selectedService) ?? services[0],
    [selectedService],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  }, [isArabic, lang]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  const buildBookingMessage = () => {
    const serviceName = selected[lang].title;
    return [
      `Picasso Salon Appointment Request`,
      `Name: ${booking.name}`,
      `Phone: ${booking.phone}`,
      `Service: ${serviceName}`,
      `Date: ${booking.date}`,
      `Time: ${booking.time}`,
      booking.notes ? `Notes: ${booking.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const submitBooking = (event) => {
    event.preventDefault();
    if (!booking.name.trim() || !booking.phone.trim() || !booking.date || !booking.time) {
      setStatus(t.required);
      return;
    }
    setStatus(t.sent);
    openWhatsApp(buildBookingMessage());
  };

  const submitContact = (event) => {
    event.preventDefault();
    const message = [
      'Picasso Salon Message',
      contact.name ? `Name: ${contact.name}` : '',
      contact.phone ? `Phone: ${contact.phone}` : '',
      contact.message ? `Message: ${contact.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    openWhatsApp(message || 'Hello Picasso Salon, I would like to ask about an appointment.');
  };

  return (
    <div className="app">
      <header className="site-header">
        <a
          href="#home"
          className="brand"
          onClick={(event) => {
            event.preventDefault();
            scrollTo('home');
          }}
        >
          <span>Picasso Salon</span>
          <small>صالون بيكاسو</small>
        </a>

        <nav className={`nav-links ${mobileOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navTargets.map((target, index) => (
            <button key={target} type="button" onClick={() => scrollTo(target)}>
              {t.nav[index]}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <a className="icon-button" href={`tel:+${PHONE}`} aria-label={t.callNow}>
            <Phone size={18} />
          </a>
          <a
            className="icon-button"
            href={INSTAGRAM}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Instagram size={18} />
          </a>
          <button
            className="icon-button"
            type="button"
            onClick={() => setLang(isArabic ? 'en' : 'ar')}
            aria-label="Change language"
          >
            <Languages size={18} />
          </button>
          <button className="primary small" type="button" onClick={() => scrollTo('appointment')}>
            {t.bookNow}
          </button>
          <button
            className="icon-button mobile-menu"
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label={t.mobileMenu}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="hero-copy">
              <p className="eyebrow">{t.heroKicker}</p>
              <div className="rating-pill" aria-label={`${t.rating}, ${t.reviewCount}`}>
                {[...Array(5)].map((_, index) => (
                  <Star key={index} size={16} fill="currentColor" />
                ))}
                <strong>{t.rating}</strong>
                <span>{t.reviewCount}</span>
              </div>
              <h1>
                {t.title}
                <span>{t.arabicName}</span>
              </h1>
              <p className="hero-text">{t.heroText}</p>
              <div className="hero-actions">
                <button className="primary" type="button" onClick={() => scrollTo('appointment')}>
                  <CalendarDays size={19} />
                  {t.heroPrimary}
                </button>
                <button
                  className="secondary"
                  type="button"
                  onClick={() => openWhatsApp('Hello Picasso Salon, I want to book an appointment.')}
                >
                  <MessageCircle size={19} />
                  {t.heroSecondary}
                </button>
              </div>
              <div className="hero-facts">
                <span>
                  <Clock3 size={17} />
                  {t.open}
                </span>
                <span>
                  <MapPin size={17} />
                  {t.location}
                </span>
                <span>
                  <Check size={17} />
                  {t.customers}
                </span>
              </div>
            </div>

            <form className="quick-booking" onSubmit={submitBooking}>
              <div>
                <p className="section-kicker">{t.quickTitle}</p>
                <h2>{selected[lang].title}</h2>
                <p>{t.quickText}</p>
              </div>
              <label>
                <span>{t.selectService}</span>
                <select
                  value={selectedService}
                  onChange={(event) => setSelectedService(event.target.value)}
                >
                  {services.map((service) => (
                    <option key={service.key} value={service.key}>
                      {service[lang].title}
                    </option>
                  ))}
                </select>
              </label>
              <div className="inline-fields">
                <label>
                  <span>{t.preferredDate}</span>
                  <input
                    type="date"
                    min={todayValue()}
                    value={booking.date}
                    onChange={(event) => setBooking({ ...booking, date: event.target.value })}
                  />
                </label>
                <label>
                  <span>{t.preferredTime}</span>
                  <input
                    type="time"
                    value={booking.time}
                    onChange={(event) => setBooking({ ...booking, time: event.target.value })}
                  />
                </label>
              </div>
              <button className="primary full" type="button" onClick={() => scrollTo('appointment')}>
                {t.next}
                {isArabic ? <ChevronRight className="flip" size={18} /> : <ChevronRight size={18} />}
              </button>
            </form>
          </div>
        </section>

        <section id="services" className="section">
          <SectionHeading title={t.servicesTitle} text={t.servicesText} />
          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;
              const active = selectedService === service.key;
              return (
                <article className={`service-card ${active ? 'active' : ''}`} key={service.key}>
                  <div className="service-icon">
                    <Icon size={28} />
                  </div>
                  <h3>{service[lang].title}</h3>
                  <p>{service[lang].text}</p>
                  <div className="service-meta">
                    <span>
                      {t.from} {service.price}
                    </span>
                    <span>
                      {t.duration} {service.duration}
                    </span>
                  </div>
                  <button
                    type="button"
                    className={active ? 'selected-button' : 'ghost-button'}
                    onClick={() => {
                      setSelectedService(service.key);
                      scrollTo('appointment');
                    }}
                  >
                    {active ? t.selected : t.choose}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section id="appointment" className="booking-section">
          <div className="booking-copy">
            <p className="section-kicker">{t.appointmentTitle}</p>
            <h2>{selected[lang].title}</h2>
            <p>{t.appointmentText}</p>
            <div className="booking-summary">
              <span>
                <Clock3 size={18} />
                {selected.duration}
              </span>
              <span>
                <Sparkles size={18} />
                {selected.price}
              </span>
              <span>
                <MapPin size={18} />
                {t.address}
              </span>
            </div>
          </div>

          <form className="booking-form" onSubmit={submitBooking}>
            <label>
              <span>{t.selectService}</span>
              <select
                value={selectedService}
                onChange={(event) => setSelectedService(event.target.value)}
              >
                {services.map((service) => (
                  <option key={service.key} value={service.key}>
                    {service[lang].title}
                  </option>
                ))}
              </select>
            </label>
            <div className="inline-fields">
              <label>
                <span>{t.fullName}</span>
                <input
                  type="text"
                  placeholder={t.namePlaceholder}
                  value={booking.name}
                  onChange={(event) => setBooking({ ...booking, name: event.target.value })}
                  required
                />
              </label>
              <label>
                <span>{t.phone}</span>
                <input
                  type="tel"
                  placeholder={t.phonePlaceholder}
                  value={booking.phone}
                  onChange={(event) => setBooking({ ...booking, phone: event.target.value })}
                  required
                />
              </label>
            </div>
            <div className="inline-fields">
              <label>
                <span>{t.preferredDate}</span>
                <input
                  type="date"
                  min={todayValue()}
                  value={booking.date}
                  onChange={(event) => setBooking({ ...booking, date: event.target.value })}
                  required
                />
              </label>
              <label>
                <span>{t.preferredTime}</span>
                <input
                  type="time"
                  value={booking.time}
                  onChange={(event) => setBooking({ ...booking, time: event.target.value })}
                  required
                />
              </label>
            </div>
            <label>
              <span>{t.notes}</span>
              <textarea
                placeholder={t.notesPlaceholder}
                value={booking.notes}
                onChange={(event) => setBooking({ ...booking, notes: event.target.value })}
              />
            </label>
            <button className="primary full" type="submit">
              <Send size={18} />
              {t.sendBooking}
            </button>
            {status && <p className="form-status">{status}</p>}
          </form>
        </section>

        <section id="gallery" className="section muted">
          <SectionHeading title={t.galleryTitle} text={t.galleryText} />
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <button
                className={`gallery-item item-${index + 1}`}
                key={item.en}
                type="button"
                onClick={() => setLightbox(item)}
                aria-label={`${t.lightbox}: ${item[lang]}`}
              >
                <img src={item.image} alt={item[lang]} />
                <span>{item[lang]}</span>
              </button>
            ))}
          </div>
        </section>

        <section id="reviews" className="section">
          <SectionHeading title={t.reviewsTitle} text={t.reviewsText} />
          <div className="review-rating">
            {[...Array(5)].map((_, index) => (
              <Star key={index} size={19} fill="currentColor" />
            ))}
            <strong>5.0</strong>
            <span>{t.reviewCount}</span>
          </div>
          <div className="reviews-grid">
            {reviews.map((review) => (
              <article className="review-card" key={review.name}>
                <Quote size={34} />
                <div className="stars">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <p>"{review[lang]}"</p>
                <div>
                  <strong>{review.name}</strong>
                  <span>{review.date[lang]}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <SectionHeading title={t.contactTitle} text={t.contactText} />
          <div className="contact-layout">
            <div className="contact-list">
              <InfoCard icon={MapPin} title={t.locationLabel} text={t.address} />
              <InfoCard icon={Phone} title={t.phoneLabel} text="+965 9718 4818" href={`tel:+${PHONE}`} />
              <InfoCard icon={Clock3} title={t.hoursLabel} text={t.open} />
              <InfoCard icon={Instagram} title={t.instagramLabel} text={t.instagram} href={INSTAGRAM} />
              <button
                className="whatsapp-button"
                type="button"
                onClick={() => openWhatsApp('Hello Picasso Salon, I want to book an appointment.')}
              >
                <MessageCircle size={19} />
                {t.whatsapp}
              </button>
            </div>

            <div className="contact-tools">
              <form className="contact-form" onSubmit={submitContact}>
                <h3>{t.sendMessage}</h3>
                <label>
                  <span>{t.fullName}</span>
                  <input
                    type="text"
                    placeholder={t.namePlaceholder}
                    value={contact.name}
                    onChange={(event) => setContact({ ...contact, name: event.target.value })}
                  />
                </label>
                <label>
                  <span>{t.phone}</span>
                  <input
                    type="tel"
                    placeholder={t.phonePlaceholder}
                    value={contact.phone}
                    onChange={(event) => setContact({ ...contact, phone: event.target.value })}
                  />
                </label>
                <label>
                  <span>{t.contactMessage}</span>
                  <textarea
                    placeholder={t.messagePlaceholder}
                    value={contact.message}
                    onChange={(event) => setContact({ ...contact, message: event.target.value })}
                  />
                </label>
                <button className="primary full" type="submit">
                  <Send size={18} />
                  {t.sendMessage}
                </button>
              </form>
              <a className="map-panel" href={MAPS_URL} target="_blank" rel="noreferrer">
                <span>
                  {t.map}
                  <ExternalLink size={16} />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer
        t={t}
        lang={lang}
        isArabic={isArabic}
        services={services}
        navTargets={navTargets}
        phone={PHONE}
        instagram={INSTAGRAM}
        mapsUrl={MAPS_URL}
        onNavigate={scrollTo}
        onWhatsApp={() => openWhatsApp('Hello Picasso Salon, I want to book an appointment.')}
      />

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true">
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setLightbox(null)}
            aria-label={t.close}
          >
            <X size={22} />
          </button>
          <img src={lightbox.image} alt={lightbox[lang]} />
          <p>{lightbox[lang]}</p>
        </div>
      )}
    </div>
  );
}

function SectionHeading({ title, text }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function InfoCard({ icon: Icon, title, text, href }) {
  const content = (
    <>
      <span className="info-icon">
        <Icon size={23} />
      </span>
      <span>
        <strong>{title}</strong>
        <small>{text}</small>
      </span>
    </>
  );

  if (href) {
    return (
      <a className="info-card" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {content}
      </a>
    );
  }

  return <div className="info-card">{content}</div>;
}

export default App;
