import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const seasons = [
  {
    id: 'summer',
    name: 'Summer',
    months: 'March – May',
    tagline: 'Golden fields, clear skies',
    sky: 'linear-gradient(180deg, #f57f17 0%, #ff8f00 30%, #ffc107 70%, #fff9c4 100%)',
    water: '#0288d1',
    description: 'The pond is crystal clear in pre-monsoon heat. Carp are most active near the surface at dawn. Mangoes bloom on the garden edge, and paddy fields lie fallow in golden earth.',
    highlights: ['Sunrise carp fishing', 'Mango harvest festival', 'Clear water coracle rides', 'Bird nesting season'],
    temp: '28–42°C',
    waterLevel: 'Low — perfect visibility',
    icon: '☀️',
  },
  {
    id: 'monsoon',
    name: 'Monsoon',
    months: 'June – September',
    tagline: 'The land comes alive',
    sky: 'linear-gradient(180deg, #37474f 0%, #546e7a 30%, #78909c 70%, #b0bec5 100%)',
    water: '#1565c0',
    description: 'The most dramatic season. Monsoon rains flood the paddies and rice planting begins in earnest. The whole community works together in the fields. Ducks are everywhere.',
    highlights: ['Rice planting festival', 'Monsoon photography', 'Full duck flock activity', 'Storm sky watching'],
    temp: '24–32°C',
    waterLevel: 'High — overflowing vitality',
    icon: '🌧️',
  },
  {
    id: 'autumn',
    name: 'Autumn',
    months: 'October – November',
    tagline: 'Harvest gold',
    sky: 'linear-gradient(180deg, #1565c0 0%, #1976d2 30%, #42a5f5 60%, #e3f2fd 100%)',
    water: '#0277bd',
    description: 'The most beautiful season. Rice ripens to gold in the cool air. Migratory birds arrive in flocks. The harvest festival brings music, food, and gratitude to the entire park.',
    highlights: ['Rice harvest festival', 'Migratory birds peak', 'Golden field photography', 'Traditional food fair'],
    temp: '20–30°C',
    waterLevel: 'Medium — ideal for boats',
    icon: '🍂',
  },
  {
    id: 'winter',
    name: 'Winter',
    months: 'December – February',
    tagline: 'Misty mornings, still waters',
    sky: 'linear-gradient(180deg, #0d47a1 0%, #1976d2 30%, #64b5f6 60%, #e3f2fd 100%)',
    water: '#01579b',
    description: 'Cool mornings bring mist over the pond. Hundreds of migratory ducks and birds make this a paradise for birdwatchers. The winter sun turns rice straw to spun gold.',
    highlights: ['Peak bird watching', 'Misty morning coracle', 'Winter fish harvest', 'Campfire evenings'],
    temp: '12–22°C',
    waterLevel: 'Calm — mirror-like surface',
    icon: '❄️',
  },
]

export default function SeasonsSection() {
  const [active, setActive] = useState(2) // Autumn default — most beautiful
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const current = seasons[active]

  return (
    <section className="seasons" ref={ref}>
      {/* Animated sky background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          className="seasons__sky"
          style={{ background: current.sky }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
        />
      </AnimatePresence>

      <div className="container">
        <motion.div
          className="seasons__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <div className="section-label" style={{ color: 'rgba(255,255,255,0.6)' }}>
            <span style={{ background: 'rgba(255,255,255,0.4)', display: 'block', width: 32, height: 1 }} />
            Seasonal Guide
          </div>
          <h2 className="display-heading" style={{ color: 'white' }}>
            Every Season, <em style={{ color: 'var(--accent-gold)' }}>A New Magic</em>
          </h2>
        </motion.div>

        {/* Season selector */}
        <div className="seasons__tabs">
          {seasons.map((s, i) => (
            <motion.button
              key={s.id}
              className={`seasons__tab ${active === i ? 'active' : ''}`}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i + 0.3 }}
            >
              <span className="seasons__tab-icon">{s.icon}</span>
              <span className="seasons__tab-name">{s.name}</span>
              <span className="seasons__tab-months">{s.months}</span>
            </motion.button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="seasons__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <div className="seasons__main">
              <p className="seasons__tagline">{current.tagline}</p>
              <p className="seasons__desc">{current.description}</p>
              <div className="seasons__info">
                <div className="seasons__info-item">
                  <span>🌡</span>
                  <div>
                    <div className="seasons__info-label">Temperature</div>
                    <div className="seasons__info-val">{current.temp}</div>
                  </div>
                </div>
                <div className="seasons__info-item">
                  <span>💧</span>
                  <div>
                    <div className="seasons__info-label">Water level</div>
                    <div className="seasons__info-val">{current.waterLevel}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="seasons__highlights-grid">
              {current.highlights.map((h, i) => (
                <motion.div
                  key={h}
                  className="seasons__highlight-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                >
                  {h}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        .seasons {
          position: relative;
          padding: var(--section-pad) 0;
          overflow: hidden;
          min-height: 80vh;
        }
        .seasons__sky {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .seasons__sky::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.28);
        }
        .seasons > .container { position: relative; z-index: 1; }
        .seasons__header { margin-bottom: 50px; }
        .seasons__tabs {
          display: flex;
          gap: 12px;
          margin-bottom: 60px;
          flex-wrap: wrap;
        }
        .seasons__tab {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 18px 28px;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.15);
          color: rgba(255,255,255,0.65);
          font-family: var(--font-body);
          cursor: none;
          transition: all 0.35s var(--ease-cinematic);
          min-width: 140px;
        }
        .seasons__tab:hover { background: rgba(255,255,255,0.18); color: white; }
        .seasons__tab.active {
          background: rgba(255,255,255,0.2);
          border-color: white;
          color: white;
        }
        .seasons__tab-icon { font-size: 24px; }
        .seasons__tab-name {
          font-family: var(--font-display);
          font-size: 16px;
          font-weight: 400;
        }
        .seasons__tab-months {
          font-size: 9px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          opacity: 0.6;
        }
        .seasons__content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }
        .seasons__tagline {
          font-family: var(--font-display);
          font-size: 24px;
          font-style: italic;
          color: var(--accent-gold);
          margin-bottom: 16px;
        }
        .seasons__desc {
          font-size: 15px;
          line-height: 1.8;
          color: rgba(255,255,255,0.75);
          margin-bottom: 36px;
        }
        .seasons__info {
          display: flex;
          gap: 32px;
        }
        .seasons__info-item {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          font-size: 16px;
        }
        .seasons__info-label {
          font-size: 9px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          margin-bottom: 4px;
        }
        .seasons__info-val {
          font-size: 13px;
          color: rgba(255,255,255,0.85);
        }
        .seasons__highlights-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .seasons__highlight-card {
          padding: 20px 22px;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.12);
          font-size: 13px;
          color: rgba(255,255,255,0.8);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: background 0.3s;
        }
        .seasons__highlight-card:hover {
          background: rgba(255,255,255,0.16);
        }
        @media (max-width: 900px) {
          .seasons__content { grid-template-columns: 1fr; }
          .seasons__tabs { justify-content: center; }
        }
      `}</style>
    </section>
  )
}