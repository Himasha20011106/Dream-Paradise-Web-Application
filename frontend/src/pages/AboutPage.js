import React from 'react';
import { Link } from 'react-router-dom';
import AboutImage from '../img/aboutus.jpg';
import './AboutPage.css';

function AboutPage() {
  return (
    <main className="about-page">
      <header className="about-nav">
        <Link className="about-brand" to="/">
          <span className="about-brand-mark">DP</span>
          <span>DreamParadise</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link to="/">Home</Link>
          <a href="/#Services">Services</a>
          <a href="/#Gallery">Gallery</a>
          <a href="/#Contactus">Contact</a>
        </nav>
        <Link className="about-book-link" to="/#Contactus">Plan your event</Link>
      </header>

      <section className="about-hero">
        <img src={AboutImage} alt="A beautifully arranged DreamParadise event space" />
        <div className="about-hero-shade" />
        <div className="about-hero-copy">
          <p className="about-eyebrow">A PLACE FOR YOUR BEST DAYS</p>
          <h1>Made for moments<br />that stay with you.</h1>
          <p>Thoughtful hospitality, beautiful spaces, and a team that cares about every detail.</p>
          <a className="about-hero-cta" href="/#Contactus">Let’s plan something special <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-label">
          <span>OUR STORY</span>
          <i />
        </div>
        <div className="about-story-content">
          <h2>Every gathering deserves a little magic.</h2>
          <p>
            DreamParadise is a welcoming setting for the celebrations that bring people together.
            From intimate family gatherings to once-in-a-lifetime weddings and corporate occasions,
            our team is here to make the planning feel easy and the day feel entirely yours.
          </p>
          <p>
            We believe the best events are built around people. That means listening closely,
            caring for the little details, and creating a space where you can be fully present
            with the people who matter most.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div>
          <span>01</span>
          <h3>Made personal</h3>
          <p>Your vision leads every conversation, from the first idea to the final toast.</p>
        </div>
        <div>
          <span>02</span>
          <h3>Beautifully considered</h3>
          <p>Flexible spaces and thoughtful details make room for celebrations of every kind.</p>
        </div>
        <div>
          <span>03</span>
          <h3>Here for you</h3>
          <p>A warm, attentive team helps the day unfold just as it should.</p>
        </div>
      </section>

      <footer className="about-footer">
        <Link className="about-brand" to="/">
          <span className="about-brand-mark">DP</span>
          <span>DreamParadise</span>
        </Link>
        <p>Make room for a little more celebration.</p>
        <Link to="/">Back to home <span aria-hidden="true">→</span></Link>
      </footer>
    </main>
  );
}

export default AboutPage;
