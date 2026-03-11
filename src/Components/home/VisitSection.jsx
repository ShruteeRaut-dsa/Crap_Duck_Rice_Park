import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const visitInfo = [
  { icon: '🕕', title: 'Opening Hours', lines: ['Daily: 6:00 AM – 6:00 PM', 'Guided tours: Sunrise & Sunset', 'Closed: None — 365 days'] },
  { icon: '📍', title: 'Getting There', lines: ['Bhubaneswar, Odisha', '45 min from Bhubaneswar Airport', 'Regular buses from city centre'] },
  { icon: '🎫', title: 'Entry', lines: ['Adults: ₹150/person', 'Children (under 12): ₹80', 'Guided tour: ₹350 additional'] },
  { icon: '📞', title: 'Contact', lines: ['+91 94370 XXXXX', 'visit@cdrpark.in', 'Open to group bookings'] },
]

export default function VisitSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section className="visit" ref={ref} id="visit">
      <div className="visit__content">
        {/* Left: scenic visual */}
        <motion.div
          className="visit__visual"
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.0 }}
        >
          <svg viewBox="0 0 600 700" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <defs>
              <linearGradient id="visitSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d47a1"/>
                <stop offset="40%" stopColor="#1976d2"/>
                <stop offset="75%" stopColor="#81d4fa"/>
                <stop offset="100%" stopColor="#e3f2fd"/>
              </linearGradient>
              <linearGradient id="visitWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0288d1"/>
                <stop offset="100%" stopColor="#01579b"/>
              </linearGradient>
            </defs>
            <rect width="600" height="700" fill="url(#visitSky)"/>

            {/* Moon / sun disc */}
            <circle cx="300" cy="120" r="55" fill="#fff9c4" opacity="0.92"/>
            <circle cx="300" cy="120" r="65" fill="#fff9c4" opacity="0.2"/>
            <circle cx="300" cy="120" r="80" fill="#fff9c4" opacity="0.08"/>

            {/* Silhouette landscape */}
            <path d="M0 420 Q100 360 200 390 Q300 420 400 370 Q500 320 600 380 L600 700 L0 700 Z" fill="#1a3a2a"/>
            <path d="M0 470 Q80 440 160 460 Q240 480 350 445 Q470 410 600 450 L600 700 L0 700 Z" fill="#154a1e"/>

            {/* Water reflection */}
            <rect x="0" y="540" width="600" height="160" fill="url(#visitWater)" opacity="0.6"/>
            {/* Moon reflection */}
            <ellipse cx="300" cy="590" rx="40" ry="12" fill="#fff9c4" opacity="0.3"/>
            {/* Shimmer */}
            {[560,575,590,605,620].map((y,i)=>(
              <line key={i} x1={100+i*20} y1={y} x2={400+i*15} y2={y} stroke="white" strokeWidth="0.6" opacity="0.12" strokeDasharray="8 20"/>
            ))}

            {/* Hut silhouettes */}
            <rect x="80" y="440" width="60" height="50" fill="#0d2018"/>
            <polygon points="65,440 110,408 155,440" fill="#0a1a12"/>
            <rect x="420" y="435" width="70" height="55" fill="#0d2018"/>
            <polygon points="405,435 455,400 505,435" fill="#0a1a12"/>

            {/* Stars */}
            {[[100,60],[180,40],[380,55],[460,35],[540,70],[220,80],[330,30]].map(([x,y],i)=>(
              <circle key={i} cx={x} cy={y} r={1.5} fill="white" opacity={0.5+i*0.07}
                style={{animation:`float ${2+i*0.5}s ease-in-out infinite ${i*0.3}s`}}/>
            ))}

            {/* Fireflies / lights */}
            {[[200,480],[340,470],[420,490],[140,510],[500,475]].map(([x,y],i)=>(
              <circle key={i} cx={x} cy={y} r={2.5} fill="#ffd54f" opacity="0.7"
                style={{animation:`pulse-glow ${1.5+i*0.4}s ease-in-out infinite ${i*0.5}s`}}/>
            ))}

            {/* Birds silhouette */}
            {[[250,200],[280,190],[310,200],[340,188]].map(([x,y],i)=>(
              <path key={i} d={`M${x},${y} Q${x+6},${y-4} ${x+12},${y}`} stroke="rgba(0,0,0,0.6)" strokeWidth="1.2" fill="none"/>
            ))}

            {/* Text overlay */}
            <text x="300" y="660" textAnchor="middle" fontFamily="Georgia" fontSize="18" fill="rgba(255,255,255,0.8)" fontStyle="italic">Plan your visit</text>
          </svg>
        </motion.div>

        {/* Right: info */}
        <div className="visit__info">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="section-label">Come & Experience</div>
            <h2 className="display-heading">
              Your Gateway to<br /><em>Living Harmony</em>
            </h2>
            <div className="divider" />
            <p className="visit__lead">
              Whether you're a curious traveller, a student of ecology, a photographer hunting golden hour, or a family seeking nature — the park opens its gates every single day.
            </p>
          </motion.div>

          <div className="visit__grid">
            {visitInfo.map((item, i) => (
              <motion.div
                key={item.title}
                className="visit__card"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.4 + i * 0.1 }}
              >
                <div className="visit__card-icon">{item.icon}</div>
                <h4 className="visit__card-title">{item.title}</h4>
                {item.lines.map(line => (
                  <p key={line} className="visit__card-line">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>

          <motion.div
            className="visit__ctas"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.9 }}
          >
            <a href="/contact" className="btn-primary">
              <span>Plan Your Visit</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="/gallery" className="btn-outline">View Gallery</a>
          </motion.div>
        </div>
      </div>

      <style>{`
        .visit {
          background: var(--earth-warm);
          overflow: hidden;
        }
        .visit__content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 80vh;
          align-items: stretch;
        }
        .visit__visual {
          overflow: hidden;
          max-height: 800px;
        }
        .visit__visual svg {
          height: 100%;
          object-fit: cover;
        }
        .visit__info {
          padding: clamp(60px, 8vw, 120px) clamp(40px, 6vw, 100px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 48px;
        }
        .visit__lead {
          font-size: 15px;
          line-height: 1.8;
          color: var(--text-light);
          max-width: 480px;
          margin-top: 20px;
        }
        .visit__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .visit__card {
          padding: 24px;
          background: white;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          transition: box-shadow 0.3s;
        }
        .visit__card:hover {
          box-shadow: 0 12px 36px rgba(0,0,0,0.1);
        }
        .visit__card-icon {
          font-size: 24px;
          margin-bottom: 12px;
        }
        .visit__card-title {
          font-family: var(--font-display);
          font-size: 17px;
          font-weight: 500;
          color: var(--text-dark);
          margin-bottom: 10px;
        }
        .visit__card-line {
          font-size: 12px;
          line-height: 1.7;
          color: var(--text-light);
        }
        .visit__ctas {
          display: flex;
          gap: 20px;
          align-items: center;
        }
        @media (max-width: 900px) {
          .visit__content { grid-template-columns: 1fr; }
          .visit__visual { max-height: 400px; }
        }
        @media (max-width: 600px) {
          .visit__grid { grid-template-columns: 1fr; }
          .visit__ctas { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </section>
  )
}