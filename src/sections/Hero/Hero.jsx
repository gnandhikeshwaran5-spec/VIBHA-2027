import Decor from '../../components/Decor/Decor.jsx';
import logo from '../../assets/images/logos/vibha-logo.png';
import { heroSessions } from '../../data/sessions.js';
import { useHeroAnimation } from '../../hooks/useHeroAnimation.js';
import CardDeck from './CardDeck.jsx';
import Countdown from './Countdown.jsx';
import HeroFacts from './HeroFacts.jsx';
import './Hero.css';

export default function Hero({ onOpenSession }) {
  const heroRef = useHeroAnimation();

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-stage has-decor">
        <div className="hero-intro">
          <p className="hero-eyebrow">Erode’s biggest startup &amp; innovation conclave</p>
          <img
            className="hero-logo"
            src={logo}
            width="1080"
            height="247"
            alt="VIBHA’27 Startup Conclave — Innovate today, Lead tomorrow"
          />
          <h1 className="visually-hidden">VIBHA’27 — A Startup Conclave</h1>
          <p className="hero-where">
            <time dateTime="2027-01-28">28<sup>th</sup></time> &amp;{' '}
            <time dateTime="2027-01-29">29<sup>th</sup> January 2027</time>
            <br />
            VCET campus, Thindal, Erode
          </p>
          <HeroFacts />
        </div>
        <div className="hero-programme">
          <CardDeck sessions={heroSessions} onOpenSession={onOpenSession} />
          <div className="hero-actions">
            <Countdown />
            <div className="hero-links">
              <a href="#agenda" className="button">
                View Agenda
              </a>
              <a href="#overview" className="text-link">
                About the Conclave
              </a>
            </div>
          </div>
        </div>
        <Decor name="hero" />
      </div>
    </section>
  );
}
