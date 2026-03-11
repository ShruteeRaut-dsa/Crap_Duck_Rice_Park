import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef } from 'react'
import { Link } from 'react-router-dom'

const programs = [
  {
    id: 'pondy-fish',
    title: 'Pondy Fish',
    tags: ['Sustainable Fisheries', 'South Asia'],
    color: '#0d2233',
    accent: '#4ecdc4',
    stat: '12,000+',
    statLabel: 'Fishers Supported',
    desc: 'Reviving indigenous aquaculture through sustainable pond-fish ecosystems across coastal Odisha.',
    emoji: '🐟',
  },
  {
    id: 'guavas-acrerise',
    title: 'Guavas AcreRise',
    tags: ['Sustainable Agriculture', 'Latin America'],
    color: '#0d2214',
    accent: '#a8e063',
    stat: '8,400',
    statLabel: 'Acres Cultivated',
    desc: 'Transforming smallholder farming through agroforestry and market-linked guava cultivation.',
    emoji: '🌿',
  },
  {
    id: 'tassar-fashion',
    title: 'Tassar Fashion',
    tags: ['Sustainable Textiles', 'South Asia'],
    color: '#2a0d1a',
    accent: '#f7b731',
    stat: '3,200',
    statLabel: 'Weavers Empowered',
    desc: 'Preserving tribal silk heritage through fair-trade Tassar weaving collectives in Jharkhand.',
    emoji: '🧵',
  },
  {
    id: 'tribey-coffee',
    title: 'Tribey Coffee',
    tags: ['Agribusiness', 'Africa'],
    color: '#1a0d02',
    accent: '#e17055',
    stat: '5,600',
    statLabel: 'Growers Connected',
    desc: 'Linking indigenous coffee growers to global specialty markets through direct-trade networks.',
    emoji: '☕',
  },
]

function ProgramCard({ program, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/programs/${program.id}`}
        className="pc"
        style={{ '--cc': program.color, '--ca': program.accent }}
      >
        <div className="pc__glow" />
        <span className="pc__num">0{index + 1}</span>
        <div className="pc__emoji">{program.emoji}</div>

        <div className="pc__tags">
          {program.tags.map(t => <span key={t} className="pc__tag">{t}</span>)}
        </div>

        <div className="pc__body">
          <div className="pc__stat-row">
            <span className="pc__stat-val">{program.stat}</span>
            <span className="pc__stat-lbl">{program.statLabel}</span>
          </div>
          <div className="pc__rule" />
          <h3 className="pc__title">{program.title}</h3>
          <p className="pc__desc">{program.desc}</p>
          <div className="pc__cta">
            <span>Explore</span>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M2.5 7.5h10M8.5 3.5l4 4-4 4" stroke="currentColor" strokeWidth="1.4"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function ProgramsProjects() {
  const { ref: hRef, inView: hInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: pjRef, inView: pjInView } = useInView({ triggerOnce: true, threshold: 0.08 })
  const bgRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: bgRef, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <>
      {/* ═══════════════ PROGRAMS ═══════════════ */}
      <section className="pp-sec pp-sec--programs" id="programs">
        <div className="pp-wrap">
          <motion.div
            ref={hRef}
            className="pp-head"
            initial={{ opacity: 0, y: 28 }}
            animate={hInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65 }}
          >
            <div className="pp-eyebrow"><span className="pp-bar" />WHAT WE DO</div>
            <h2 className="pp-h2">PROGRAMS</h2>
            <p className="pp-lead">Four flagship initiatives driving livelihood transformation across South Asia and beyond.</p>
          </motion.div>

          <div className="pp-grid">
            {programs.map((p, i) => <ProgramCard key={p.id} program={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* ═══════════════ PROJECTS ═══════════════ */}
      <section className="pp-sec pp-sec--projects" ref={bgRef} id="projects">
        <motion.div className="pp-proj-bg" style={{ y: bgY }} />
        <div className="pp-wrap pp-proj-inner" ref={pjRef}>

          <div className="pp-proj-left">
            <motion.div
              className="pp-eyebrow pp-eyebrow--lt"
              initial={{ opacity: 0, x: -20 }}
              animate={pjInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="pp-bar" />IMPACT IN NUMBERS
            </motion.div>
            <motion.h2
              className="pp-h2 pp-h2--lt"
              initial={{ opacity: 0, y: 28 }}
              animate={pjInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              PROJECTS
            </motion.h2>
            <motion.p
              className="pp-proj-desc"
              initial={{ opacity: 0, y: 20 }}
              animate={pjInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              In 2024, Pantiss committed $5,230.75 million to sustainable agriculture and rural
              development in Odisha. Of this total, $3,150.20 million is expected to enhance farmer
              livelihoods and $2,080.55 million to improve market access and sustainability.
            </motion.p>
            <motion.div
              className="pp-proj-btns"
              initial={{ opacity: 0, y: 16 }}
              animate={pjInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.3 }}
            >
              <Link to="/projects" className="pp-btn pp-btn--solid">Overview</Link>
              <Link to="/projects" className="pp-btn pp-btn--ghost">Details →</Link>
            </motion.div>
          </div>

          <motion.div
            className="pp-stats"
            initial={{ opacity: 0, x: 40 }}
            animate={pjInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.22 }}
          >
            {[
              { v: '$5.2B', l: 'Total Committed' },
              { v: '29K+', l: 'Lives Impacted' },
              { v: '4',    l: 'Active Programs' },
              { v: '3',    l: 'Countries' },
            ].map(s => (
              <div key={s.l} className="pp-stat">
                <span className="pp-stat__v">{s.v}</span>
                <span className="pp-stat__l">{s.l}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

        .pp-wrap {
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 clamp(20px, 5vw, 80px);
          position: relative;
          z-index: 2;
        }

        /* ── Eyebrow ── */
        .pp-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.32em;
          color: #c0392b;
          margin-bottom: 10px;
        }
        .pp-eyebrow--lt { color: rgba(255,255,255,0.55); }
        .pp-bar {
          display: inline-block;
          width: 26px; height: 2px;
          background: currentColor;
          flex-shrink: 0;
        }

        /* ── Headings ── */
        .pp-h2 {
          font-family: 'Bebas Neue', var(--font-display, serif);
          font-size: clamp(48px, 7vw, 88px);
          font-weight: 400;
          letter-spacing: 0.07em;
          color: #0d0d0d;
          line-height: 0.92;
          margin-bottom: 16px;
        }
        .pp-h2--lt { color: white; }

        .pp-lead {
          font-size: 14px;
          color: #777;
          max-width: 440px;
          line-height: 1.7;
        }

        /* ── Programs section ── */
        .pp-sec--programs {
          background: #f6f5f3;
          padding: 96px 0 108px;
        }
        .pp-head { margin-bottom: 52px; }

        /* ── Grid ── */
        .pp-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        /* ── Card ── */
        .pc {
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          text-decoration: none;
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          min-height: 420px;
          background: var(--cc, #1a2a3a);
          padding: 22px 22px 22px;
          transition: transform 0.38s cubic-bezier(0.22,1,0.36,1),
                      box-shadow 0.38s cubic-bezier(0.22,1,0.36,1);
          box-shadow: 0 4px 20px rgba(0,0,0,0.16);
        }
        .pc:hover {
          transform: translateY(-10px) scale(1.015);
          box-shadow: 0 22px 52px rgba(0,0,0,0.26);
        }

        .pc__glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse at 15% 85%, rgba(255,255,255,0.07) 0%, transparent 55%),
            radial-gradient(ellipse at 85% 15%, var(--ca, white) 0%, transparent 50%);
          opacity: 0.22;
          transition: opacity 0.4s;
          pointer-events: none;
        }
        .pc:hover .pc__glow { opacity: 0.38; }

        .pc__num {
          position: absolute;
          top: 18px; right: 20px;
          font-family: monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.18);
        }

        .pc__emoji {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -58%);
          font-size: 72px;
          opacity: 0.1;
          pointer-events: none;
          transition: opacity 0.4s, transform 0.4s;
        }
        .pc:hover .pc__emoji {
          opacity: 0.2;
          transform: translate(-50%, -52%) scale(1.12);
        }

        .pc__tags {
          position: absolute;
          top: 18px; left: 18px;
          display: flex; gap: 5px; flex-wrap: wrap;
          z-index: 2;
        }
        .pc__tag {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.18);
          color: rgba(255,255,255,0.7);
          font-size: 9px; font-weight: 500;
          letter-spacing: 0.04em;
          padding: 3px 9px; border-radius: 20px;
          white-space: nowrap;
          backdrop-filter: blur(8px);
        }

        .pc__body { position: relative; z-index: 2; }

        .pc__stat-row {
          display: flex; align-items: baseline; gap: 8px;
          margin-bottom: 12px;
        }
        .pc__stat-val {
          font-family: 'Bebas Neue', monospace;
          font-size: 34px; font-weight: 400;
          color: var(--ca, white);
          letter-spacing: 0.04em; line-height: 1;
        }
        .pc__stat-lbl {
          font-size: 9.5px; text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.45);
        }

        .pc__rule {
          width: 28px; height: 1px;
          background: var(--ca, rgba(255,255,255,0.3));
          opacity: 0.5; margin-bottom: 12px;
        }

        .pc__title {
          font-family: var(--font-display, 'Playfair Display', serif);
          font-size: clamp(19px, 1.7vw, 24px);
          font-weight: 400; color: white; line-height: 1.2;
          margin-bottom: 10px;
        }

        .pc__desc {
          font-size: 11.5px; line-height: 1.65;
          color: rgba(255,255,255,0.5);
          margin-bottom: 16px;
          max-height: 0; overflow: hidden; opacity: 0;
          transition: max-height 0.4s ease, opacity 0.35s ease;
        }
        .pc:hover .pc__desc { max-height: 80px; opacity: 1; }

        .pc__cta {
          display: flex; align-items: center; gap: 7px;
          font-size: 10.5px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--ca, white);
          transition: gap 0.3s;
        }
        .pc:hover .pc__cta { gap: 12px; }

        /* ── Projects section ── */
        .pp-sec--projects {
          position: relative;
          padding: 100px 0 110px;
          overflow: hidden;
        }
        .pp-proj-bg {
          position: absolute;
          inset: -20%;
          background: linear-gradient(135deg, #c0392b 0%, #922b21 55%, #7b241c 100%);
          z-index: 0;
        }

        .pp-proj-inner {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 72px;
          align-items: center;
        }

        .pp-proj-desc {
          font-size: 14.5px; line-height: 1.82;
          color: rgba(255,255,255,0.78);
          max-width: 500px;
          margin-bottom: 38px;
        }

        .pp-proj-btns { display: flex; gap: 12px; flex-wrap: wrap; }

        .pp-btn {
          padding: 13px 30px;
          font-size: 10.5px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase;
          text-decoration: none; border-radius: 4px;
          display: inline-block;
          transition: all 0.28s ease;
        }
        .pp-btn--solid {
          background: white; color: #c0392b;
        }
        .pp-btn--solid:hover {
          background: #f5f5f5;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.22);
        }
        .pp-btn--ghost {
          border: 1.5px solid rgba(255,255,255,0.45);
          color: white; background: transparent;
        }
        .pp-btn--ghost:hover {
          background: rgba(255,255,255,0.1);
          border-color: white;
        }

        /* Stats */
        .pp-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.06);
        }
        .pp-stat {
          padding: 34px 28px;
          background: rgba(0,0,0,0.1);
          display: flex; flex-direction: column; gap: 7px;
          transition: background 0.3s;
        }
        .pp-stat:hover { background: rgba(0,0,0,0.22); }
        .pp-stat__v {
          font-family: 'Bebas Neue', serif;
          font-size: 52px; font-weight: 400;
          color: white; letter-spacing: 0.04em; line-height: 1;
        }
        .pp-stat__l {
          font-size: 9.5px; font-weight: 700;
          letter-spacing: 0.22em; text-transform: uppercase;
          color: rgba(255,255,255,0.45);
        }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .pp-grid { grid-template-columns: repeat(2, 1fr); }
          .pp-proj-inner { grid-template-columns: 1fr; gap: 48px; }
          .pp-stats { grid-template-columns: repeat(4, 1fr); }
        }
        @media (max-width: 680px) {
          .pp-grid { grid-template-columns: 1fr; }
          .pp-stats { grid-template-columns: repeat(2, 1fr); }
          .pp-stat { padding: 24px 20px; }
          .pp-stat__v { font-size: 38px; }
        }
      `}</style>
    </>
  )
}