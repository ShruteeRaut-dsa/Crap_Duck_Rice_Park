import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const ecosystem = [
  {
    id: '01',
    title: 'Carp',
    subtitle: 'The Aerators',
    color: '#ef5350',
    accent: '#b71c1c',
    bg: '#fff8f8',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <defs>
          <linearGradient id="carpG" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ef5350"/>
            <stop offset="100%" stopColor="#ff8a65"/>
          </linearGradient>
        </defs>
        <ellipse cx="65" cy="40" rx="42" ry="20" fill="url(#carpG)"/>
        <path d="M23 40 Q8 28 5 40 Q8 52 23 40" fill="#ef5350"/>
        <ellipse cx="70" cy="36" rx="8" ry="6" fill="#ff8a65" opacity="0.5"/>
        <circle cx="97" cy="36" r="4" fill="#1a252f"/>
        <circle cx="98" cy="35" r="1.5" fill="white"/>
        {[1,2,3,4].map(i=>(
          <path key={i} d={`M${30+i*12} 28 Q${35+i*12} 40 ${30+i*12} 52`} stroke="#c62828" strokeWidth="0.8" fill="none" opacity="0.4"/>
        ))}
        {/* Bubbles */}
        {[[15,25],[30,18],[50,22]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r={3-i*0.5} fill="none" stroke="#29b6f6" strokeWidth="0.8" opacity="0.6"
            style={{animation:`float ${2+i*0.6}s ease-in-out infinite ${i*0.4}s`}}/>
        ))}
      </svg>
    ),
    description: 'Mirror carp, grass carp, and silver carp keep the pond oxygenated. Their movement aerates water naturally, reducing algae and maintaining aquatic health for all life.',
    role: 'Oxygenates water • Feeds on algae • Provides protein',
  },
  {
    id: '02',
    title: 'Duck',
    subtitle: 'The Fertilizers',
    color: '#148f77',
    accent: '#0d6b59',
    bg: '#f0faf8',
    icon: (
      <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <ellipse cx="55" cy="55" rx="38" ry="22" fill="white"/>
        <ellipse cx="75" cy="42" rx="22" ry="17" fill="white"/>
        <ellipse cx="90" cy="36" rx="13" ry="11" fill="#8d6e63"/>
        <ellipse cx="102" cy="34" rx="9" ry="4" fill="#ff8f00"/>
        <circle cx="99" cy="32" r="3" fill="#1a252f"/>
        <circle cx="100" cy="31" r="1.2" fill="white"/>
        <path d="M52 60 Q42 52 48 46 Q55 52 52 60" fill="#e0e0e0" opacity="0.7"/>
        {/* Wings */}
        <path d="M45 55 Q35 45 38 38 Q48 44 45 55" fill="#f5f5f5" opacity="0.8"/>
        {/* Water */}
        <path d="M20 72 Q60 65 100 72" stroke="#29b6f6" strokeWidth="1.5" fill="none" opacity="0.5"/>
        {/* Manure dots */}
        {[[80,75],[60,78],[45,74]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r={3} fill="#8bc34a" opacity="0.7"/>
        ))}
      </svg>
    ),
    description: 'Ducks naturally fertilize the rice fields and ponds with manure rich in nitrogen and phosphorus. They also control insects and pests, reducing pesticide dependency.',
    role: 'Natural fertilizer • Pest control • Egg & meat production',
  },
  {
    id: '03',
    title: 'Rice',
    subtitle: 'The Sustainer',
    color: '#d4ac0d',
    accent: '#a07d00',
    bg: '#fffdf0',
    icon: (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <defs>
          <linearGradient id="riceStalk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4ac0d"/>
            <stop offset="100%" stopColor="#388e3c"/>
          </linearGradient>
        </defs>
        {/* Main stalks */}
        {[30,50,60,75,90].map((x,i)=>(
          <g key={i} style={{animation:`sway-grass ${1.5+i*0.3}s ease-in-out infinite ${i*0.2}s`}}>
            <line x1={x} y1={110} x2={x+(i%2===0?-8:8)} y2={30+i*5} stroke="url(#riceStalk)" strokeWidth={3-i*0.3} strokeLinecap="round"/>
            {/* Rice grains at top */}
            {[0,1,2,3].map(j=>(
              <ellipse key={j} cx={x+(i%2===0?-8:8)+(j-1.5)*5} cy={28+i*5-j*6} rx="3.5" ry="2" fill="#d4ac0d" opacity={0.9-j*0.1}/>
            ))}
          </g>
        ))}
        {/* Water line */}
        <path d="M10 100 Q60 95 110 100" stroke="#29b6f6" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <rect x="10" y="100" width="100" height="15" rx="2" fill="#29b6f6" opacity="0.15"/>
      </svg>
    ),
    description: 'Over 3,000 varieties of traditional Odisha rice grow in the terraced fields. Rice straw feeds the carp, water from the pond irrigates the fields — a circle of life made visible.',
    role: 'Staple food • Carbon capture • Straw for carp feed',
  },
]

export default function EcosystemSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="ecosystem" id="ecosystem" ref={ref}>
      <div className="container">
        <motion.div
          className="ecosystem__header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <div className="section-label">The Living System</div>
          <h2 className="display-heading">
            Three Lives, <em>One Loop</em>
          </h2>
          <p className="ecosystem__desc">
            The park is built around a self-sustaining ecological loop. Carp, ducks, and rice exist not in isolation but in deep interdependence — each feeding, supporting, and regenerating the others.
          </p>
        </motion.div>

        {/* Loop diagram */}
        <motion.div
          className="ecosystem__loop"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.0, delay: 0.3 }}
        >
          <svg viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="ecosystem__loop-svg">
            {/* Circular arrows */}
            <path d="M80 80 Q100 30 200 30 Q300 30 320 80" stroke="#d4ac0d" strokeWidth="1.5" fill="none" strokeDasharray="5 8" markerEnd="url(#arrow1)"/>
            <path d="M320 80 Q300 130 200 130 Q100 130 80 80" stroke="#148f77" strokeWidth="1.5" fill="none" strokeDasharray="5 8" markerEnd="url(#arrow2)"/>
            <defs>
              <marker id="arrow1" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8 Z" fill="#d4ac0d"/>
              </marker>
              <marker id="arrow2" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8 Z" fill="#148f77"/>
              </marker>
            </defs>
            {/* Labels */}
            <text x="70" y="77" textAnchor="middle" fontFamily="Georgia" fontSize="11" fill="#ef5350">🐟 Carp</text>
            <text x="200" y="26" textAnchor="middle" fontFamily="Georgia" fontSize="11" fill="#d4ac0d">🌾 Rice</text>
            <text x="330" y="77" textAnchor="middle" fontFamily="Georgia" fontSize="11" fill="#148f77">🦆 Duck</text>
            <text x="145" y="20" textAnchor="middle" fontFamily="sans-serif" fontSize="8" fill="#7f8c8d">straw feed</text>
            <text x="255" y="20" textAnchor="middle" fontFamily="sans-serif" fontSize="8" fill="#7f8c8d">irrigation</text>
            <text x="145" y="148" textAnchor="middle" fontFamily="sans-serif" fontSize="8" fill="#7f8c8d">manure</text>
            <text x="255" y="148" textAnchor="middle" fontFamily="sans-serif" fontSize="8" fill="#7f8c8d">pest control</text>
          </svg>
        </motion.div>

        {/* Cards */}
        <div className="ecosystem__cards">
          {ecosystem.map((item, i) => (
            <motion.div
              key={item.id}
              className="ecosystem__card"
              style={{ '--card-accent': item.color, '--card-bg': item.bg }}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -8 }}
            >
              <div className="ecosystem__card-id">{item.id}</div>
              <div className="ecosystem__card-icon">
                {item.icon}
              </div>
              <div className="ecosystem__card-content">
                <div className="ecosystem__card-sub">{item.subtitle}</div>
                <h3 className="ecosystem__card-title">{item.title}</h3>
                <p className="ecosystem__card-body">{item.description}</p>
                <div className="ecosystem__card-role">{item.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .ecosystem {
          padding: var(--section-pad) 0;
          background: linear-gradient(180deg, var(--cloud-white) 0%, var(--earth-warm) 100%);
        }
        .ecosystem__header {
          max-width: 640px;
          margin-bottom: 50px;
        }
        .ecosystem__desc {
          font-size: 15px;
          line-height: 1.8;
          color: var(--text-light);
          margin-top: 20px;
          max-width: 540px;
        }
        .ecosystem__loop {
          margin-bottom: 60px;
          display: flex;
          justify-content: center;
        }
        .ecosystem__loop-svg {
          width: 100%;
          max-width: 500px;
          height: auto;
        }
        .ecosystem__cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .ecosystem__card {
          background: var(--card-bg);
          border: 1px solid rgba(0,0,0,0.05);
          border-top: 3px solid var(--card-accent);
          padding: 36px 32px;
          position: relative;
          transition: box-shadow 0.4s var(--ease-cinematic);
        }
        .ecosystem__card:hover {
          box-shadow: 0 24px 60px rgba(0,0,0,0.1);
        }
        .ecosystem__card-id {
          position: absolute;
          top: 24px;
          right: 24px;
          font-family: var(--font-display);
          font-size: 48px;
          font-weight: 300;
          color: rgba(0,0,0,0.05);
          line-height: 1;
        }
        .ecosystem__card-icon {
          width: 120px;
          height: 80px;
          margin-bottom: 24px;
        }
        .ecosystem__card-sub {
          font-size: 9px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--card-accent);
          margin-bottom: 6px;
        }
        .ecosystem__card-title {
          font-family: var(--font-display);
          font-size: 32px;
          font-weight: 400;
          color: var(--text-dark);
          margin-bottom: 16px;
        }
        .ecosystem__card-body {
          font-size: 13px;
          line-height: 1.75;
          color: var(--text-light);
          margin-bottom: 20px;
        }
        .ecosystem__card-role {
          font-size: 10.5px;
          letter-spacing: 0.05em;
          color: var(--card-accent);
          border-top: 1px solid rgba(0,0,0,0.07);
          padding-top: 16px;
        }
        @media (max-width: 900px) {
          .ecosystem__cards { grid-template-columns: 1fr; }
          .ecosystem__card-icon { width: 80px; height: 60px; }
        }
      `}</style>
    </section>
  )
}