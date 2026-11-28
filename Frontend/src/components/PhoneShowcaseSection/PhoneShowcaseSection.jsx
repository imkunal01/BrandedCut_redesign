import React, { useEffect, useMemo, useRef, useState } from 'react';
import './PhoneShowcaseSection.css';

const videos = [
  { 
    id: 1, 
    type: 'UGC', 
    tag: 'SCENOXIS', 
    title: "STANDARD VIDEO DOESN'T SELL LUXURY", 
    youtubeId: 'l2Sua5T6yHw'
  },
  { 
    id: 2, 
    type: 'ADS', 
    tag: 'SCENOXIS', 
    title: 'HIGH CONVERTING TIKTOK CREATIVES', 
    youtubeId: '2Vv-BfVoq4g' 
  },
  { 
    id: 3, 
    type: 'BRAND', 
    tag: 'SCENOXIS', 
    title: 'CINEMATIC BRAND STORYTELLING', 
    youtubeId: 'LXb3EKWsInQ' 
  },
];

const testimonials = [
  {
    id: 1,
    name: 'Farah Al-Eryani',
    handle: '@drsmile.nl',
    quote: 'The ad performance was outstanding. They moved fast, stayed focused, and delivered exactly what was needed.',
  },
  {
    id: 2,
    name: 'Annelise Falzer',
    handle: '@miracle.brand',
    quote: 'Communication and execution were top-tier. Every sprint had clear outcomes and measurable creative wins.',
  },
  {
    id: 3,
    name: 'Tiana Westwood',
    handle: '@sittingprettyhalohair',
    quote: 'They understand social trend velocity and still keep strategy sharp. Results felt intentional, not random.',
  },
  {
    id: 4,
    name: 'Alex Georgiades',
    handle: '@wiseaccount',
    quote: 'Rare mix of creative intuition and paid media clarity. Fast testing loop and strong conversion outcomes.',
  },
  {
    id: 5,
    name: 'Laurence Dochy',
    handle: '@loopearplugs',
    quote: 'They quickly understood the product and audience. The campaigns became more structured and scalable.',
  },
  {
    id: 6,
    name: 'Donna Ledwidge',
    handle: '@keyforher',
    quote: 'From concept to performance edits, the process was clean and collaborative. Great quality at speed.',
  },
];

const PhoneShowcaseSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => setActiveIndex((prev) => (prev > 0 ? prev - 1 : videos.length - 1));
  const handleNext = () => setActiveIndex((prev) => (prev < videos.length - 1 ? prev + 1 : 0));

  const activeVideo = videos[activeIndex];

  return (
    <section className="phone-showcase" aria-label="Mobile creative showcase">
      <div className="phone-showcase__container">
        <header className="phone-showcase__header">
          <h2>Move fast, test smarter, with data-backed creative and media execution</h2>
          <p>
            We combine strategy and paid media execution to ship high-performing creative across verticals.
          </p>
          <a className="phone-showcase__cta" href="/portfolio">View Portfolio</a>
        </header>

        <div className="single-phone-showcase">
          {/* Main Phone Wrapper */}
          <div className="single-phone-wrapper">
            <div className="single-phone-frame">
              {/* YouTube Iframe Embedded */}
              <iframe 
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${activeVideo.youtubeId}&controls=0&showinfo=0&rel=0&modestbranding=1`}
                title={activeVideo.title}
                allow="autoplay; encrypted-media"
                className="single-phone-video"
              />
              
              {/* Overlay UI matching reference */}
              <div className="phone-overlay-ui">
                <div className="phone-top-badge">{activeVideo.type}</div>

                <div className="phone-bottom-info">
                  <div className="phone-bottom-text">
                    <small>{activeVideo.tag}</small>
                    <h3>{activeVideo.title}</h3>
                  </div>
                  <button className="phone-link-btn" aria-label="Open link">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Slider Controls beneath phone */}
            <div className="phone-slider-controls">
              <button className="slider-btn" onClick={handlePrev} aria-label="Previous video">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <div className="slider-indicators">
                {videos.map((_, i) => (
                  <div key={i} className={`slider-dot ${i === activeIndex ? 'active' : ''}`} />
                ))}
              </div>
              <button className="slider-btn" onClick={handleNext} aria-label="Next video">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        </div>

        <section className="phone-showcase__testimonials" aria-label="Client testimonials">
          <h3>Trusted by 500+ leading performance brands</h3>

          <div className="phone-showcase__bento" role="list">
            {testimonials.map((testimonial) => (
              <article className="testimonial-tile" key={testimonial.id} role="listitem">
                <div className="testimonial-tile__top">
                  <div className="testimonial-tile__avatar" aria-hidden="true">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.handle}</span>
                  </div>
                </div>
                <p>{testimonial.quote}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};

export default PhoneShowcaseSection;
