import { useState } from 'react'
import {
  ArrowRight,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Star,
  X,
} from 'lucide-react'
import StarBorder from '../@/components/StarBorder'
import CustomCursor from './components/CustomCursor'
import DriftWall, { type DriftWallItem } from './components/DriftWall'

function InstagramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r=".8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.7 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3-.1-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.6V13h2.7v8h3.4Z" />
    </svg>
  )
}

const phoneHref = 'tel:+447557144395'
const phoneDisplay = '+44 7557 144395'
const secondaryPhoneHref = 'tel:+441417764366'
const secondaryPhoneDisplay = '+44 141 776 4366'
const freshaUrl = 'https://www.fresha.com/en-GB/a/the-old-school-kirkintilloch-113-cowgate-9emiolzh/booking'
const address = '113 Cowgate, Kirkintilloch, Glasgow G66 1JD, United Kingdom'
const mapsAddress = encodeURIComponent(address)
const currentDay = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date())
const currentYear = new Date().getFullYear()

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Gallery', 'gallery'],
  ['Opening Hours', 'hours'],
  ['Reviews', 'reviews'],
  ['Contact', 'contact'],
] as const

const hours = [
  ['Monday', 'Closed', false],
  ['Tuesday', '10am–6pm', true],
  ['Wednesday', '10am–6pm', true],
  ['Thursday', '11am–8pm', true],
  ['Friday', '10am–6pm', true],
  ['Saturday', '9am–4pm', true],
  ['Sunday', 'Closed', false],
] as const

const reviews = [
  {
    name: 'Archie Bain',
    text: "Been going to The Old School barbershop for a good few years now and find it more than a place to have a hair cut. It's more a community and feels more like a social visit than a quick trip for a haircut. The atmosphere is excellent as is the quality of the actual haircuts.",
  },
  {
    name: 'Donald S',
    text: 'Best barbers in kirky and beyond. Top cuts and top banter. Get booked in when you can',
  },
  {
    name: 'Paul Friel',
    text: 'First class service been using Stuart for a long time makes u welcome relaxed and offers good advice during haircut 💇‍♂️',
  },
  {
    name: 'Stephan Dewar',
    text: "I can't say enough good things about this place especially Stuart!\n\nWhat really sets Stuart apart is his ability to guide you, especially if you're not sure what you want. I went in feeling a little stuck in a style rut, and Stuart took the time to talk with me about my daily routine, my personal style, and what I was hoping to achieve. He then suggested a cut that was not only perfect for my hair type but also incredibly easy to manage and completely suited my look. It's clear he's passionate about helping his clients find the perfect cut.\n\nBeyond his expertise, the service is just fantastic. He's professional, the shop has a great atmosphere, and the entire experience is top-notch. If you're looking for a great barber’s then I can’t recommend here enough!",
  },
  {
    name: 'Mo',
    text: 'First time but definitely not the last one! It’s a very welcoming place with a cool “Old School” ambiance. Great tunes but more importantly very skilled barbers. My 5yo came out looking like a true cool dude! Very pleased and would definitely recommend 👍🏻',
  },
] as const

const galleryNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25] as const
const gallery: DriftWallItem[] = galleryNumbers.map((number) => ({
  image: `/images/old-slider-${number}.jpg`,
  title: `The Old School Barbershop gallery photograph ${number}`,
}))

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <CustomCursor />
      <header className="site-header">
        <nav className="desktop-nav desktop-nav-left" aria-label="Primary navigation, left group">
          <StarBorder
            as="a"
            className="header-booking"
            href={freshaUrl}
            target="_blank"
            rel="noreferrer"
            color="#EAB308"
            trailColor="#EAB308"
            duration={5}
            trailLength={0.55}
            glow={0.5}
            stars={2}
            radius={15}
            thickness={1}
            theme="dark"
            backgroundColor="#111111"
            textColor="#EAB308"
            borderColor="#B89A62"
            hover="lap"
          >
            Book an Appointment
          </StarBorder>
          {navItems.slice(0, 3).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>

        <a className="brand" href="#home" aria-label="The Old School Barbershop home" onClick={closeMenu}>
          <img
            src="/images/gallery/main/old-logo.png"
            alt="The Old School Barbershop"
            className="brand-mark"
          />
        </a>

        <nav className="desktop-nav desktop-nav-right" aria-label="Primary navigation, right group">
          {navItems.slice(3).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
          ))}
          <a className="mobile-call" href={phoneHref} onClick={closeMenu}>
            <Phone size={18} aria-hidden="true" />Call to Book
          </a>
          <StarBorder
            as="a"
            className="mobile-booking"
            href={freshaUrl}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
            color="#EAB308"
            trailColor="#EAB308"
            duration={5}
            trailLength={0.55}
            glow={0.5}
            stars={2}
            radius={15}
            thickness={1}
            theme="dark"
            backgroundColor="#111111"
            textColor="#EAB308"
            borderColor="#B89A62"
            hover="lap"
          >
            Book an Appointment
          </StarBorder>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section" aria-label="Home">
          <img className="hero-image" src="/images/gallery/main/old-head1.png" alt="The Old School Barbershop storefront on Cowgate in Kirkintilloch" />
          <div className="hero-shade" />
          <div className="hero-content">
            <img
              className="hero-brand-image"
              src="/images/gallery/main/olsschool-barber-transparent.png"
              alt="Classic Gentleman's Barber"
            />
            <p className="hero-copy">Quality cuts, exceptional customer service and style in the heart of Kirkintilloch.</p>
            <div className="hero-actions">
              <StarBorder
                as="a"
                className="button button-gold"
                href={freshaUrl}
                target="_blank"
                rel="noreferrer"
                color="#EAB308"
                trailColor="#EAB308"
                duration={5}
                trailLength={0.55}
                glow={0.5}
                stars={2}
                radius={15}
                thickness={1}
                theme="dark"
                backgroundColor="#B89A62"
                textColor="#111111"
                borderColor="#B89A62"
                hover="lap"
              >
                Book Now
              </StarBorder>
              <StarBorder
                as="a"
                className="button button-ghost"
                href="#location"
                color="#EAB308"
                trailColor="#EAB308"
                duration={5}
                trailLength={0.55}
                glow={0.5}
                stars={2}
                radius={15}
                thickness={1}
                theme="dark"
                backgroundColor="#1C1C1C"
                textColor="#F3EFE6"
                borderColor="#B89A62"
                hover="lap"
              >
                <Navigation size={18} aria-hidden="true" />Find Us
              </StarBorder>
            </div>
          </div>
          <div className="hero-index" aria-hidden="true"><span>THE OLD SCHOOL</span><span>BARBERSHOP</span></div>
        </section>

        <section id="about" className="about-section section">
          <div className="about-copy reveal">
            <p className="section-detail">Established 2015</p>
            <h1 id="hero-heading" className="about-heading">CLASSIC GENTLEMANS <em>BARBER</em></h1>
            <p className="about-lead">The Old School Barbershop is a multi award-winning traditional barbershop in the heart of Kirkintilloch, known for quality cuts, customer service and style.</p>
            <a className="text-link" href="#location">Visit the shop <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </section>

        <section id="hours" className="hours-section section" aria-labelledby="hours-heading">
          <div className="hours-heading reveal">
            <h2 id="hours-heading">Hours</h2>
            <p className="section-detail">Walk-ins Welcome</p>
            <div className="hours-phones" aria-label="Telephone numbers">
              <a href={secondaryPhoneHref}><Phone size={16} aria-hidden="true" />{secondaryPhoneDisplay}</a>
              <a href={phoneHref}><Phone size={16} aria-hidden="true" />{phoneDisplay}</a>
            </div>
          </div>
          <div className="hours-list reveal" role="list">
            {hours.map(([day, time, isOpen]) => (
              <div key={day} className={`hours-row ${isOpen ? '' : 'is-closed'} ${day === currentDay ? 'is-today' : ''}`} role="listitem">
                <div><span className="status-dot" aria-hidden="true" /><strong>{day}</strong>{day === currentDay && <small>Today</small>}</div>
                <time>{time}</time>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="booking-section section" aria-labelledby="services-heading">
          <div className="booking-copy reveal">
            <h2 id="services-heading">Appointments</h2>
            <p>View availability and book your appointment through Fresha.</p>
          </div>
          <StarBorder
            as="a"
            className="button button-gold booking-button"
            href={freshaUrl}
            target="_blank"
            rel="noreferrer"
            color="#EAB308"
            trailColor="#EAB308"
            duration={5}
            trailLength={0.55}
            glow={0.5}
            stars={2}
            radius={15}
            thickness={1}
            theme="dark"
            backgroundColor="#B89A62"
            textColor="#111111"
            borderColor="#B89A62"
            hover="lap"
          >
            Book an Appointment
          </StarBorder>
        </section>

        <section id="gallery" className="gallery-section section" aria-labelledby="gallery-heading">
          <div className="gallery-heading reveal">
            <h2 id="gallery-heading">The Old-School way.</h2>
          </div>
          <div className="gallery-wall-frame reveal">
            <DriftWall
              items={gallery}
              columns={4}
              tileWidth={220}
              tileHeight={200}
              gap={12}
              radius={10}
              tilt={0}
              turn={0}
              variance={0.3}
              parallax={0.3}
              pauseOnHover
              lift={52}
              perspective={1350}
              depth={150}
              speed={30}
              dim={0.85}
              overlayColor="#94a3b8"
              className="gallery-drift-wall"
            />
          </div>
        </section>

        <section id="reviews" className="reviews-section section" aria-labelledby="reviews-heading">
          <div className="reviews-heading reveal">
            <h2 id="reviews-heading">What our customers say</h2>
          </div>
          <div className="review-grid">
            {reviews.map((review) => (
              <article className="review-card reveal" key={review.name}>
                <div className="review-stars" aria-label="Five-star rating">
                  {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={15} fill="currentColor" aria-hidden="true" />)}
                </div>
                <p className="review-text">“{review.text}”</p>
                <strong className="review-name">{review.name}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-heading">
          <div className="contact-copy reveal">
            <h2 id="contact-heading">Find your chair.</h2>
            <div className="contact-details">
              <a href={phoneHref}><Phone size={20} aria-hidden="true" /><span><small>Telephone</small>{phoneDisplay}</span></a>
              <a href={`https://www.google.com/maps/search/?api=1&query=${mapsAddress}`} target="_blank" rel="noreferrer">
                <MapPin size={20} aria-hidden="true" /><span><small>Address</small>{address}</span>
              </a>
            </div>
            <div className="contact-actions">
              <StarBorder
                as="a"
                className="button button-gold"
                href={freshaUrl}
                target="_blank"
                rel="noreferrer"
                color="#EAB308"
                trailColor="#EAB308"
                duration={5}
                trailLength={0.55}
                glow={0.5}
                stars={2}
                radius={15}
                thickness={1}
                theme="dark"
                backgroundColor="#B89A62"
                textColor="#111111"
                borderColor="#B89A62"
                hover="lap"
              >
                Book an Appointment
              </StarBorder>
              <div className="social-links" aria-label="Social media">
                <a href="https://www.instagram.com/theoldschoolbarbershopglasgow/" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
                <a href="https://www.facebook.com/theoldschoolglasgow" target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
              </div>
            </div>
          </div>

          <div id="location" className="location-panel reveal">
            <iframe title="Map showing The Old School Barbershop at 113 Cowgate, Kirkintilloch" src={`https://www.google.com/maps?q=${mapsAddress}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a className="directions-button" href={`https://www.google.com/maps/dir/?api=1&destination=${mapsAddress}`} target="_blank" rel="noreferrer"><Navigation size={18} aria-hidden="true" />Get Directions</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand"><img src="/images/gallery/main/old-logo.png" alt="" /><span><strong>The Old School Barbershop</strong><small>Kirkintilloch, Glasgow</small></span></div>
        <nav aria-label="Footer navigation">{navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div className="footer-details">
          <a href={phoneHref}>{phoneDisplay}</a>
          <a href={secondaryPhoneHref}>{secondaryPhoneDisplay}</a>
          <span>{address}</span>
        </div>
        <div className="footer-booking">
          <StarBorder
            as="a"
            className="button button-gold"
            href={freshaUrl}
            target="_blank"
            rel="noreferrer"
            color="#EAB308"
            trailColor="#EAB308"
            duration={5}
            trailLength={0.55}
            glow={0.5}
            stars={2}
            radius={15}
            thickness={1}
            theme="dark"
            backgroundColor="#B89A62"
            textColor="#111111"
            borderColor="#B89A62"
            hover="lap"
          >
            Book an Appointment
          </StarBorder>
        </div>
        <div className="footer-bottom"><span>© {currentYear} The Old School Barbershop</span><div><a href="https://www.instagram.com/theoldschoolbarbershopglasgow/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/theoldschoolglasgow" target="_blank" rel="noreferrer">Facebook</a></div></div>
      </footer>

      <a className="floating-call" href={phoneHref} aria-label="Call The Old School Barbershop"><Phone size={20} aria-hidden="true" /></a>

    </div>
  )
}

export default App
