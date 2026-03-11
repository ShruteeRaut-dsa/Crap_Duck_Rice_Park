import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/* ────────────────────────────────────────────
   Gallery data — SVG illustrated scenes
   Each item is a mini hand-crafted artwork
──────────────────────────────────────────── */
const galleryItems = [
  {
    id: 1, category: 'water', title: 'Golden Hour Carp',
    sub: 'Main pond at dawn', span: 'tall',
    palette: ['#0288d1','#01579b','#ef5350'],
    scene: (
      <svg viewBox="0 0 400 560" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
        <defs>
          <linearGradient id="g1sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f57f17"/><stop offset="50%" stopColor="#ff8f00"/>
            <stop offset="100%" stopColor="#0288d1"/>
          </linearGradient>
          <linearGradient id="g1w" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0288d1"/><stop offset="100%" stopColor="#01579b"/>
          </linearGradient>
        </defs>
        <rect width="400" height="560" fill="url(#g1sky)"/>
        <circle cx="200" cy="120" r="60" fill="#fff9c4" opacity="0.9"/>
        <circle cx="200" cy="120" r="90" fill="#fff9c4" opacity="0.12"/>
        <rect x="0" y="300" width="400" height="260" fill="url(#g1w)" opacity="0.9"/>
        <ellipse cx="200" cy="305" rx="200" ry="16" fill="#0288d1" opacity="0.6"/>
        <ellipse cx="200" cy="330" rx="60" ry="10" fill="#fff9c4" opacity="0.22"/>
        {[[120,360],[200,380],[300,355],[160,400],[260,395]].map(([cx,cy],i)=>(
          <g key={i} style={{animation:`swim ${8+i*2}s ease-in-out infinite ${i*1.2}s`}}>
            <ellipse cx={cx} cy={cy} rx={20+i*3} ry={8+i} fill={['#ef5350','#ff8f00','#ffd54f','#ef5350','#ff6f00'][i]} opacity="0.9"/>
            <path d={`M${cx-22-i*3} ${cy} Q${cx-32-i*3} ${cy-7} ${cx-30-i*3} ${cy} Q${cx-32-i*3} ${cy+7} ${cx-22-i*3} ${cy}`} fill={['#ef5350','#ff8f00','#ffd54f','#ef5350','#ff6f00'][i]} opacity="0.9"/>
          </g>
        ))}
        {[310,325,340,355].map((y,i)=>(
          <line key={i} x1={40+i*15} y1={y} x2={320-i*12} y2={y} stroke="white" strokeWidth="0.8" opacity={0.12} strokeDasharray="10 20"/>
        ))}
        <path d="M0 290 Q100 270 200 285 Q300 300 400 282 L400 300 L0 300Z" fill="#4fc3f7" opacity="0.3"/>
        <path d="M0 280 Q200 258 400 272 L400 290 L0 290Z" fill="#81d4fa" opacity="0.25"/>
      </svg>
    ),
  },
  {
    id: 2, category: 'ducks', title: 'Duck Family March',
    sub: 'Morning field walk', span: 'wide',
    palette: ['#148f77','#a5d6a7','#ff8f00'],
    scene: (
      <svg viewBox="0 0 560 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
        <defs>
          <linearGradient id="g2sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b3e5fc"/><stop offset="100%" stopColor="#e8f5e9"/>
          </linearGradient>
        </defs>
        <rect width="560" height="360" fill="url(#g2sky)"/>
        <ellipse cx="280" cy="80" rx="60" ry="22" fill="white" opacity="0.85"/>
        <ellipse cx="320" cy="68" rx="40" ry="16" fill="white" opacity="0.9"/>
        <path d="M0 230 Q140 200 280 220 Q420 240 560 215 L560 360 L0 360Z" fill="#66bb6a"/>
        <path d="M0 260 Q140 245 280 258 Q420 271 560 250 L560 360 L0 360Z" fill="#4caf50"/>
        {[...Array(6)].map((_,i)=>(
          <g key={i} style={{animation:`waddle ${2.5+i*0.4}s ease-in-out infinite ${i*0.5}s`,transformOrigin:`${60+i*80}px 225px`}}>
            <ellipse cx={60+i*80} cy={228} rx={22} ry={13} fill={i%2===0?'white':'#fff9c4'}/>
            <ellipse cx={72+i*80} cy={220} rx={14} ry={11} fill={i%2===0?'white':'#fff9c4'}/>
            <ellipse cx={84+i*80} cy={216} rx={7} ry={6} fill={i%3===0?'#795548':'#8d6e63'}/>
            <ellipse cx={91+i*80} cy={215} rx={5} ry={2.5} fill="#ff8f00"/>
            <circle cx={88+i*80} cy={213} r={2} fill="#1a252f"/>
            {i===0&&<ellipse cx={50+i*80} cy={226} rx={3} ry={5} fill="#fff3e0"/>}
          </g>
        ))}
        {[0,1,2,3,4,5].map(i=>(
          <g key={i} style={{animation:`sway-grass ${1.5+i*0.2}s ease-in-out infinite ${i*0.15}s`}}>
            <line x1={20+i*90} y1={260} x2={24+i*90} y2={228} stroke="#2e7d32" strokeWidth="2.5" strokeLinecap="round"/>
            <ellipse cx={24+i*90} cy={226} rx={5} ry={2} fill="#81c784"/>
          </g>
        ))}
        {[[160,160],[230,150],[330,165],[420,155]].map(([x,y],i)=>(
          <path key={i} d={`M${x},${y} Q${x+7},${y-5} ${x+14},${y}`} stroke="#546e7a" strokeWidth="1.2" fill="none"/>
        ))}
      </svg>
    ),
  },
  {
    id: 3, category: 'rice', title: 'Harvest Morning',
    sub: 'Kalajeera paddy at peak', span: 'square',
    palette: ['#d4ac0d','#388e3c','#f9a825'],
    scene: (
      <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
        <defs>
          <linearGradient id="g3sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1565c0"/><stop offset="60%" stopColor="#42a5f5"/>
            <stop offset="100%" stopColor="#e8f5e9"/>
          </linearGradient>
          <linearGradient id="g3field" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4ac0d"/><stop offset="100%" stopColor="#f9a825"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#g3sky)"/>
        <ellipse cx="60" cy="70" rx="50" ry="20" fill="white" opacity="0.8"/>
        <ellipse cx="300" cy="55" rx="65" ry="22" fill="white" opacity="0.75"/>
        <path d="M0 220 Q100 200 200 210 Q300 220 400 205 L400 400 L0 400Z" fill="url(#g3field)"/>
        {[...Array(14)].map((_,i)=>(
          <g key={i} style={{animation:`sway-grass ${1.4+i*0.15}s ease-in-out infinite ${i*0.1}s`}}>
            <line x1={14+i*27} y1={400} x2={14+i*27+(i%2===0?-5:5)} y2={220-i%3*8}
              stroke="#d4ac0d" strokeWidth="2.8" strokeLinecap="round"/>
            {[0,1,2,3].map(j=>(
              <ellipse key={j} cx={14+i*27+(i%2===0?-5:5)+(j-1.5)*5} cy={218-i%3*8-j*7}
                rx="3.5" ry="2" fill="#f9a825" opacity={0.9-j*0.1}/>
            ))}
          </g>
        ))}
        {/* Farmer silhouette */}
        <g transform="translate(310 280)">
          <ellipse cx="0" cy="-50" rx="10" ry="12" fill="#4e342e"/>
          <rect x="-8" y="-40" width="16" height="25" fill="#795548"/>
          <line x1="-8" y1="-38" x2="-20" y2="-22" stroke="#795548" strokeWidth="4" strokeLinecap="round"/>
          <line x1="8" y1="-38" x2="20" y2="-22" stroke="#795548" strokeWidth="4" strokeLinecap="round"/>
          <line x1="-5" y1="-15" x2="-7" y2="10" stroke="#795548" strokeWidth="4" strokeLinecap="round"/>
          <line x1="5" y1="-15" x2="7" y2="10" stroke="#795548" strokeWidth="4" strokeLinecap="round"/>
          <ellipse cx="0" cy="-60" rx="16" ry="6" fill="#5d4037"/>
        </g>
        <path d="M0 395 Q100 385 200 390 Q300 395 400 388" stroke="#388e3c" strokeWidth="4" fill="none"/>
      </svg>
    ),
  },
  {
    id: 4, category: 'water', title: 'Coracle at Dusk',
    sub: 'Traditional boat, still waters', span: 'wide',
    palette: ['#0d47a1','#ff8f00','#ffd54f'],
    scene: (
      <svg viewBox="0 0 560 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
        <defs>
          <linearGradient id="g4sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d47a1"/><stop offset="35%" stopColor="#e65100"/>
            <stop offset="60%" stopColor="#ff8f00"/><stop offset="100%" stopColor="#ffd54f"/>
          </linearGradient>
          <linearGradient id="g4w" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1565c0"/><stop offset="100%" stopColor="#0d47a1"/>
          </linearGradient>
        </defs>
        <rect width="560" height="360" fill="url(#g4sky)"/>
        <circle cx="280" cy="150" r="55" fill="#ff8f00" opacity="0.95"/>
        <circle cx="280" cy="150" r="80" fill="#ff8f00" opacity="0.14"/>
        <rect x="0" y="220" width="560" height="140" fill="url(#g4w)" opacity="0.9"/>
        <ellipse cx="280" cy="220" rx="560" ry="16" fill="#1976d2" opacity="0.5"/>
        <ellipse cx="280" cy="240" rx="80" ry="14" fill="#ff8f00" opacity="0.25"/>
        {[225,238,251,264,277].map((y,i)=>(
          <line key={i} x1={80+i*18} y1={y} x2={440-i*12} y2={y}
            stroke="white" strokeWidth="0.8" opacity={0.1+i*0.025} strokeDasharray="10 22"/>
        ))}
        {/* Coracle */}
        <ellipse cx="280" cy="235" rx="55" ry="22" fill="#8d6e63"/>
        <ellipse cx="280" cy="230" rx="50" ry="16" fill="#a1887f"/>
        {/* Person in boat */}
        <ellipse cx="280" cy="218" rx="8" ry="9" fill="#4e342e"/>
        <rect x="274" y="207" width="12" height="16" fill="#795548"/>
        {/* Paddle */}
        <line x1="260" y1="210" x2="305" y2="240" stroke="#5d4037" strokeWidth="3" strokeLinecap="round"/>
        <ellipse cx="306" cy="242" rx="8" ry="4" fill="#5d4037" transform="rotate(30,306,242)"/>
        {/* Silhouette trees on banks */}
        {[40,80,450,500].map((x,i)=>(
          <g key={i}>
            <line x1={x} y1={220} x2={x} y2={170} stroke="#1b5e20" strokeWidth="4"/>
            <circle cx={x} cy={162} r={22} fill="#1b5e20"/>
          </g>
        ))}
      </svg>
    ),
  },
  {
    id: 5, category: 'birds', title: 'Kingfisher Watch',
    sub: 'Reed bed, winter morning', span: 'square',
    palette: ['#0277bd','#f57f17','#00897b'],
    scene: (
      <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
        <defs>
          <linearGradient id="g5sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b3e5fc"/><stop offset="100%" stopColor="#e0f7fa"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#g5sky)"/>
        <ellipse cx="100" cy="80" rx="50" ry="20" fill="white" opacity="0.75"/>
        <ellipse cx="300" cy="60" rx="40" ry="16" fill="white" opacity="0.8"/>
        <rect x="0" y="260" width="400" height="140" fill="#0277bd" opacity="0.7"/>
        {[265,275,285,295].map((y,i)=>(
          <line key={i} x1={20+i*15} y1={y} x2={360-i*12} y2={y}
            stroke="white" strokeWidth="0.8" opacity={0.12} strokeDasharray="8 18"/>
        ))}
        {/* Reeds */}
        {[60,90,120,280,310,340,360].map((x,i)=>(
          <g key={i} style={{animation:`sway-grass ${2+i*0.3}s ease-in-out infinite ${i*0.2}s`}}>
            <line x1={x} y1={400} x2={x+3} y2={200-i%3*20} stroke="#558b2f" strokeWidth="3" strokeLinecap="round"/>
            <ellipse cx={x+1} cy={200-i%3*20} rx="5" ry="18" fill="#795548" opacity="0.9"/>
          </g>
        ))}
        {/* Kingfisher on reed */}
        <g transform="translate(195,240)" style={{animation:`float 3s ease-in-out infinite`}}>
          <line x1="0" y1="0" x2="0" y2="30" stroke="#558b2f" strokeWidth="2.5"/>
          <ellipse cx="0" cy="-12" rx="12" ry="8" fill="#0277bd"/>
          <ellipse cx="10" cy="-14" rx="7" ry="5" fill="#0288d1"/>
          <polygon points="-14,-12 -4,-10 -10,-18" fill="#f57f17"/>
          <circle cx="10" cy="-17" r="2.5" fill="#1a252f"/>
          <circle cx="11" cy="-18" r="1" fill="white"/>
          <ellipse cx="-2" cy="-7" rx="7" ry="4" fill="#f57f17" opacity="0.8"/>
        </g>
        {/* Water reflection of kingfisher */}
        <ellipse cx="195" cy="275" rx="12" ry="5" fill="#0288d1" opacity="0.35"/>
        {/* Ripples from fish below */}
        {[[160,285],[240,290],[320,272]].map(([cx,cy],i)=>(
          <ellipse key={i} cx={cx} cy={cy} rx={12-i*2} ry={4-i} fill="none"
            stroke="white" strokeWidth="0.6" opacity="0.2"
            style={{animation:`ripple ${2.5+i*0.7}s ease-out infinite ${i*0.5}s`}}/>
        ))}
      </svg>
    ),
  },
  {
    id: 6, category: 'rice', title: 'Monsoon Planting',
    sub: 'Community paddy work', span: 'tall',
    palette: ['#37474f','#66bb6a','#4fc3f7'],
    scene: (
      <svg viewBox="0 0 400 560" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
        <defs>
          <linearGradient id="g6sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#37474f"/><stop offset="50%" stopColor="#546e7a"/>
            <stop offset="100%" stopColor="#b0bec5"/>
          </linearGradient>
        </defs>
        <rect width="400" height="560" fill="url(#g6sky)"/>
        {/* Rain drops */}
        {[...Array(30)].map((_,i)=>(
          <line key={i} x1={10+i*13} y1={i%3*40} x2={8+i*13} y2={i%3*40+18}
            stroke="#b3e5fc" strokeWidth="0.8" opacity={0.3+i%3*0.1}
            style={{animation:`float ${1+i*0.1}s linear infinite ${i*0.07}s`}}/>
        ))}
        <path d="M0 340 Q200 310 400 330 L400 560 L0 560Z" fill="#388e3c"/>
        <path d="M0 360 Q200 345 400 355 L400 560 L0 560Z" fill="#43a047"/>
        {/* Water in paddy */}
        <path d="M0 350 Q200 338 400 345 L400 360 L0 360Z" fill="#4fc3f7" opacity="0.4"/>
        {/* Farmer family planting */}
        {[[80,360],[160,355],[240,362],[320,357]].map(([x,y],i)=>(
          <g key={i} transform={`translate(${x},${y})`}>
            <ellipse cx="0" cy="-55" rx="9" ry="10" fill="#4e342e"/>
            <rect x="-8" y="-46" width="16" height="22" fill={['#e91e63','#1976d2','#f57f17','#4caf50'][i]}/>
            <line x1="-8" y1="-42" x2="-18" y2="-28" stroke="#5d4037" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="8" y1="-42" x2="18" y2="-28" stroke="#5d4037" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="-4" y1="-24" x2="-6" y2="0" stroke="#5d4037" strokeWidth="3.5" strokeLinecap="round"/>
            <line x1="4" y1="-24" x2="6" y2="0" stroke="#5d4037" strokeWidth="3.5" strokeLinecap="round"/>
            <ellipse cx="0" cy="-65" rx="14" ry="5" fill={['#f57f17','#ff8f00','#5d4037','#388e3c'][i]} opacity="0.9"/>
            {/* Seedling in hand */}
            <line x1="18" y1="-28" x2="20" y2="-22" stroke="#4caf50" strokeWidth="1.5"/>
            <ellipse cx="20" cy="-21" rx="3" ry="2" fill="#66bb6a"/>
          </g>
        ))}
        {/* Young rice shoots in water */}
        {[...Array(18)].map((_,i)=>(
          <g key={i} style={{animation:`sway-grass ${1.3+i*0.15}s ease-in-out infinite ${i*0.1}s`}}>
            <line x1={12+i*22} y1={370} x2={14+i*22} y2={355}
              stroke="#66bb6a" strokeWidth="1.5" strokeLinecap="round"/>
          </g>
        ))}
      </svg>
    ),
  },
  {
    id: 7, category: 'birds', title: 'Egret in the Reeds',
    sub: 'Great white egret, winter', span: 'square',
    palette: ['#e3f2fd','#546e7a','#4fc3f7'],
    scene: (
      <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
        <defs>
          <linearGradient id="g7sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e3f2fd"/><stop offset="100%" stopColor="#b3e5fc"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#g7sky)"/>
        <rect x="0" y="270" width="400" height="130" fill="#b3e5fc" opacity="0.5"/>
        {[275,285,295].map((y,i)=>(
          <line key={i} x1="20" y1={y} x2="370" y2={y} stroke="white" strokeWidth="0.8" opacity="0.2" strokeDasharray="8 18"/>
        ))}
        {/* Egret */}
        <g transform="translate(200,150)">
          <line x1="0" y1="0" x2="-2" y2="130" stroke="white" strokeWidth="4"/>
          <line x1="-2" y1="130" x2="-20" y2="150" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="-2" y1="130" x2="16" y2="152" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
          <ellipse cx="0" cy="-18" rx="18" ry="24" fill="white"/>
          <path d="M-16,2 Q-30,-10 -10,0" fill="white"/>
          <path d="M16,2 Q30,-10 10,0" fill="white"/>
          <ellipse cx="10" cy="-22" rx="8" ry="6" fill="white"/>
          <polygon points="14,-22 26,-20 14,-18" fill="#f9a825"/>
          <circle cx="21" cy="-24" r="2.5" fill="#1a252f"/>
          <path d="M-5,6 Q-15,20 -25,60 M5,6 Q15,20 25,60" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </g>
        {[50,70,95,300,325,350,370].map((x,i)=>(
          <g key={i} style={{animation:`sway-grass ${1.8+i*0.25}s ease-in-out infinite ${i*0.18}s`}}>
            <line x1={x} y1={400} x2={x+2} y2={280-i%4*15} stroke="#558b2f" strokeWidth="2.5" strokeLinecap="round"/>
            <ellipse cx={x+1} cy={280-i%4*15} rx="4" ry="15" fill="#6d4c41" opacity="0.85"/>
          </g>
        ))}
        {[[170,285],[220,275],[250,290]].map(([cx,cy],i)=>(
          <ellipse key={i} cx={cx} cy={cy} rx={10+i*3} ry={3+i}
            stroke="#90caf9" strokeWidth="0.8" fill="none" opacity="0.5"
            style={{animation:`ripple ${3+i*0.8}s ease-out infinite ${i*0.6}s`}}/>
        ))}
      </svg>
    ),
  },
  {
    id: 8, category: 'water', title: 'Lotus Bloom',
    sub: 'Sacred pink lotus, summer', span: 'square',
    palette: ['#e91e63','#81d4fa','#4caf50'],
    scene: (
      <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
        <defs>
          <radialGradient id="g8lotus" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff9c4"/><stop offset="60%" stopColor="#f48fb1"/>
            <stop offset="100%" stopColor="#e91e63"/>
          </radialGradient>
        </defs>
        <rect width="400" height="400" fill="#b3e5fc"/>
        {[...Array(6)].map((_,i)=>(
          <line key={i} x1={i*70} y1={i%2*50} x2={i*70+30} y2={i%2*50+60}
            stroke="#4fc3f7" strokeWidth="0.8" opacity="0.2" strokeDasharray="5 15"/>
        ))}
        {/* Lily pads */}
        {[[200,300],[120,340],[300,330],[160,260],[320,260]].map(([cx,cy],i)=>(
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx={32-i*3} ry={14-i*1.5} fill="#4caf50" opacity="0.85"/>
            <path d={`M${cx},${cy-14} L${cx},${cy}`} stroke="#4caf50" strokeWidth="0.8" opacity="0.5"/>
          </g>
        ))}
        {/* Main lotus */}
        {[0,40,80,120,160,200,240,280,320].map((rot,i)=>(
          <ellipse key={i} cx="200" cy="220"
            rx={i<4?32:22} ry={i<4?70:55}
            fill="url(#g8lotus)" opacity={0.85-i*0.02}
            transform={`rotate(${rot},200,220) translate(0,${i<4?-35:-25})`}/>
        ))}
        <circle cx="200" cy="220" r="16" fill="#fff9c4"/>
        <circle cx="200" cy="220" r="8" fill="#f9a825"/>
        {[[200,310],[140,355],[260,345]].map(([cx,cy],i)=>(
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx={14+i*2} ry={4+i} fill="none"
              stroke="white" strokeWidth="0.7" opacity="0.3"
              style={{animation:`ripple ${2.5+i}s ease-out infinite ${i*0.5}s`}}/>
          </g>
        ))}
        <ellipse cx="200" cy="320" rx="40" ry="8" fill="#e91e63" opacity="0.1"/>
      </svg>
    ),
  },
  {
    id: 9, category: 'village', title: 'Evening Village',
    sub: 'Firelight, thatched huts', span: 'wide',
    palette: ['#1a237e','#ff8f00','#ffd54f'],
    scene: (
      <svg viewBox="0 0 560 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%'}}>
        <defs>
          <linearGradient id="g9sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d1b4b"/><stop offset="50%" stopColor="#1a237e"/>
            <stop offset="100%" stopColor="#283593"/>
          </linearGradient>
        </defs>
        <rect width="560" height="360" fill="url(#g9sky)"/>
        {[[100,50],[180,35],[280,65],[380,40],[460,55],[520,30]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r={1.5+i%2*0.5} fill="white" opacity={0.6+i*0.06}
            style={{animation:`float ${2+i*0.4}s ease-in-out infinite ${i*0.3}s`}}/>
        ))}
        <circle cx="430" cy="80" r="35" fill="#fff9c4" opacity="0.8"/>
        <circle cx="430" cy="80" r="55" fill="#fff9c4" opacity="0.08"/>
        <path d="M0 240 Q140 210 280 230 Q420 250 560 225 L560 360 L0 360Z" fill="#1b3a1a"/>
        {[[80,250],[200,248],[320,255],[430,250],[510,252]].map(([x,y],i)=>(
          <g key={i}>
            <rect x={x-25} y={y} width={50} height={42} fill="#0d2018"/>
            <polygon points={`${x-32},${y} ${x},${y-30} ${x+32},${y}`} fill="#0a1a12"/>
            <rect x={x-8} y={y+22} width={16} height={20} fill="#0a1a12"/>
            <rect x={x-20} y={y+8} width={11} height={10} fill="#ff8f00" opacity="0.8"/>
            <rect x={x+9} y={y+8} width={11} height={10} fill="#ff8f00" opacity="0.8"/>
          </g>
        ))}
        {/* Campfires */}
        {[[140,285],[400,282]].map(([x,y],i)=>(
          <g key={i}>
            <ellipse cx={x} cy={y+8} rx={10} ry={4} fill="#ff8f00" opacity="0.4"/>
            <path d={`M${x-6},${y+8} Q${x},${y-10} ${x+6},${y+8}`} fill="#ff6f00"/>
            <path d={`M${x-4},${y+8} Q${x},${y-4} ${x+4},${y+8}`} fill="#ffd54f"/>
            <circle cx={x} cy={y-14} r={3} fill="#ffd54f" opacity="0.6"
              style={{animation:`float ${1+i*0.3}s ease-in-out infinite`}}/>
          </g>
        ))}
        {/* Moon reflection */}
        <rect x="0" y="280" width="560" height="80" fill="#0d47a1" opacity="0.35"/>
        <ellipse cx="430" cy="295" rx="30" ry="7" fill="#fff9c4" opacity="0.12"/>
        {/* People silhouettes */}
        {[[130,275],[155,272],[390,274],[415,271]].map(([x,y],i)=>(
          <g key={i}>
            <circle cx={x} cy={y-14} r={4.5} fill="#0a1a12"/>
            <rect x={x-4} y={y-10} width={8} height={14} fill="#0a1a12"/>
          </g>
        ))}
      </svg>
    ),
  },
]

const categories = ['all', 'water', 'ducks', 'rice', 'birds', 'village']

/* ──────────────────────────
   LIGHTBOX COMPONENT
────────────────────────── */
function Lightbox({ item, onClose }) {
  useEffect(() => {
    const handle = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [onClose])

  return (
    <motion.div className="lightbox"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}>
      <motion.div className="lightbox__card"
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.88, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.25,0.46,0.45,0.94] }}
        onClick={e => e.stopPropagation()}>
        <div className="lightbox__image">{item.scene}</div>
        <div className="lightbox__info">
          <div className="lightbox__cat">{item.category}</div>
          <h3 className="lightbox__title">{item.title}</h3>
          <p className="lightbox__sub">{item.sub}</p>
          <div className="lightbox__palette">
            {item.palette.map(c => (
              <div key={c} style={{ width:22, height:22, borderRadius:'50%', background:c, border:'2px solid white', boxShadow:'0 2px 6px rgba(0,0,0,0.15)' }}/>
            ))}
          </div>
          <button className="lightbox__close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Close
          </button>
        </div>
      </motion.div>
      <style>{`
        .lightbox {
          position: fixed; inset: 0; z-index: 10000;
          background: rgba(0,0,0,0.85);
          display: flex; align-items: center; justify-content: center;
          padding: 24px;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }
        .lightbox__card {
          background: white; max-width: 860px; width: 100%;
          display: grid; grid-template-columns: 1fr 280px;
          overflow: hidden; max-height: 90vh;
        }
        .lightbox__image { overflow: hidden; aspect-ratio: 1/1.1; }
        .lightbox__info {
          padding: 40px 32px;
          display: flex; flex-direction: column; gap: 12px;
          background: var(--cloud-white);
          overflow-y: auto;
        }
        .lightbox__cat {
          font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase;
          color: var(--accent-teal); font-weight: 600;
        }
        .lightbox__title {
          font-family: var(--font-display); font-size: 28px;
          font-weight: 300; color: var(--text-dark); line-height: 1.1;
        }
        .lightbox__sub {
          font-size: 13px; color: var(--text-light); line-height: 1.6;
        }
        .lightbox__palette {
          display: flex; gap: 8px; margin-top: 8px;
        }
        .lightbox__close {
          display: flex; align-items: center; gap: 8px;
          margin-top: auto; padding: 12px 0;
          font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--text-light); cursor: none;
          border-top: 1px solid rgba(0,0,0,0.08);
          background: none; border-left: none; border-right: none; border-bottom: none;
          transition: color 0.3s;
        }
        .lightbox__close:hover { color: var(--text-dark); }
        @media (max-width: 700px) {
          .lightbox__card { grid-template-columns: 1fr; }
          .lightbox__image { aspect-ratio: 1/0.8; }
        }
      `}</style>
    </motion.div>
  )
}

/* ──────────────────────────
   GALLERY HERO
────────────────────────── */
function GalleryHero() {
  return (
    <section className="gallery-hero">
      <div className="gallery-hero__bg">
        <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice" fill="none" style={{width:'100%',height:'100%'}}>
          <defs>
            <linearGradient id="ghSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0d47a1"/><stop offset="60%" stopColor="#1976d2"/>
              <stop offset="100%" stopColor="#81d4fa"/>
            </linearGradient>
          </defs>
          <rect width="1440" height="400" fill="url(#ghSky)"/>
          {[[100,80,100,36],[500,60,120,40],[900,90,90,32],[1300,70,100,36]].map(([x,y,rx,ry],i)=>(
            <g key={i}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="white" opacity="0.7"/>
              <ellipse cx={x+30} cy={y-12} rx={rx*0.55} ry={ry*0.65} fill="white" opacity="0.8"/></g>
          ))}
          <path d="M0 280 Q360 240 720 268 Q1080 296 1440 260 L1440 400 L0 400Z" fill="#2e7d32" opacity="0.8"/>
          <rect x="0" y="320" width="1440" height="80" fill="#0288d1" opacity="0.5"/>
        </svg>
      </div>
      <div className="gallery-hero__overlay"/>
      <motion.div className="gallery-hero__text container"
        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}>
        <div className="section-label" style={{ color:'rgba(255,255,255,0.55)', justifyContent:'center' }}>
          <span style={{ background:'rgba(255,255,255,0.3)', display:'block', width:32, height:1 }}/>
          Visual Archive
          <span style={{ background:'rgba(255,255,255,0.3)', display:'block', width:32, height:1 }}/>
        </div>
        <h1 className="gallery-hero__title">The <em>Gallery</em></h1>
        <p className="gallery-hero__sub">Life through the lens — carp, ducks, rice fields, and the village that breathes them all</p>
      </motion.div>
      <style>{`
        .gallery-hero {
          position: relative; height: 55vh; min-height: 400px;
          display: flex; align-items: center; justify-content: center; overflow: hidden;
        }
        .gallery-hero__bg { position: absolute; inset: 0; }
        .gallery-hero__overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.5) 100%);
        }
        .gallery-hero__text {
          position: relative; z-index: 1; text-align: center; color: white;
        }
        .gallery-hero__title {
          font-family: var(--font-display);
          font-size: clamp(3.5rem, 9vw, 8rem);
          font-weight: 300; letter-spacing: -0.03em; line-height: 1;
        }
        .gallery-hero__title em { color: var(--accent-gold); font-style: italic; }
        .gallery-hero__sub {
          font-size: clamp(12px,1.4vw,15px); color: rgba(255,255,255,0.6);
          max-width: 480px; margin: 16px auto 0; letter-spacing: 0.05em; line-height: 1.7;
        }
      `}</style>
    </section>
  )
}

/* ──────────────────────────
   MASONRY GRID
────────────────────────── */
function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxItem, setLightboxItem] = useState(null)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  const filtered = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(i => i.category === activeFilter)

  const spanClass = { tall: 'grid-tall', wide: 'grid-wide', square: '' }

  return (
    <section className="gallery-grid-section" ref={ref}>
      <div className="container">
        {/* Filter bar */}
        <motion.div className="gallery-filter"
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}>
          {categories.map(cat => (
            <button key={cat} className={`gallery-filter__btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}>
              {cat === 'all' ? 'All Works' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              <span className="gallery-filter__count">
                {cat === 'all' ? galleryItems.length : galleryItems.filter(i => i.category === cat).length}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Masonry */}
        <motion.div className="gallery-masonry" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                className={`gallery-item ${spanClass[item.span] || ''}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => setLightboxItem(item)}>
                <div className="gallery-item__scene">{item.scene}</div>
                <div className="gallery-item__info">
                  <div className="gallery-item__cat">{item.category}</div>
                  <div className="gallery-item__title">{item.title}</div>
                  <div className="gallery-item__sub">{item.sub}</div>
                </div>
                <div className="gallery-item__hover-overlay">
                  <div className="gallery-item__hover-icon">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <circle cx="16" cy="16" r="15" stroke="white" strokeWidth="1.5"/>
                      <path d="M10 16h12M16 10v12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="gallery-item__hover-text">{item.title}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)}/>}
      </AnimatePresence>

      <style>{`
        .gallery-grid-section {
          padding: var(--section-pad) 0;
          background: var(--cloud-white);
        }
        .gallery-filter {
          display: flex; gap: 8px; flex-wrap: wrap;
          margin-bottom: 52px;
        }
        .gallery-filter__btn {
          display: flex; align-items: center; gap: 8px;
          padding: 10px 20px;
          border: 1px solid rgba(0,0,0,0.1);
          background: white;
          font-family: var(--font-body); font-size: 11.5px;
          font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--text-light); cursor: none;
          transition: all 0.3s var(--ease-cinematic);
        }
        .gallery-filter__btn:hover { border-color: var(--text-dark); color: var(--text-dark); }
        .gallery-filter__btn.active {
          background: var(--text-dark); color: white; border-color: var(--text-dark);
        }
        .gallery-filter__count {
          font-size: 9px; background: rgba(255,255,255,0.2);
          padding: 1px 6px; border-radius: 10px;
        }
        .gallery-filter__btn.active .gallery-filter__count { background: rgba(255,255,255,0.2); }
        .gallery-filter__btn:not(.active) .gallery-filter__count { background: var(--sky-horizon); color: var(--text-light); }

        .gallery-masonry {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: 320px;
          gap: 16px;
        }
        .gallery-item {
          position: relative; overflow: hidden;
          cursor: none; background: var(--sky-horizon);
          transition: box-shadow 0.4s var(--ease-cinematic);
        }
        .gallery-item.grid-tall { grid-row: span 2; }
        .gallery-item.grid-wide { grid-column: span 2; }
        .gallery-item:hover { box-shadow: 0 20px 60px rgba(0,0,0,0.16); }

        .gallery-item__scene {
          position: absolute; inset: 0; overflow: hidden;
          transition: transform 0.6s var(--ease-cinematic);
        }
        .gallery-item:hover .gallery-item__scene { transform: scale(1.04); }

        .gallery-item__info {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 32px 24px 24px;
          background: linear-gradient(0deg, rgba(0,0,0,0.7) 0%, transparent 100%);
          transform: translateY(60px);
          transition: transform 0.4s var(--ease-cinematic);
        }
        .gallery-item:hover .gallery-item__info { transform: translateY(0); }
        .gallery-item__cat {
          font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase;
          color: var(--accent-gold); margin-bottom: 4px;
        }
        .gallery-item__title {
          font-family: var(--font-display); font-size: 20px;
          font-weight: 300; color: white; margin-bottom: 4px;
        }
        .gallery-item__sub { font-size: 11px; color: rgba(255,255,255,0.6); }

        .gallery-item__hover-overlay {
          position: absolute; inset: 0;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 12px; opacity: 0;
          transition: opacity 0.3s;
          background: rgba(26,37,47,0.2);
        }
        .gallery-item:hover .gallery-item__hover-overlay { opacity: 1; }
        .gallery-item__hover-text {
          font-family: var(--font-display); font-size: 18px;
          color: white; font-style: italic;
        }

        @media (max-width: 900px) {
          .gallery-masonry { grid-template-columns: repeat(2,1fr); grid-auto-rows: 260px; }
          .gallery-item.grid-wide { grid-column: span 1; }
        }
        @media (max-width: 580px) {
          .gallery-masonry { grid-template-columns: 1fr; grid-auto-rows: 300px; }
          .gallery-item.grid-tall { grid-row: span 1; }
        }
      `}</style>
    </section>
  )
}

/* ──────────────────────────
   PAGE
────────────────────────── */
export default function GalleryPage() {
  useEffect(() => { window.scrollTo({ top: 0 }) }, [])
  return (
    <motion.main className="page-wrapper"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}>
      <GalleryHero />
      <GalleryGrid />
    </motion.main>
  )
}