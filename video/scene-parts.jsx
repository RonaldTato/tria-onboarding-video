// Tria Onboarding — scene building blocks

const { useState, useEffect, useRef, useMemo } = React;

// LocalSprite: like Sprite but its start/end are relative to the PARENT sprite's
// localTime, not the global timeline. Use this for nested timing within a scene.
function LocalSprite({ start = 0, end = Infinity, children, keepMounted = false }) {
  const parent = useSprite();
  const visible = parent.localTime >= start && parent.localTime <= end;
  if (!visible && !keepMounted) return null;
  const duration = end - start;
  const localTime = Math.max(0, parent.localTime - start);
  const progress = duration > 0 && isFinite(duration) ? Math.max(0, Math.min(1, localTime / duration)) : 0;
  const value = { localTime, progress, duration, visible };
  return (
    <SpriteContext.Provider value={value}>
      {typeof children === 'function' ? children(value) : children}
    </SpriteContext.Provider>
  );
}
window.LocalSprite = LocalSprite;
const TRIA_BG = '#0a0a0a';
const TRIA_FG = '#f4f4f5';
const TRIA_GOLD = '#d4a85a';
const TRIA_GOLD_DEEP = '#8a6a2f';
const TRIA_VIOLET = '#a865ff';
const TRIA_VIOLET_DEEP = '#6a57ff';
const TRIA_CYAN = '#22d3ee';

// ───────────────────────────────────────────────────────────────
// Tria Chevron logo rebuilt from SVG paths (matches brand symbol)
// Three chevrons stacked: top-left, top-right, bottom-left.
// Each chevron is a rhombic arrow form.
// ───────────────────────────────────────────────────────────────
function TriaSymbol({ size = 200, opacity = 1, dismantle = 0, glow = 0 }) {
  // dismantle ∈ [0,1]: at 1 the three chevrons fly apart
  const off = dismantle * size * 0.4;
  const rot = dismantle * 25;
  const s = size;
  return (
    <svg width={s} height={s} viewBox="0 0 200 200" style={{ opacity, overflow:'visible' }}>
      <defs>
        <filter id="tria-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={4 + glow * 8} result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* Rounded square container */}
      <rect x="0" y="0" width="200" height="200" rx="40" fill="#0a0a0a"
        stroke={`rgba(212, 168, 90, ${0.3 * (1 - dismantle)})`} strokeWidth="1"/>

      {/* Top-left chevron */}
      <g transform={`translate(${-off}, ${-off * 0.8}) rotate(${-rot} 60 60)`} filter={glow > 0 ? 'url(#tria-glow)' : undefined}>
        <path d="M50 50 L105 72 L105 105 L80 95 L80 155 L50 143 L50 50 Z" fill="white"/>
      </g>
      {/* Top-right chevron */}
      <g transform={`translate(${off}, ${-off * 0.6}) rotate(${rot} 140 70)`} filter={glow > 0 ? 'url(#tria-glow)' : undefined}>
        <path d="M115 78 L160 60 L160 110 C160 115 156 119 152 121 L115 135 L115 78 Z" fill="white"/>
      </g>
      {/* Bottom-left chevron (foot) */}
      <g transform={`translate(${-off * 0.3}, ${off}) rotate(${-rot * 0.5} 70 150)`} filter={glow > 0 ? 'url(#tria-glow)' : undefined}>
        <path d="M95 115 L80 108 L80 152 L95 158 L95 115 Z" fill="white"/>
      </g>
    </svg>
  );
}

// Animated starfield background
function Starfield({ seed = 1, count = 80, drift = 0, intensity = 1 }) {
  const stars = useMemo(() => {
    let s = seed;
    const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    return Array.from({ length: count }, () => ({
      x: rand() * 100,
      y: rand() * 100,
      r: 0.4 + rand() * 1.4,
      o: 0.2 + rand() * 0.6,
      tw: rand(),
    }));
  }, [seed, count]);
  const t = useTime();
  return (
    <div style={{ position:'absolute', inset: 0, overflow:'hidden', pointerEvents:'none' }}>
      {stars.map((st, i) => {
        const twinkle = 0.5 + 0.5 * Math.sin(t * 2 + st.tw * 10);
        return (
          <div key={i} style={{
            position:'absolute',
            left: `${st.x}%`, top: `${(st.y + drift * st.tw) % 100}%`,
            width: st.r * 2, height: st.r * 2,
            borderRadius:'50%',
            background: '#fff',
            opacity: st.o * twinkle * intensity,
            boxShadow: `0 0 ${st.r * 3}px rgba(255,255,255,${st.o * 0.5})`,
          }}/>
        );
      })}
    </div>
  );
}

// Radial vignette + gold/violet aurora glow
function Aurora({ intensity = 1, hue = 'gold' }) {
  const c1 = hue === 'gold' ? 'rgba(212, 168, 90, 0.22)'
           : hue === 'violet' ? 'rgba(168, 101, 255, 0.22)'
           : 'rgba(34, 211, 238, 0.18)';
  const c2 = hue === 'gold' ? 'rgba(138, 106, 47, 0.12)'
           : hue === 'violet' ? 'rgba(106, 87, 255, 0.14)'
           : 'rgba(16, 134, 160, 0.10)';
  return (
    <div style={{
      position:'absolute', inset: 0, pointerEvents:'none',
      background: `
        radial-gradient(80% 50% at 50% 100%, ${c1} 0%, transparent 60%),
        radial-gradient(60% 40% at 20% 20%, ${c2} 0%, transparent 60%),
        radial-gradient(60% 40% at 80% 30%, ${c2} 0%, transparent 60%)
      `,
      opacity: intensity,
    }}/>
  );
}

// Phone bezel 9:16 — we render ONTO the stage which is already 9:16,
// so the phone is "implied" for some scenes and explicit for others.
function PhoneBezel({ width = 560, height = 1160, children }) {
  return (
    <div style={{
      width, height, borderRadius: 60,
      background: '#000',
      border: '8px solid #111',
      boxShadow: '0 40px 100px rgba(0,0,0,0.7), 0 0 0 2px rgba(255,255,255,0.04) inset',
      position:'relative', overflow:'hidden',
    }}>
      {/* Dynamic island */}
      <div style={{
        position:'absolute', top: 18, left:'50%', transform:'translateX(-50%)',
        width: 120, height: 34, background:'#000', borderRadius: 20, zIndex: 20,
      }}/>
      {/* Status bar time */}
      <div style={{
        position:'absolute', top: 24, left: 30, fontSize: 14, color:'#fff',
        fontFamily:'system-ui', fontWeight: 600, zIndex: 20,
      }}>9:41</div>
      <div style={{
        position:'absolute', top: 24, right: 30, fontSize: 13, color:'#fff',
        fontFamily:'system-ui', fontWeight: 500, zIndex: 20,
        display:'flex', gap: 5, alignItems:'center',
      }}>
        <span>•••</span><span>▲</span><span>█</span>
      </div>
      {children}
    </div>
  );
}

// The black-gold Tria card
function TriaCard({ width = 480, height = 300, name = 'Peter Mckinnon', tilt = 0, shimmer = 0 }) {
  const w = width, h = height;
  return (
    <div style={{
      width: w, height: h,
      borderRadius: 22,
      background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1410 55%, #0c0c0c 100%)',
      position:'relative', overflow:'hidden',
      boxShadow: `0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(212,168,90,0.4)`,
      transform: `rotateY(${tilt}deg)`, transformStyle:'preserve-3d',
    }}>
      {/* gold arc */}
      <svg width={w} height={h} style={{ position:'absolute', inset: 0 }} viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d4a85a"/>
            <stop offset="50%" stopColor="#f5d98f"/>
            <stop offset="100%" stopColor="#8a6a2f"/>
          </linearGradient>
        </defs>
        <path d={`M ${w*0.15} 0 Q ${w*0.35} ${h*0.55}, 0 ${h}`} stroke="url(#goldGrad)" strokeWidth="2" fill="none" opacity="0.85"/>
        <path d={`M ${w*0.42} ${h*0.58} Q ${w*0.85} ${h*0.3}, ${w} ${h*0.85}`} stroke="url(#goldGrad)" strokeWidth="2" fill="none" opacity="0.85"/>
      </svg>

      {/* Shimmer sweep */}
      <div style={{
        position:'absolute', inset: 0,
        background: `linear-gradient(${100 + shimmer * 60}deg, transparent 40%, rgba(212,168,90,${0.18 * shimmer}) 50%, transparent 60%)`,
        mixBlendMode: 'screen',
        pointerEvents:'none',
      }}/>

      {/* VISA */}
      <div style={{ position:'absolute', top: 22, left: 24 }}>
        <div style={{ color:'#fff', fontFamily:'Inter, system-ui', fontSize: 24, fontWeight: 900, letterSpacing: '-0.02em', fontStyle:'italic' }}>VISA</div>
        <div style={{ color:'#fff', fontSize: 9, letterSpacing:'0.3em', marginTop: -2, opacity: 0.9 }}>SIGNATURE</div>
      </div>

      {/* Tria lockup */}
      <div style={{ position:'absolute', top: 22, right: 24, display:'flex', alignItems:'center', gap: 6 }}>
        <div style={{
          width: 22, height: 22, borderRadius: 6, background:'#0a0a0a',
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          <TriaSymbol size={18}/>
        </div>
        <span style={{ color:'#fff', fontWeight: 700, fontSize: 18, letterSpacing:'-0.02em' }}>tria</span>
      </div>

      {/* chip */}
      <div style={{
        position:'absolute', left: 24, top: 84,
        width: 44, height: 34, borderRadius: 6,
        background: 'linear-gradient(135deg, #d4c89a, #8a7a4a)',
        boxShadow:'inset 0 0 0 1px rgba(0,0,0,0.3)',
      }}/>

      {/* name */}
      <div style={{
        position:'absolute', right: 24, bottom: 22,
        color:'#d4a85a', fontFamily:'Georgia, serif', fontSize: 18, fontStyle:'italic',
      }}>{name}</div>
    </div>
  );
}

// Tier chip
function TierChip({ tier, active = true, scale = 1 }) {
  const colors = {
    bronze: { c: '#c07830', bg: 'rgba(192, 120, 48, 0.15)' },
    silver: { c: '#b8c0cc', bg: 'rgba(184, 192, 204, 0.15)' },
    gold: { c: '#d4a85a', bg: 'rgba(212, 168, 90, 0.18)' },
    platinum: { c: '#a0a8ff', bg: 'rgba(160, 168, 255, 0.15)' },
    diamond: { c: '#22d3ee', bg: 'rgba(34, 211, 238, 0.20)' },
  };
  const { c, bg } = colors[tier];
  return (
    <div style={{
      padding: `${8*scale}px ${18*scale}px`, borderRadius: 999,
      background: active ? bg : 'rgba(255,255,255,0.04)',
      border: `1.5px solid ${active ? c : 'rgba(255,255,255,0.08)'}`,
      color: active ? c : 'rgba(255,255,255,0.3)',
      fontSize: 14 * scale, fontWeight: 600,
      textTransform:'uppercase', letterSpacing:'0.14em',
      fontFamily:'Inter, system-ui',
      display:'inline-flex', alignItems:'center', gap: 8 * scale,
      boxShadow: active ? `0 0 24px ${c}40, 0 0 0 1px ${c}20 inset` : 'none',
      transition: 'all 0.4s ease',
    }}>
      <span style={{
        width: 8*scale, height: 8*scale, borderRadius:'50%',
        background: c, boxShadow: active ? `0 0 10px ${c}` : 'none',
      }}/>
      {tier}
    </div>
  );
}

// Caption — big display text with optional line wrap
function Caption({ text, x, y, size = 60, color = TRIA_FG, weight = 700, align = 'center', subline, letterSpacing = '-0.03em', width = 1000 }) {
  const { localTime, duration } = useSprite();
  // word-by-word reveal — split on spaces but preserve explicit \n line breaks.
  const lines = text.split('\n');
  let wordIdx = 0;
  return (
    <div style={{
      position:'absolute', left: x, top: y,
      transform: align === 'center' ? 'translateX(-50%)' : 'none',
      textAlign: align, fontFamily:'Inter, system-ui', fontWeight: weight,
      color, fontSize: size, lineHeight: 1.08, letterSpacing,
      width: width,
    }}>
      {lines.map((line, li) => (
        <div key={li}>
          {line.split(' ').map((w) => {
            const i = wordIdx++;
            const delay = i * 0.08;
            const t = Math.max(0, Math.min(1, (localTime - delay) / 0.45));
            const eased = Easing.easeOutCubic(t);
            return (
              <span key={i} style={{
                display:'inline-block', marginRight: '0.24em',
                opacity: eased,
                transform: `translateY(${(1 - eased) * 20}px)`,
                filter: `blur(${(1-eased) * 4}px)`,
              }}>
                {w}
              </span>
            );
          })}
        </div>
      ))}
      {subline && (
        <div style={{
          marginTop: 16, fontSize: size * 0.32, fontWeight: 400,
          color: 'rgba(244,244,245,0.6)', letterSpacing:'0.02em',
        }}>{subline}</div>
      )}
    </div>
  );
}

// Eyebrow label
function Eyebrow({ text, x, y, color = TRIA_GOLD }) {
  const { localTime } = useSprite();
  const t = Math.min(1, localTime / 0.4);
  return (
    <div style={{
      position:'absolute', left: x, top: y, transform:'translateX(-50%)',
      fontSize: 13, letterSpacing:'0.32em', textTransform:'uppercase',
      fontWeight: 600, color, fontFamily:'Inter, system-ui',
      opacity: Easing.easeOutCubic(t),
      display:'flex', alignItems:'center', gap: 12,
    }}>
      <span style={{ width: 24, height: 1, background: color }}/>
      {text}
      <span style={{ width: 24, height: 1, background: color }}/>
    </div>
  );
}

Object.assign(window, {
  TRIA_BG, TRIA_FG, TRIA_GOLD, TRIA_GOLD_DEEP, TRIA_VIOLET, TRIA_VIOLET_DEEP, TRIA_CYAN,
  TriaSymbol, Starfield, Aurora, PhoneBezel, TriaCard, TierChip, Caption, Eyebrow,
});
