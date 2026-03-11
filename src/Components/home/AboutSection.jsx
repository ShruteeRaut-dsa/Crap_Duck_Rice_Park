import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'

const stats = [
  { value: 40, suffix: '+', label: 'Carp Species', sub: 'in the living pond' },
  { value: 18, suffix: '', label: 'Duck Varieties', sub: 'native & migratory' },
  { value: 3, suffix: 'k+', label: 'Rice Varieties', sub: 'cultivated annually' },
  { value: 150, suffix: '+', label: 'Families', sub: 'livelihood supported' },
]

function StatItem({ value, suffix, label, sub, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })
  return (
    <motion.div
      ref={ref}
      className="about__stat"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
    >
      <div className="about__stat-number">
        {inView ? <CountUp end={value} duration={2.5} delay={delay} /> : '0'}
        <span>{suffix}</span>
      </div>
      <div className="about__stat-label">{label}</div>
      <div className="about__stat-sub">{sub}</div>
    </motion.div>
  )
}

export default function AboutSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [-60, 60])
  const textX = useTransform(scrollYProgress, [0, 1], [-20, 20])

  const { ref: headingRef, inView: headingInView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section className="about" id="about" ref={sectionRef}>
      {/* Ambient water top transition */}
      <div className="about__sky-transition" />

      <div className="container">
        {/* Section intro */}
        <motion.div
          ref={headingRef}
          className="about__intro"
          initial={{ opacity: 0, y: 50 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="section-label">About the Park</div>
          <h2 className="display-heading about__heading">
            Where <em>Nature</em> &amp; Livelihood<br />Find Perfect Harmony
          </h2>
          <div className="divider" />
          <p className="about__lead">
            Carp, Duck & Rice Livelihood Park is a <strong>cinematic eco-sanctuary</strong> nestled in the heartland of Odisha — a living experiment in integrated farming, conservation, and community sustenance.
          </p>
        </motion.div>

        {/* Main content split */}
        <div className="about__grid">
          {/* Image side */}
          <div className="about__image-col">
            <motion.div
              className="about__image-frame"
              style={{ y: imgY }}
              initial={{ opacity: 0, x: -60 }}
              animate={headingInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.3 }}
            >
              {/* SVG illustration of the park aerial view */}
              <svg viewBox="0 0 520 680" fill="none" xmlns="http://www.w3.org/2000/svg" className="about__illustration">
                <defs>
                  <linearGradient id="pondGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#29b6f6"/>
                    <stop offset="100%" stopColor="#0277bd"/>
                  </linearGradient>
                  <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#fff9c4" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="transparent"/>
                  </radialGradient>
                </defs>

                {/* Background sky */}
                <rect width="520" height="680" fill="#e3f2fd"/>
                <rect width="520" height="680" fill="url(#glow)"/>

                {/* Water body */}
                <ellipse cx="260" cy="340" rx="200" ry="160" fill="url(#pondGrad)" opacity="0.9"/>
                {/* Water shimmer */}
                {[300,320,340,360,380].map((y,i) => (
                  <line key={i} x1={80+i*10} y1={y} x2={380-i*8} y2={y} stroke="white" strokeWidth="0.8" opacity={0.12+i*0.04} strokeDasharray="10 20"/>
                ))}

                {/* Rice terraces */}
                {[0,1,2].map(row => (
                  <g key={row}>
                    {[60, 120, 180, 240].map((x, i) => (
                      <rect key={i} x={20 + x} y={80 + row * 60} width={50} height={45} rx={2} fill={row === 0 ? '#66bb6a' : row === 1 ? '#4caf50' : '#388e3c'} opacity={0.85 - row * 0.1}/>
                    ))}
                    {[300, 360, 420].map((x, i) => (
                      <rect key={i} x={x} y={80 + row * 60} width={50} height={45} rx={2} fill={row === 0 ? '#81c784' : '#66bb6a'} opacity={0.8 - row * 0.08}/>
                    ))}
                  </g>
                ))}

                {/* Paths between fields */}
                <path d="M260 80 L260 180" stroke="#d7ccc8" strokeWidth="8" strokeLinecap="round"/>
                <path d="M20 125 L500 125" stroke="#d7ccc8" strokeWidth="6" strokeLinecap="round"/>
                <path d="M20 185 L500 185" stroke="#d7ccc8" strokeWidth="4" strokeLinecap="round"/>

                {/* Pond fish */}
                {[[220,320],[280,350],[310,300],[250,370],[300,380]].map(([cx,cy],i)=>(
                  <g key={i}>
                    <ellipse cx={cx} cy={cy} rx={12} ry={5} fill={['#ef5350','#ff8f00','#ffd54f','#ef5350','#ff8f00'][i]} opacity={0.9}/>
                  </g>
                ))}

                {/* Ducks */}
                {[[180,340],[240,360],[290,330]].map(([cx,cy],i)=>(
                  <g key={i}>
                    <ellipse cx={cx} cy={cy} rx={10} ry={6} fill="white" opacity={0.95}/>
                    <ellipse cx={cx+8} cy={cy-3} rx={6} ry={5} fill="white"/>
                    <ellipse cx={cx+13} cy={cy-4} rx={4} ry={3} fill="#795548"/>
                    <ellipse cx={cx+17} cy={cy-3} rx={3} ry={1.5} fill="#ff8f00"/>
                  </g>
                ))}

                {/* Bottom fields */}
                {[0,1,2,3].map(col=>(
                  <rect key={col} x={30+col*110} y={520} width={90} height={70} rx={2} fill={col%2===0?'#a5d6a7':'#81c784'} opacity="0.85"/>
                ))}

                {/* Huts */}
                <rect x="60" y="460" width="50" height="40" fill="#8d6e63"/>
                <polygon points="45,460 85,435 125,460" fill="#5d4037"/>
                <rect x="390" y="455" width="55" height="45" fill="#795548"/>
                <polygon points="375,455 420,428 465,455" fill="#4e342e"/>

                {/* Trees */}
                {[[40,420],[110,410],[400,415],[460,408],[260,90]].map(([x,y],i)=>(
                  <g key={i}>
                    <line x1={x} y1={y+30} x2={x} y2={y} stroke="#5d4037" strokeWidth="4"/>
                    <circle cx={x} cy={y} r={18} fill="#4caf50" opacity="0.9"/>
                  </g>
                ))}

                {/* Label tag */}
                <rect x="170" y="600" width="180" height="52" rx="4" fill="white" opacity="0.9"/>
                <text x="260" y="622" textAnchor="middle" fontFamily="Georgia" fontSize="12" fill="#1a252f" fontWeight="300">CDR Livelihood Park</text>
                <text x="260" y="642" textAnchor="middle" fontFamily="sans-serif" fontSize="9" fill="#7f8c8d" letterSpacing="2">ODISHA, INDIA</text>
              </svg>

              {/* Overlay tag */}
              <div className="about__image-tag">
                <span>Aerial Concept View</span>
                <span>Integrated Ecosystem</span>
              </div>
            </motion.div>

            {/* Small floating card */}
            <motion.div
              className="about__float-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.8 }}
            >
              <div className="about__float-icon">🌾</div>
              <div>
                <div className="about__float-title">Integrated System</div>
                <div className="about__float-text">Carp aerate the pond for ducks, duck manure feeds rice roots, rice straw feeds carp — a perfect loop.</div>
              </div>
            </motion.div>
          </div>

          {/* Text side */}
          <motion.div
            className="about__text-col"
            style={{ x: textX }}
          >
            {[
              {
                icon: '🐟',
                title: 'Living Waters',
                body: 'Our ponds teem with over 40 carp species — mirror carp, grass carp, silver carp, and rare golden varieties that have swum through Odisha\'s waterways for centuries. Each fish plays a role in balancing the aquatic ecosystem.'
              },
              {
                icon: '🦆',
                title: 'Wings on the Water',
                body: 'The park hosts 18 duck varieties year-round, with migratory visitors swelling numbers in winter. Watch Khaki Campbells, Indian Runner ducks, and Muscovies share the waterways with wild kingfishers and herons.'
              },
              {
                icon: '🌾',
                title: 'Golden Rice Fields',
                body: 'Ancient and modern rice cultivars grow in terraced fields surrounding the water. Traditional Odisha varieties — Kalajeera, Manarasali, and Saraswati — ripple gold in the monsoon wind.'
              },
              {
                icon: '👨‍👩‍👧‍👦',
                title: 'Living Livelihoods',
                body: 'Over 150 local families derive their primary livelihood from this integrated system. The park demonstrates that ecological harmony and economic prosperity are not opposites — they amplify each other.'
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="about__feature"
                initial={{ opacity: 0, x: 40 }}
                animate={headingInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
              >
                <div className="about__feature-icon">{item.icon}</div>
                <div>
                  <h3 className="about__feature-title">{item.title}</h3>
                  <p className="about__feature-body">{item.body}</p>
                </div>
              </motion.div>
            ))}

            <motion.div
              className="about__cta-row"
              initial={{ opacity: 0, y: 20 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <a href="/park" className="btn-primary">
                <span>Discover the Park</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="/gallery" className="btn-outline">View Gallery</a>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <div className="about__stats">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} {...stat} delay={i * 0.12} />
          ))}
        </div>
      </div>

      <style>{`
        .about {
          padding: var(--section-pad) 0;
          background: var(--cloud-white);
          position: relative;
          overflow: hidden;
        }
        .about__sky-transition {
          position: absolute;
          top: -2px; left: 0; right: 0;
          height: 120px;
          background: linear-gradient(180deg, var(--sky-horizon) 0%, var(--cloud-white) 100%);
        }
        .about__intro {
          max-width: 700px;
          margin-bottom: 80px;
        }
        .about__heading {
          margin-bottom: 0;
        }
        .about__lead {
          font-size: 16px;
          line-height: 1.8;
          color: var(--text-light);
          max-width: 560px;
        }
        .about__lead strong {
          color: var(--text-dark);
          font-weight: 500;
        }
        .about__grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 80px;
          align-items: start;
          margin-bottom: 80px;
        }
        .about__image-col {
          position: relative;
        }
        .about__image-frame {
          position: relative;
          border-radius: 2px;
          overflow: hidden;
          box-shadow: 0 40px 80px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04);
        }
        .about__illustration {
          width: 100%;
          display: block;
        }
        .about__image-tag {
          position: absolute;
          bottom: 20px;
          left: 20px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .about__image-tag span:first-child {
          font-size: 9px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
        }
        .about__image-tag span:last-child {
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--accent-gold);
        }
        .about__float-card {
          position: absolute;
          bottom: -24px;
          right: -24px;
          display: flex;
          gap: 14px;
          align-items: flex-start;
          padding: 20px 22px;
          background: white;
          border: 1px solid rgba(0,0,0,0.07);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          max-width: 280px;
          border-radius: 2px;
        }
        .about__float-icon { font-size: 24px; }
        .about__float-title {
          font-family: var(--font-display);
          font-size: 15px;
          font-weight: 500;
          color: var(--text-dark);
          margin-bottom: 6px;
        }
        .about__float-text {
          font-size: 11.5px;
          line-height: 1.7;
          color: var(--text-light);
        }
        .about__text-col {
          padding-top: 20px;
        }
        .about__feature {
          display: flex;
          gap: 20px;
          margin-bottom: 36px;
          padding-bottom: 36px;
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }
        .about__feature:last-of-type {
          border-bottom: none;
        }
        .about__feature-icon {
          font-size: 26px;
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--sky-horizon);
          border-radius: 50%;
        }
        .about__feature-title {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 400;
          color: var(--text-dark);
          margin-bottom: 8px;
        }
        .about__feature-body {
          font-size: 13.5px;
          line-height: 1.75;
          color: var(--text-light);
        }
        .about__cta-row {
          display: flex;
          gap: 20px;
          margin-top: 12px;
          align-items: center;
        }
        .about__stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: rgba(0,0,0,0.06);
          border-radius: 2px;
          overflow: hidden;
        }
        .about__stat {
          background: var(--cloud-white);
          padding: 44px 40px;
          text-align: center;
        }
        .about__stat-number {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 4vw, 4rem);
          font-weight: 300;
          color: var(--water-dark);
          line-height: 1;
          margin-bottom: 10px;
        }
        .about__stat-number span {
          color: var(--accent-gold);
        }
        .about__stat-label {
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--text-dark);
          margin-bottom: 4px;
        }
        .about__stat-sub {
          font-size: 12px;
          color: var(--text-light);
        }
        @media (max-width: 1024px) {
          .about__grid { grid-template-columns: 1fr; gap: 60px; }
          .about__float-card { right: 0; }
          .about__stats { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .about__stats { grid-template-columns: 1fr 1fr; }
          .about__cta-row { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </section>
  )
}