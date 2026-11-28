import React from 'react';
import { motion } from 'framer-motion';
import './HeroSection.css';

/* ── Panel animation variants ────────────────────────── */
const panelVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ── Animated bento-grid dashboard ───────────────────── */
const BentoDashboard = () => (
  <motion.div
    className="hero-clean__dashboard"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
  >
    <div className="hero-clean__dashboard-top">
      <span /><span /><span />
    </div>
    <div className="hero-clean__dashboard-body">

      <motion.article
        className="hero-clean__panel hero-clean__panel--support"
        custom={0} variants={panelVariants}
        initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="hero-clean__avatars">
          <span className="avatar avatar--one" />
          <span className="avatar avatar--two" />
          <span className="avatar avatar--three" />
          <span className="avatar avatar--four" />
        </div>
        <h4>Personalized Support</h4>
        <p>Work with dedicated consultants who understand your business goals.</p>
      </motion.article>

      <motion.article
        className="hero-clean__panel hero-clean__panel--chat"
        custom={1} variants={panelVariants}
        initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="chat-bubble chat-bubble--strong">Hi, Daniel! Your design draft is ready.</div>
        <div className="chat-bubble">Want feedback before next step?</div>
        <div className="chat-dots"><span /><span /><span /></div>
        <h4>With You Every Step</h4>
        <p>We stay with you from first consultation to post-launch support.</p>
      </motion.article>

      <motion.article
        className="hero-clean__panel hero-clean__panel--impact"
        custom={2} variants={panelVariants}
        initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="impact-bars" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={`impact-${i}`} style={{ '--i': i }} />
          ))}
        </div>
        <h4>Measurable Impact</h4>
        <p>We track progress and show ROI at every stage for lasting growth.</p>
      </motion.article>

      <motion.article
        className="hero-clean__panel hero-clean__panel--future"
        custom={3} variants={panelVariants}
        initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="future-core" aria-hidden="true">
          <span className="core" />
          <span className="node n1" />
          <span className="node n2" />
          <span className="node n3" />
          <span className="node n4" />
        </div>
        <h4>Future-Ready Solutions</h4>
        <p>We design scalable systems that keep you competitive tomorrow.</p>
      </motion.article>

      <motion.article
        className="hero-clean__panel hero-clean__panel--timeline"
        custom={4} variants={panelVariants}
        initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="timeline-track" aria-hidden="true">
          <span style={{ '--x': '4%' }}>Brief approval</span>
          <span style={{ '--x': '25%' }}>Content plan</span>
          <span style={{ '--x': '42%' }}>Internal review</span>
          <span style={{ '--x': '58%' }}>Client feedback</span>
          <span style={{ '--x': '74%' }}>Asset export</span>
          <span style={{ '--x': '88%' }}>Launch setup</span>
        </div>
        <h4>Transparent Process</h4>
        <p>You always know what is happening with clear timelines and regular updates.</p>
      </motion.article>

    </div>
  </motion.div>
);

const HeroSection = () => {
  return (
    <section id="home" className="hero-split">
      {/* Subtle dot-grid grain */}
      <div className="hero-split__grain" aria-hidden="true" />

      <div className="hero-split__inner">
        {/* ── LEFT COLUMN ─────────────────────────────────── */}
        <div className="hero-split__left">
          <motion.div
            className="hero-split__badge"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="hero-split__badge-dot" />
            Limited Offer
          </motion.div>

          <motion.h1
            className="hero-split__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            Visuals<br />
            <span className="hero-split__title--accent">That Demand</span><br />
            Attention.
          </motion.h1>

          <motion.p
            className="hero-split__subtitle"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            Award-winning video editing and motion design for creators who
            refuse to be ignored. We don't just edit; we engineer engagement
            through cinematic storytelling.
          </motion.p>

          <motion.div
            className="hero-split__actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
          >
            <a href="/contact" className="hero-split__btn hero-split__btn--primary">
              Start Project
            </a>
            <a href="/portfolio" className="hero-split__btn hero-split__btn--ghost">
              View Showcase
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="hero-split__stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.42 }}
          >
            {[
              { value: '300+', label: 'Projects Delivered' },
              { value: '4K', label: 'Max Resolution' },
              { value: '48h', label: 'Avg Turnaround' },
            ].map(s => (
              <div key={s.label} className="hero-split__stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN — Showcase Image ─────────────────── */}
        <motion.div
          className="hero-split__right"
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.14 }}
        >
          {/* Floating offer badge outside the image, rotated */}
          <div className="hero-split__offer">
            <div className="hero-split__offer-top">
              <span className="hero-split__offer-dot" />
              <small>LIMITED OFFER</small>
            </div>
            <strong>CLAIM 1 FREE<br />TRIAL EDIT</strong>
          </div>

          <a href="/portfolio" className="hero-split__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2000&auto=format&fit=crop"
              alt="Cinematic video editing showcase"
              className="hero-split__image"
            />
            {/* Play Button Overlay */}
            <div className="hero-split__play-overlay">
              <div className="hero-split__play-btn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            {/* Top Right Recording Status Overlay */}
            <div className="hero-split__rec-status">
              <div className="rec-top-row">REC</div>
              <div className="rec-bottom-row">
                <span className="rec-dot" />
                <div className="rec-info">
                  <small>RENDERING_STATUS</small>
                  <span>4K • ProRes 4444</span>
                </div>
              </div>
            </div>
            {/* Bottom label overlay */}
            <div className="hero-split__image-overlay">
              <div className="hero-split__showreel-line">
                <div className="showreel-line" />
                <span className="showreel-tag">SHOWREEL '26</span>
              </div>
              <h3>CINEMATIC CUTS</h3>
              <div className="hero-split__image-meta">
                <span><small>FORMAT</small>9:16 / 16:9</span>
                <div className="hero-split__meta-divider" />
                <span><small>GRADING</small>REC.709</span>
              </div>
            </div>
          </a>
        </motion.div>
      </div>

      {/* ── Animated bento grid ── */}
      <BentoDashboard />
    </section>
  );
};

export default HeroSection;
