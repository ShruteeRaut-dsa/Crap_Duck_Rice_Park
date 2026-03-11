import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const programData = {
  'pondy-fish': {
    title: 'Pondy Fish',
    subtitle: 'Sustainable Fisheries • South Asia',
    color: '#0d2233',
    accent: '#4ecdc4',
    emoji: '🐟',
    hero: 'Reviving the waters, one pond at a time.',
    overview: `Pondy Fish is Pantiss's flagship aquaculture initiative, working with over 12,000 fishing families across coastal and inland Odisha. The program restores indigenous pond-fish ecosystems using traditional ecological knowledge combined with modern sustainable aquaculture practices.`,
    impact: [
      { v: '12,000+', l: 'Fishers Supported' },
      { v: '340',     l: 'Ponds Restored' },
      { v: '₹2.4Cr',  l: 'Annual Income Generated' },
      { v: '18',      l: 'Districts Covered' },
    ],
    approach: [
      { title: 'Ecosystem Restoration', desc: 'Rehabilitating degraded pond ecosystems using indigenous species and organic inputs.' },
      { title: 'Market Linkage', desc: 'Connecting fishers directly to urban markets, eliminating exploitative middlemen.' },
      { title: 'Capacity Building', desc: 'Training in sustainable harvesting, water quality management, and record keeping.' },
      { title: 'Women Leadership', desc: '60% of pond management committees are led by women from fishing communities.' },
    ],
  },
  'guavas-acrerise': {
    title: 'Guavas AcreRise',
    subtitle: 'Sustainable Agriculture • Latin America',
    color: '#0d2214',
    accent: '#a8e063',
    emoji: '🌿',
    hero: 'Growing abundance from the ground up.',
    overview: `AcreRise transforms smallholder guava farming through integrated agroforestry systems. Working across 8,400 acres in partnership with 2,100 farmer families, the program creates climate-resilient food systems that restore biodiversity while improving livelihoods.`,
    impact: [
      { v: '8,400',   l: 'Acres Cultivated' },
      { v: '2,100',   l: 'Farmer Families' },
      { v: '3.2x',    l: 'Yield Increase' },
      { v: '28',      l: 'Agroforest Species' },
    ],
    approach: [
      { title: 'Agroforestry Design', desc: 'Multi-layer food forests combining guava with nitrogen-fixing trees and ground crops.' },
      { title: 'Organic Certification', desc: 'Supporting farmers through the certification process to access premium organic markets.' },
      { title: 'Water Conservation', desc: 'Rainwater harvesting and drip irrigation to reduce dependency on erratic rainfall.' },
      { title: 'Farmer Cooperatives', desc: 'Collective bargaining power through legally registered producer cooperatives.' },
    ],
  },
  'tassar-fashion': {
    title: 'Tassar Fashion',
    subtitle: 'Sustainable Textiles • South Asia',
    color: '#2a0d1a',
    accent: '#f7b731',
    emoji: '🧵',
    hero: 'Where tribal heritage meets conscious fashion.',
    overview: `Tassar Fashion preserves the 2,000-year-old tradition of Tassar silk weaving among tribal communities in Jharkhand. The program supports 3,200 weavers through design training, fair-trade certification, and direct connections to ethical fashion brands globally.`,
    impact: [
      { v: '3,200',  l: 'Weavers Empowered' },
      { v: '92',     l: 'Weaving Collectives' },
      { v: '₹4.1Cr', l: 'Annual Revenue' },
      { v: '14',     l: 'Global Brand Partners' },
    ],
    approach: [
      { title: 'Heritage Preservation', desc: 'Documenting and reviving rare weave patterns on the verge of extinction.' },
      { title: 'Fair Trade Certification', desc: 'End-to-end traceability from cocoon to garment with verified fair wages.' },
      { title: 'Design Collaboration', desc: 'Partnerships with NIFT designers to create market-relevant contemporary collections.' },
      { title: 'Digital Marketplace', desc: 'Direct-to-consumer online store giving weavers 80% of the final sale price.' },
    ],
  },
  'tribey-coffee': {
    title: 'Tribey Coffee',
    subtitle: 'Agribusiness • Africa',
    color: '#1a0d02',
    accent: '#e17055',
    emoji: '☕',
    hero: 'From forest to cup — with dignity.',
    overview: `Tribey Coffee connects 5,600 indigenous coffee growers across East Africa to global specialty markets through direct-trade networks. The program eliminates commodity pricing traps, invests in processing infrastructure, and builds long-term buyer relationships based on quality and transparency.`,
    impact: [
      { v: '5,600',  l: 'Growers Connected' },
      { v: '3.8x',   l: 'Price Premium Over Commodity' },
      { v: '220T',   l: 'Specialty Coffee Exported' },
      { v: '6',      l: 'Countries of Operation' },
    ],
    approach: [
      { title: 'Direct Trade Network', desc: 'Building relationships between growers and specialty roasters, cutting out commodity brokers.' },
      { title: 'Quality Traceability', desc: 'Lot-level traceability using QR codes linking each bag to the farm and farmer.' },
      { title: 'Wet Mill Infrastructure', desc: 'Co-investment in wet processing mills owned and operated by farmer cooperatives.' },
      { title: 'Climate Adaptation', desc: 'Shade-growing techniques and drought-resistant varieties for climate resilience.' },
    ],
  },
}

export default function ProgramPage() {
  const { id } = useParams()
  const p = programData[id]

  const { ref: heroRef, inView: heroIn } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: impRef, inView: impIn }   = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: appRef, inView: appIn }   = useInView({ triggerOnce: true, threshold: 0.1 })

  if (!p) return (
    <div style={{ padding: '120px 40px', textAlign: 'center' }}>
      <h2>Program not found</h2>
      <Link to="/">← Back to Home</Link>
    </div>
  )

  return (
    <div className="pg-root" style={{ '--pc': p.color, '--pa': p.accent }}>

      {/* ── HERO ── */}
      <section className="pg-hero" ref={heroRef}>
        <div className="pg-hero__bg" />
        <div className="pg-wrap">
          <motion.div
            initial={{ opacity: 0 }}
            animate={heroIn ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Link to="/#programs" className="pg-back">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13 8H3M7 12L3 8l4-4" stroke="currentColor" strokeWidth="1.4"
                  strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              All Programs
            </Link>
          </motion.div>

          <div className="pg-hero__inner">
            <motion.div
              className="pg-hero__left"
              initial={{ opacity: 0, y: 40 }}
              animate={heroIn ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.1 }}
            >
              <div className="pg-eyebrow">{p.subtitle}</div>
              <h1 className="pg-h1">{p.title}</h1>
              <p className="pg-hero__tagline">"{p.hero}"</p>
              <p className="pg-hero__overview">{p.overview}</p>
              <a href="#approach" className="pg-cta">
                See Our Approach
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 2v10M3 8l4 4 4-4" stroke="currentColor" strokeWidth="1.4"
                    strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </motion.div>

            <motion.div
              className="pg-hero__emoji-block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={heroIn ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.75, delay: 0.22 }}
            >
              <div className="pg-hero__emoji">{p.emoji}</div>
              <div className="pg-hero__ring pg-hero__ring--1" />
              <div className="pg-hero__ring pg-hero__ring--2" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── IMPACT STATS ── */}
      <section className="pg-impact" ref={impRef}>
        <div className="pg-wrap">
          <motion.div
            className="pg-eyebrow pg-eyebrow--dk"
            initial={{ opacity: 0, x: -16 }}
            animate={impIn ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <span className="pg-bar" />OUR IMPACT
          </motion.div>
          <div className="pg-impact__grid">
            {p.impact.map((s, i) => (
              <motion.div
                key={s.l}
                className="pg-istat"
                initial={{ opacity: 0, y: 30 }}
                animate={impIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <span className="pg-istat__v">{s.v}</span>
                <span className="pg-istat__l">{s.l}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPROACH ── */}
      <section className="pg-approach" id="approach" ref={appRef}>
        <div className="pg-wrap">
          <motion.div
            className="pg-eyebrow pg-eyebrow--lt"
            initial={{ opacity: 0, x: -16 }}
            animate={appIn ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <span className="pg-bar" />HOW WE WORK
          </motion.div>
          <motion.h2
            className="pg-h2"
            initial={{ opacity: 0, y: 24 }}
            animate={appIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            OUR APPROACH
          </motion.h2>
          <div className="pg-approach__grid">
            {p.approach.map((a, i) => (
              <motion.div
                key={a.title}
                className="pg-acard"
                initial={{ opacity: 0, y: 32 }}
                animate={appIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              >
                <span className="pg-acard__num">0{i + 1}</span>
                <h3 className="pg-acard__title">{a.title}</h3>
                <p className="pg-acard__desc">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OTHER PROGRAMS ── */}
      <section className="pg-more">
        <div className="pg-wrap">
          <div className="pg-more__head">
            <span className="pg-eyebrow pg-eyebrow--dk"><span className="pg-bar"/>MORE PROGRAMS</span>
          </div>
          <div className="pg-more__grid">
            {Object.entries(programData)
              .filter(([k]) => k !== id)
              .slice(0, 3)
              .map(([k, q]) => (
                <Link key={k} to={`/programs/${k}`} className="pg-mcard"
                  style={{ '--mc': q.color, '--ma': q.accent }}>
                  <span className="pg-mcard__emoji">{q.emoji}</span>
                  <div>
                    <p className="pg-mcard__sub">{q.subtitle.split('•')[0].trim()}</p>
                    <h4 className="pg-mcard__title">{q.title}</h4>
                  </div>
                  <svg className="pg-mcard__arr" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5"
                      strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

        .pg-root { --pc: #1a2a3a; --pa: #4ecdc4; }

        .pg-wrap {
          max-width: 1300px; margin: 0 auto;
          padding: 0 clamp(24px, 5vw, 88px);
          position: relative; z-index: 2;
        }

        .pg-back {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: rgba(255,255,255,0.55);
          text-decoration: none; margin-bottom: 56px;
          transition: color 0.25s;
          padding-top: 110px;
        }
        .pg-back:hover { color: rgba(255,255,255,0.9); }

        /* ── Eyebrow ── */
        .pg-eyebrow {
          display: flex; align-items: center; gap: 10px;
          font-size: 9.5px; font-weight: 700;
          letter-spacing: 0.3em;
          color: var(--pa, #4ecdc4);
          margin-bottom: 12px;
        }
        .pg-eyebrow--dk { color: #c0392b; }
        .pg-eyebrow--lt { color: rgba(255,255,255,0.55); }
        .pg-bar {
          display: inline-block; width: 26px; height: 2px;
          background: currentColor; flex-shrink: 0;
        }

        /* ── Hero ── */
        .pg-hero {
          position: relative; overflow: hidden;
          padding-bottom: 100px;
          background: var(--pc, #0d2233);
        }
        .pg-hero__bg {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse at 80% 20%, var(--pa, #4ecdc4) 0%, transparent 45%),
            radial-gradient(ellipse at 10% 90%, rgba(255,255,255,0.04) 0%, transparent 50%);
          opacity: 0.18; pointer-events: none;
        }
        .pg-hero__inner {
          display: grid; grid-template-columns: 1fr auto;
          gap: 60px; align-items: center;
        }
        .pg-h1 {
          font-family: 'Bebas Neue', var(--font-display, serif);
          font-size: clamp(56px, 9vw, 120px);
          font-weight: 400; letter-spacing: 0.06em;
          color: white; line-height: 0.9;
          margin-bottom: 22px;
        }
        .pg-hero__tagline {
          font-family: var(--font-display, 'Playfair Display', serif);
          font-size: clamp(16px, 1.8vw, 22px);
          font-style: italic; font-weight: 300;
          color: var(--pa, #4ecdc4);
          margin-bottom: 24px; line-height: 1.4;
        }
        .pg-hero__overview {
          font-size: 15px; line-height: 1.8;
          color: rgba(255,255,255,0.65);
          max-width: 560px; margin-bottom: 36px;
        }
        .pg-cta {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 13px 28px;
          background: var(--pa, #4ecdc4);
          color: var(--pc, #0d2233);
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.16em; text-transform: uppercase;
          text-decoration: none; border-radius: 4px;
          transition: opacity 0.25s, transform 0.25s;
        }
        .pg-cta:hover { opacity: 0.88; transform: translateY(-2px); }

        .pg-hero__emoji-block {
          position: relative; width: 240px; height: 240px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .pg-hero__emoji {
          font-size: 100px; position: relative; z-index: 2;
          filter: drop-shadow(0 0 40px var(--pa, #4ecdc4));
        }
        .pg-hero__ring {
          position: absolute; border-radius: 50%;
          border: 1px solid var(--pa, #4ecdc4);
          opacity: 0.2;
          animation: pgRing 4s ease-in-out infinite;
        }
        .pg-hero__ring--1 { width: 180px; height: 180px; animation-delay: 0s; }
        .pg-hero__ring--2 { width: 240px; height: 240px; animation-delay: 0.8s; }
        @keyframes pgRing {
          0%,100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(1.06); opacity: 0.35; }
        }

        /* ── Impact ── */
        .pg-impact {
          background: #f6f5f3;
          padding: 80px 0;
        }
        .pg-impact__grid {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 2px; margin-top: 32px;
          border-radius: 16px; overflow: hidden;
          border: 1px solid #e8e5e0;
        }
        .pg-istat {
          padding: 36px 28px; background: white;
          display: flex; flex-direction: column; gap: 8px;
          transition: background 0.25s;
        }
        .pg-istat:hover { background: #fafaf8; }
        .pg-istat__v {
          font-family: 'Bebas Neue', serif;
          font-size: 52px; font-weight: 400;
          color: #c0392b; letter-spacing: 0.04em; line-height: 1;
        }
        .pg-istat__l {
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.22em; text-transform: uppercase;
          color: #999;
        }

        /* ── Approach ── */
        .pg-approach {
          background: var(--pc, #0d2233);
          padding: 96px 0 108px;
        }
        .pg-h2 {
          font-family: 'Bebas Neue', serif;
          font-size: clamp(42px, 6vw, 72px);
          font-weight: 400; letter-spacing: 0.07em;
          color: white; line-height: 0.92;
          margin-bottom: 52px;
        }
        .pg-approach__grid {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        .pg-acard {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px; padding: 32px 28px;
          transition: background 0.3s, border-color 0.3s;
        }
        .pg-acard:hover {
          background: rgba(255,255,255,0.09);
          border-color: rgba(255,255,255,0.15);
        }
        .pg-acard__num {
          font-family: monospace; font-size: 11px;
          font-weight: 700; letter-spacing: 0.1em;
          color: var(--pa, #4ecdc4); opacity: 0.7;
          display: block; margin-bottom: 14px;
        }
        .pg-acard__title {
          font-family: var(--font-display, 'Playfair Display', serif);
          font-size: 20px; font-weight: 400;
          color: white; margin-bottom: 12px;
        }
        .pg-acard__desc {
          font-size: 13px; line-height: 1.7;
          color: rgba(255,255,255,0.55);
        }

        /* ── More programs ── */
        .pg-more { background: #f6f5f3; padding: 72px 0 80px; }
        .pg-more__head { margin-bottom: 32px; }
        .pg-more__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .pg-mcard {
          display: flex; align-items: center; gap: 18px;
          background: var(--mc, #1a2a3a);
          border-radius: 14px; padding: 24px 22px;
          text-decoration: none;
          transition: transform 0.3s, box-shadow 0.3s;
          box-shadow: 0 2px 14px rgba(0,0,0,0.12);
        }
        .pg-mcard:hover { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(0,0,0,0.2); }
        .pg-mcard__emoji { font-size: 36px; flex-shrink: 0; }
        .pg-mcard__sub {
          font-size: 9.5px; font-weight: 600;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--ma, rgba(255,255,255,0.5));
          margin-bottom: 5px;
        }
        .pg-mcard__title {
          font-family: var(--font-display, serif);
          font-size: 18px; font-weight: 400; color: white;
        }
        .pg-mcard__arr {
          margin-left: auto; color: var(--ma, rgba(255,255,255,0.4));
          flex-shrink: 0; opacity: 0;
          transition: opacity 0.3s;
        }
        .pg-mcard:hover .pg-mcard__arr { opacity: 1; }

        /* ── Responsive ── */
        @media (max-width: 900px) {
          .pg-hero__inner { grid-template-columns: 1fr; }
          .pg-hero__emoji-block { display: none; }
          .pg-impact__grid { grid-template-columns: repeat(2, 1fr); }
          .pg-approach__grid { grid-template-columns: 1fr; }
          .pg-more__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}