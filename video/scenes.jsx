// All scenes for the Tria Onboarding video
// Stage is 1080x1920 (9:16). Total duration ~58s.

// ─── SCENE 1: Cold open (0-5s) ─────────────────────────
function SceneOpen() {
  const { localTime, progress } = useSprite();
  // logo: dismantle 1 -> 0 between 0.4-2s, then hold; lockup wipes in at 2.4
  const dismantle = interpolate([0, 0.5, 2.0, 5], [1.4, 1.4, 0, 0], Easing.easeOutCubic)(localTime);
  const logoScale = interpolate([0, 0.5, 2.4, 4.5, 5], [0.4, 0.6, 1, 1, 0.7], Easing.easeOutCubic)(localTime);
  const logoOpacity = interpolate([0, 0.4, 2.4, 4.5, 5], [0, 1, 1, 1, 0])(localTime);
  const lockupT = Math.max(0, Math.min(1, (localTime - 2.4) / 0.7));
  const lockupExit = Math.max(0, Math.min(1, (localTime - 4.5) / 0.5));

  return (
    <>
      <div style={{
        position:'absolute', inset:0,
        background: 'radial-gradient(60% 50% at 50% 50%, #0e0d12 0%, #050505 80%)',
      }}/>
      <Starfield count={120} intensity={Math.min(1, localTime / 1.2)}/>
      <Aurora intensity={Math.min(1, localTime / 2)} hue="gold"/>

      {/* Logo center */}
      <div style={{
        position:'absolute', left:'50%', top: '38%',
        transform: `translate(-50%, -50%) scale(${logoScale})`,
        opacity: logoOpacity,
      }}>
        <TriaSymbol size={340} dismantle={dismantle} glow={1 - dismantle}/>
      </div>

      {/* Lockup wordmark */}
      <div style={{
        position:'absolute', left:'50%', top: '58%',
        transform: `translate(-50%, ${(1 - lockupT) * 20}px)`,
        opacity: lockupT * (1 - lockupExit),
      }}>
        <div style={{
          fontFamily:'Inter, system-ui', fontSize: 96, fontWeight: 700,
          color: TRIA_FG, letterSpacing:'-0.05em',
        }}>tria</div>
        <div style={{
          marginTop: 8, textAlign:'center',
          fontSize: 16, color: TRIA_GOLD, letterSpacing:'0.42em',
          textTransform:'uppercase', fontWeight: 500,
        }}>
          Ambassador Portal
        </div>
      </div>
    </>
  );
}

// ─── SCENE 2: The Pitch (5-12s) ─────────────────────────
function ScenePitch() {
  const { localTime } = useSprite();
  return (
    <>
      <div style={{ position:'absolute', inset: 0, background:'#050505' }}/>
      <Starfield count={60} intensity={0.6}/>
      <Aurora intensity={0.8} hue="violet"/>

      <LocalSprite start={0.2} end={6.5}>
        <Eyebrow text="Welcome to the inner circle" x="50%" y={520} color={TRIA_VIOLET}/>
      </LocalSprite>

      <LocalSprite start={0.8} end={6.8}>
        <div style={{ position:'absolute', left: '50%', top: 620, transform:'translateX(-50%)' }}>
          <Caption text="One wallet." x={0} y={0} size={120} weight={700} color={TRIA_FG} align="center"/>
        </div>
      </LocalSprite>
      <LocalSprite start={1.6} end={6.8}>
        <div style={{ position:'absolute', left: '50%', top: 770, transform:'translateX(-50%)' }}>
          <Caption text="Every chain." x={0} y={0} size={120} weight={700} color={TRIA_GOLD} align="center"/>
        </div>
      </LocalSprite>
      <LocalSprite start={2.6} end={6.8}>
        <div style={{ position:'absolute', left: '50%', top: 920, transform:'translateX(-50%)' }}>
          <Caption text="Infinite earning." x={0} y={0} size={120} weight={700} color={TRIA_VIOLET} align="center" letterSpacing="-0.04em"/>
        </div>
      </LocalSprite>

      <LocalSprite start={4.5} end={6.8}>
        <div style={{
          position:'absolute', left:'50%', top: 1180, transform:'translateX(-50%)',
          color:'rgba(244,244,245,0.5)', fontSize: 26, letterSpacing:'0.04em',
          textAlign:'center', maxWidth: 700, lineHeight: 1.4,
        }}>
          The first ambassador program where every swipe, trade, and referral pays you forward.
        </div>
      </LocalSprite>
    </>
  );
}

// ─── SCENE 3: The Card (12-22s) ─────────────────────────
function SceneCard() {
  const { localTime, duration } = useSprite();
  // card flies in, rotates from 60deg to 0
  const tilt = interpolate([0, 1.6, 3.5, duration - 0.6, duration],
    [55, 0, -10, -10, -30], Easing.easeOutCubic)(localTime);
  const cardY = interpolate([0, 1.6], [800, 0], Easing.easeOutBack)(localTime);
  const cardScale = interpolate([0, 1.6, duration - 0.6, duration], [0.4, 1, 1, 0.85], Easing.easeOutCubic)(localTime);
  const cardOpacity = interpolate([0, 0.5, duration - 0.5, duration], [0, 1, 1, 0])(localTime);
  const shimmer = Math.max(0, Math.sin((localTime - 2.2) * 1.5));

  const pills = [
    { t: 'Zero FX fees', sub: 'Spend in 180+ countries', delay: 3.4, x: 80, y: 1080 },
    { t: '6% cashback', sub: 'On every swipe, in $TRIA', delay: 4.1, x: 540, y: 1080 },
    { t: '1000+ tokens', sub: 'Spend any coin, anywhere', delay: 4.8, x: 80, y: 1280 },
    { t: 'No annual fee', sub: 'Diamond holders', delay: 5.5, x: 540, y: 1280 },
  ];

  return (
    <>
      <div style={{
        position:'absolute', inset:0,
        background: 'radial-gradient(70% 50% at 50% 30%, #1a1410 0%, #050505 75%)',
      }}/>
      <Starfield count={40} intensity={0.4}/>

      <LocalSprite start={0.4} end={duration - 0.5}>
        <Eyebrow text="The Tria Card" x="50%" y={140} color={TRIA_GOLD}/>
      </LocalSprite>

      <LocalSprite start={0.7} end={duration - 0.5}>
        <Caption text={"Black-Gold.\nVisa Signature."} x={540} y={210} width={900} size={86} weight={700} color={TRIA_FG} align="center"/>
      </LocalSprite>

      {/* Card */}
      <div style={{
        position:'absolute', left:'50%', top: 540,
        transform: `translate(-50%, ${cardY}px) perspective(1200px) rotateY(${tilt}deg) scale(${cardScale})`,
        opacity: cardOpacity, transformStyle:'preserve-3d',
      }}>
        <TriaCard width={760} height={470} shimmer={shimmer}/>
      </div>

      {/* Feature pills */}
      {pills.map((p, i) => (
        <LocalSprite key={i} start={p.delay} end={duration - 0.4}>
          {({ localTime: lt }) => {
            const t = Math.min(1, lt / 0.5);
            const e = Easing.easeOutBack(t);
            return (
              <div style={{
                position:'absolute', left: p.x, top: p.y,
                width: 460, padding: '20px 24px',
                background:'rgba(20, 16, 10, 0.7)',
                border:'1px solid rgba(212,168,90,0.25)',
                borderRadius: 18,
                opacity: t, transform: `translateY(${(1-e)*30}px) scale(${0.85 + e*0.15})`,
                backdropFilter:'blur(8px)',
              }}>
                <div style={{
                  color: TRIA_GOLD, fontSize: 30, fontWeight: 700, letterSpacing:'-0.02em',
                }}>{p.t}</div>
                <div style={{ color:'rgba(244,244,245,0.55)', fontSize: 18, marginTop: 6 }}>{p.sub}</div>
              </div>
            );
          }}
        </LocalSprite>
      ))}
    </>
  );
}

// ─── SCENE 4: Tier Ladder (22-32s) ─────────────────────────
function SceneTiers() {
  const { localTime, duration } = useSprite();
  const tiers = ['bronze','silver','gold','platinum','diamond'];
  // climb timing: each tier activates 0.7s apart
  const activeIndex = Math.min(4, Math.floor((localTime - 1.4) / 0.75));

  // earnings counter
  const target = 48720;
  const counter = Math.floor(interpolate([0, 1.4, duration - 0.5], [0, 0, target], Easing.easeOutQuart)(localTime));

  return (
    <>
      <div style={{ position:'absolute', inset: 0, background:'#050505' }}/>
      <Starfield count={50} intensity={0.5}/>
      <Aurora intensity={0.6} hue="cyan"/>

      <LocalSprite start={0.3} end={duration - 0.5}>
        <Eyebrow text="Climb the ranks" x="50%" y={160} color={TRIA_CYAN}/>
      </LocalSprite>
      <LocalSprite start={0.6} end={duration - 0.5}>
        <Caption text={"Five tiers.\nOne destination."} x={540} y={220} width={900} size={78} weight={700} color={TRIA_FG} align="center"/>
      </LocalSprite>

      {/* Vertical ladder */}
      <div style={{
        position:'absolute', left:'50%', top: 440,
        transform:'translateX(-50%)',
        display:'flex', flexDirection:'column-reverse', gap: 26,
        alignItems:'center',
      }}>
        {tiers.map((tier, i) => {
          const active = i <= activeIndex;
          // pulse the just-activated one
          const justNow = i === activeIndex && localTime - (1.6 + i * 0.85) < 0.8;
          return (
            <div key={tier} style={{
              transform: `scale(${active ? (justNow ? 1.15 : 1) : 0.85})`,
              transition:'transform 0.45s cubic-bezier(.2,.8,.2,1.4)',
            }}>
              <TierChip tier={tier} active={active} scale={1.6}/>
            </div>
          );
        })}
      </div>

      {/* Earnings counter */}
      <LocalSprite start={1.4} end={duration - 0.4}>
        <div style={{
          position:'absolute', left:'50%', bottom: 180, transform:'translateX(-50%)',
          textAlign:'center',
        }}>
          <div style={{
            fontSize: 18, color:'rgba(244,244,245,0.5)', letterSpacing:'0.32em',
            textTransform:'uppercase', marginBottom: 12,
          }}>Lifetime earnings</div>
          <div style={{
            fontFamily:'Inter, system-ui', fontVariantNumeric:'tabular-nums',
            fontSize: 110, fontWeight: 700, color: TRIA_GOLD,
            letterSpacing:'-0.04em', lineHeight: 1,
          }}>
            ${counter.toLocaleString()}
          </div>
          <div style={{
            marginTop: 14, fontSize: 22, color:'rgba(244,244,245,0.5)',
          }}>Paid daily, on-chain.</div>
        </div>
      </LocalSprite>
    </>
  );
}

// ─── SCENE 5: The Constellation (32-44s) ─────────────────────────
function SceneConstellation() {
  const { localTime, duration } = useSprite();

  // Camera pulls back as nodes build out
  const zoom = interpolate([0, 1.0, 4.5, duration], [2.4, 1.6, 0.95, 0.95], Easing.easeOutCubic)(localTime);
  const buildP = interpolate([0, 0.5, 5.5], [0, 0.05, 1], Easing.easeInOutCubic)(localTime);
  const flowP = interpolate([4.5, 5.5, duration - 0.4, duration], [0, 1, 1, 0])(localTime);

  return (
    <>
      <div style={{
        position:'absolute', inset:0,
        background: 'radial-gradient(60% 60% at 50% 50%, #0a1014 0%, #050505 75%)',
      }}/>
      <Starfield count={80} intensity={0.45}/>

      <div style={{ position:'absolute', left: 0, top: 280, width:'100%', height: 1080 }}>
        <Constellation
          buildProgress={buildP}
          flowProgress={flowP}
          cameraZoom={zoom}
          size={1080}
        />
      </div>

      {/* Eyebrow + title at top */}
      <LocalSprite start={0.3} end={duration - 0.4}>
        <Eyebrow text="Your network. Your wealth." x="50%" y={140} color={TRIA_CYAN}/>
      </LocalSprite>
      <LocalSprite start={0.7} end={4.5}>
        <Caption text="Refer one friend." x={540} y={220} width={900} size={72} weight={700} color={TRIA_FG} align="center"/>
      </LocalSprite>
      <LocalSprite start={4.6} end={duration - 0.4}>
        <Caption text="Earn from thousands." x={540} y={220} width={900} size={72} weight={700} color={TRIA_GOLD} align="center"/>
      </LocalSprite>

      {/* Stats bar bottom */}
      <LocalSprite start={6} end={duration - 0.3}>
        <div style={{
          position:'absolute', left:'50%', bottom: 160, transform:'translateX(-50%)',
          display:'flex', gap: 56,
        }}>
          {[
            { v: '6 levels', l: 'Deep referral tree' },
            { v: '12.5%', l: 'Top commission rate' },
            { v: 'Real-time', l: 'On-chain payouts' },
          ].map((s, i) => (
            <div key={i} style={{ textAlign:'center' }}>
              <div style={{ fontSize: 36, fontWeight: 700, color: TRIA_FG, letterSpacing:'-0.02em' }}>{s.v}</div>
              <div style={{ fontSize: 16, color:'rgba(244,244,245,0.45)', marginTop: 4, letterSpacing:'0.04em' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </LocalSprite>
    </>
  );
}

// ─── SCENE 6: Commission flow callout (44-50s) ─────────────────────────
function SceneFlow() {
  const { localTime, duration } = useSprite();

  return (
    <>
      <div style={{
        position:'absolute', inset:0,
        background: 'radial-gradient(60% 40% at 50% 30%, #1a1410 0%, #050505 80%)',
      }}/>
      <Starfield count={50} intensity={0.5}/>
      <Aurora intensity={0.7} hue="gold"/>

      <LocalSprite start={0.2} end={duration - 0.4}>
        <Eyebrow text="It all flows up" x="50%" y={200} color={TRIA_GOLD}/>
      </LocalSprite>

      <LocalSprite start={0.5} end={duration - 0.4}>
        <Caption
          text={"Every trade.\nEvery swipe.\nEvery signup."}
          x={540} y={290} width={900} size={64} weight={700} color={TRIA_FG} align="center"
        />
      </LocalSprite>

      {/* Big arrow ascending stack */}
      <div style={{
        position:'absolute', left: '50%', top: 820, transform:'translateX(-50%)',
        display:'flex', flexDirection:'column', alignItems:'center', gap: 18,
      }}>
        {[
          { label: 'Their friend swipes a card', tier:'bronze', delay: 1.8 },
          { label: 'Their referral earns 1%', tier:'silver', delay: 2.4 },
          { label: 'You earn 1.5% on top', tier:'gold', delay: 3.0 },
          { label: 'Diamond override 2%', tier:'diamond', delay: 3.6 },
        ].map((row, i) => (
          <LocalSprite key={i} start={row.delay} end={duration - 0.3}>
            {({ localTime: lt }) => {
              const t = Math.min(1, lt / 0.5);
              const e = Easing.easeOutCubic(t);
              return (
                <div style={{
                  display:'flex', alignItems:'center', gap: 20,
                  opacity: t, transform:`translateY(${(1-e)*20}px)`,
                  padding:'16px 28px', borderRadius: 999,
                  background:'rgba(20,16,10,0.6)',
                  border:'1px solid rgba(212,168,90,0.18)',
                  backdropFilter:'blur(8px)',
                }}>
                  <TierChip tier={row.tier} scale={1.1}/>
                  <div style={{ color: TRIA_FG, fontSize: 28, fontWeight: 500 }}>{row.label}</div>
                </div>
              );
            }}
          </LocalSprite>
        ))}
      </div>

      {/* Big arrow up */}
      <LocalSprite start={4.2} end={duration - 0.3}>
        {({ localTime: lt }) => {
          const t = Math.min(1, lt / 0.6);
          const offset = (Math.sin(lt * 2.2) * 8);
          return (
            <svg width="80" height="160" style={{
              position:'absolute', left:'50%', bottom: 220, transform:`translate(-50%, ${offset}px)`,
              opacity: t,
            }}>
              <defs>
                <linearGradient id="arrowGold" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="rgba(212,168,90,0)"/>
                  <stop offset="50%" stopColor="rgba(212,168,90,0.7)"/>
                  <stop offset="100%" stopColor="rgba(245,217,143,1)"/>
                </linearGradient>
              </defs>
              <path d="M 40 150 L 40 30 M 40 30 L 18 60 M 40 30 L 62 60"
                stroke="url(#arrowGold)" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          );
        }}
      </LocalSprite>
    </>
  );
}

// ─── SCENE 7: CTA (50-58s) ─────────────────────────
function SceneCTA() {
  const { localTime, duration } = useSprite();
  const logoScale = interpolate([0, 0.8], [0.6, 1], Easing.easeOutBack)(localTime);
  const titleT = Math.min(1, Math.max(0, (localTime - 0.6) / 0.6));
  const ctaT = Math.min(1, Math.max(0, (localTime - 1.6) / 0.5));
  const codeT = Math.min(1, Math.max(0, (localTime - 2.4) / 0.5));
  const glow = 0.5 + 0.5 * Math.sin(localTime * 1.5);

  return (
    <>
      <div style={{
        position:'absolute', inset:0,
        background: 'radial-gradient(70% 60% at 50% 50%, #14101a 0%, #050505 80%)',
      }}/>
      <Starfield count={120} intensity={0.7}/>
      <Aurora intensity={1} hue="violet"/>

      <div style={{
        position:'absolute', left:'50%', top: 480,
        transform: `translate(-50%, -50%) scale(${logoScale})`,
        filter: `drop-shadow(0 0 ${30 + glow * 30}px rgba(212,168,90,0.4))`,
      }}>
        <TriaSymbol size={260} glow={1}/>
      </div>

      <div style={{
        position:'absolute', left:'50%', top: 720, transform:'translateX(-50%)',
        textAlign:'center',
      }}>
        <div style={{
          opacity: titleT, transform:`translateY(${(1-titleT)*16}px)`,
          fontSize: 92, fontWeight: 700, letterSpacing:'-0.04em', color: TRIA_FG, lineHeight: 1.05,
        }}>Become an<br/>Ambassador.</div>
        <div style={{
          marginTop: 20, opacity: titleT,
          fontSize: 24, color:'rgba(244,244,245,0.55)',
        }}>Apply by invitation only.</div>
      </div>

      {/* CTA button */}
      <div style={{
        position:'absolute', left:'50%', top: 1180, transform:`translate(-50%, ${(1-ctaT)*20}px)`,
        opacity: ctaT,
      }}>
        <div style={{
          padding:'26px 64px', borderRadius: 999,
          background: `linear-gradient(135deg, #d4a85a, #f5d98f, #8a6a2f)`,
          color: '#0a0a0a', fontWeight: 700, fontSize: 28, letterSpacing:'0.02em',
          boxShadow: `0 0 ${30 + glow * 40}px rgba(212,168,90,0.5)`,
          fontFamily:'Inter, system-ui',
        }}>
          Request your invite →
        </div>
      </div>

      {/* Invite code */}
      <div style={{
        position:'absolute', left:'50%', top: 1310, transform:'translateX(-50%)',
        opacity: codeT, textAlign:'center',
      }}>
        <div style={{
          fontSize: 14, color:'rgba(244,244,245,0.4)', letterSpacing:'0.32em',
          textTransform:'uppercase', marginBottom: 10,
        }}>or use code</div>
        <div style={{
          fontFamily:'JetBrains Mono, monospace', fontSize: 28, color: TRIA_GOLD,
          letterSpacing:'0.28em', padding: '14px 28px', whiteSpace:'nowrap',
          border:'1px dashed rgba(212,168,90,0.4)', borderRadius: 12,
          display:'inline-block',
        }}>TRIA-VIP-26</div>
      </div>

      <div style={{
        position:'absolute', left:'50%', bottom: 60, transform:'translateX(-50%)',
        fontSize: 16, color:'rgba(244,244,245,0.3)', letterSpacing:'0.12em',
      }}>tria.fi/ambassadors</div>
    </>
  );
}

// ─── Timestamp tracker ─────────────────────────
function TimestampLabel() {
  const t = useTime();
  React.useEffect(() => {
    const root = document.getElementById('video-root');
    if (root) {
      const sec = Math.floor(t);
      root.setAttribute('data-screen-label', `${sec}s`);
    }
  }, [Math.floor(t)]);
  return null;
}

Object.assign(window, {
  SceneOpen, ScenePitch, SceneCard, SceneTiers,
  SceneConstellation, SceneFlow, SceneCTA, TimestampLabel,
});
