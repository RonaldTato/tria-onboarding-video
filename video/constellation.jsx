// Referral constellation - animated spiral tree of ambassadors
// You (Diamond) sit at center; rings expand outward with referrals.
// Glowing pulse-dots travel UP the edges from leaves to you (commission flow).

const { useMemo: useMemoT } = React;

function Constellation({
  buildProgress = 0,    // 0..1 nodes appear from center outward
  flowProgress = 0,     // 0..1 commission pulses travel inward
  cameraZoom = 1,       // overall scale
  cameraX = 0,
  cameraY = 0,
  size = 1080,
}) {
  // Generate a deterministic referral graph: 1 center, 6 first ring,
  // 3 each second ring (18), 2 each third ring (36) = 61 nodes.
  const nodes = useMemoT(() => {
    const out = [{ id: 'me', ring: 0, angle: 0, x: 0, y: 0, parent: null, tier: 'diamond' }];
    let s = 7;
    const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

    const ring1Count = 6;
    const ring1R = 150;
    for (let i = 0; i < ring1Count; i++) {
      const a = (i / ring1Count) * Math.PI * 2 - Math.PI / 2;
      const jitter = (rand() - 0.5) * 0.1;
      out.push({
        id: `r1-${i}`, ring: 1,
        angle: a + jitter,
        x: Math.cos(a + jitter) * ring1R,
        y: Math.sin(a + jitter) * ring1R,
        parent: 'me',
        tier: ['gold','platinum','gold','silver','platinum','gold'][i],
      });
    }

    // ring 2: 3 children per ring1 node
    const ring2R = 280;
    out.filter(n => n.ring === 1).forEach((p, pi) => {
      for (let j = 0; j < 3; j++) {
        const spread = 0.55;
        const a = p.angle + (j - 1) * spread / 3 + (rand() - 0.5) * 0.08;
        out.push({
          id: `r2-${pi}-${j}`, ring: 2, angle: a,
          x: Math.cos(a) * ring2R, y: Math.sin(a) * ring2R,
          parent: p.id,
          tier: ['silver','gold','bronze','silver','silver','gold','bronze'][Math.floor(rand()*7)],
        });
      }
    });

    // ring 3: 2 children per ring2 node
    const ring3R = 410;
    out.filter(n => n.ring === 2).forEach((p, pi) => {
      for (let j = 0; j < 2; j++) {
        const spread = 0.28;
        const a = p.angle + (j - 0.5) * spread + (rand() - 0.5) * 0.06;
        out.push({
          id: `r3-${pi}-${j}`, ring: 3, angle: a,
          x: Math.cos(a) * ring3R, y: Math.sin(a) * ring3R,
          parent: p.id,
          tier: ['bronze','silver','bronze','bronze','silver'][Math.floor(rand()*5)],
        });
      }
    });

    // ring 4: scatter for depth
    const ring4R = 520;
    out.filter(n => n.ring === 3).forEach((p, pi) => {
      if (rand() < 0.6) {
        const a = p.angle + (rand() - 0.5) * 0.12;
        out.push({
          id: `r4-${pi}`, ring: 4, angle: a,
          x: Math.cos(a) * ring4R, y: Math.sin(a) * ring4R,
          parent: p.id, tier: 'bronze',
        });
      }
    });

    return out;
  }, []);

  const tierColor = {
    bronze:   '#c07830',
    silver:   '#b8c0cc',
    gold:     '#d4a85a',
    platinum: '#a0a8ff',
    diamond:  '#22d3ee',
  };

  const tierSize = {
    bronze: 6, silver: 7, gold: 9, platinum: 11, diamond: 22,
  };

  // node visibility based on ring + buildProgress
  // Each ring appears in sequence: 0..0.2 ring0, 0.15..0.4 ring1, etc.
  const nodeAlpha = (ring) => {
    const starts = [0, 0.05, 0.25, 0.45, 0.65];
    const ends   = [0.1, 0.4, 0.6, 0.8, 0.95];
    const s = starts[ring], e = ends[ring];
    return Math.max(0, Math.min(1, (buildProgress - s) / (e - s)));
  };

  const t = useTime();

  return (
    <div style={{
      position:'absolute', inset: 0, overflow:'hidden',
      transform: `translate(${cameraX}px, ${cameraY}px) scale(${cameraZoom})`,
      transformOrigin: 'center center',
    }}>
      <svg
        width={size} height={size}
        viewBox={`${-size/2} ${-size/2} ${size} ${size}`}
        style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%, -50%)', overflow:'visible' }}
      >
        <defs>
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(34,211,238,0.45)"/>
            <stop offset="50%" stopColor="rgba(34,211,238,0.12)"/>
            <stop offset="100%" stopColor="rgba(34,211,238,0)"/>
          </radialGradient>
          <radialGradient id="auraGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(212,168,90,0.18)"/>
            <stop offset="100%" stopColor="rgba(212,168,90,0)"/>
          </radialGradient>
          {/* glow filter */}
          <filter id="nodeGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Background aura */}
        <circle cx="0" cy="0" r={420} fill="url(#auraGold)" opacity={buildProgress}/>
        <circle cx="0" cy="0" r={180} fill="url(#centerGlow)" opacity={buildProgress}/>

        {/* Ring guides — faint concentric circles */}
        {[150, 280, 410, 520].map((r, i) => (
          <circle key={r} cx="0" cy="0" r={r} fill="none"
            stroke="rgba(255,255,255,0.04)" strokeWidth="1"
            strokeDasharray="2 6"
            opacity={nodeAlpha(i + 1) * 0.8}
          />
        ))}

        {/* Edges parent→child */}
        {nodes.filter(n => n.parent).map((n, i) => {
          const p = nodes.find(x => x.id === n.parent);
          const a = nodeAlpha(n.ring);
          if (a < 0.01) return null;
          // pulse position on edge
          const pulse = (t * 0.4 + i * 0.13) % 1;
          // commission flow: dot travels parent <- child
          const fx = p.x + (n.x - p.x) * (1 - pulse);
          const fy = p.y + (n.y - p.y) * (1 - pulse);
          return (
            <g key={n.id} opacity={a}>
              <line x1={p.x} y1={p.y} x2={n.x} y2={n.y}
                stroke="rgba(212,168,90,0.18)" strokeWidth="1"/>
              {flowProgress > 0 && (
                <circle cx={fx} cy={fy} r={2.2}
                  fill={tierColor[n.tier]}
                  opacity={flowProgress * 0.9}
                  filter="url(#nodeGlow)"
                />
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((n) => {
          const a = nodeAlpha(n.ring);
          if (a < 0.01) return null;
          const r = tierSize[n.tier];
          const c = tierColor[n.tier];
          // gentle breathing
          const breath = 1 + 0.06 * Math.sin(t * 1.5 + n.angle * 3 + n.ring);
          if (n.id === 'me') {
            // hero center — diamond core
            return (
              <g key={n.id} opacity={a}>
                <circle cx="0" cy="0" r={32 * breath} fill="rgba(34,211,238,0.12)"/>
                <circle cx="0" cy="0" r={22 * breath} fill="rgba(34,211,238,0.25)"/>
                {/* Tria T-symbol in center */}
                <rect x="-14" y="-14" width="28" height="28" rx="7" fill="#0a0a0a" stroke={c} strokeWidth="1.5"/>
                <path d="M -7 -7 L 5 -3 L 5 1 L -2 -1 L -2 8 L -7 6 Z" fill="#fff"/>
                <path d="M 1 -1 L 8 -4 L 8 4 L 1 7 Z" fill="#fff"/>
              </g>
            );
          }
          return (
            <g key={n.id} opacity={a}>
              <circle cx={n.x} cy={n.y} r={r * 1.8 * breath} fill={c} opacity="0.18"/>
              <circle cx={n.x} cy={n.y} r={r * breath} fill={c}
                stroke="rgba(255,255,255,0.6)" strokeWidth="0.6"
                filter="url(#nodeGlow)"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

Object.assign(window, { Constellation });
