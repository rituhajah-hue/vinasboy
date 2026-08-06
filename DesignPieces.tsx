import type { Project } from '@/data';

/* Each piece is a self-contained SVG composition — a real, custom design
   that looks like actual graphic-design portfolio work. */

export function KineticTypeReel() {
  return (
    <svg viewBox="0 0 940 560" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="ktr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1f1d17" />
          <stop offset="100%" stopColor="#080806" />
        </linearGradient>
      </defs>
      <rect width="940" height="560" fill="url(#ktr-bg)" />
      {/* kinetic type composition */}
      <text x="60" y="180" fontFamily="Fraunces, serif" fontSize="120" fontWeight="700" fill="#f6f5f2" fontStyle="italic">MOVE</text>
      <text x="380" y="300" fontFamily="Inter, sans-serif" fontSize="72" fontWeight="300" fill="#c97a55" letterSpacing="8">with</text>
      <text x="60" y="420" fontFamily="Fraunces, serif" fontSize="110" fontWeight="600" fill="#f6f5f2">PURPOSE</text>
      {/* motion lines */}
      <g stroke="#c97a55" strokeWidth="3" opacity="0.5">
        <line x1="560" y1="80" x2="880" y2="80" />
        <line x1="600" y1="120" x2="880" y2="120" />
        <line x1="640" y1="160" x2="880" y2="160" />
      </g>
      {/* dot accent */}
      <circle cx="870" cy="490" r="18" fill="#c97a55" />
      <circle cx="820" cy="490" r="10" fill="#6f965c" />
      <circle cx="780" cy="490" r="6" fill="#f6f5f2" />
      <text x="60" y="520" fontFamily="JetBrains Mono, monospace" fontSize="13" fill="#8f8b78" letterSpacing="3">KINETIC TYPE · 30s · AFTER EFFECTS</text>
    </svg>
  );
}

export function CharacterSet() {
  const chars = [
    { cx: 200, cy: 200, color: '#c97a55', name: 'Pip' },
    { cx: 470, cy: 200, color: '#6f965c', name: 'Leo' },
    { cx: 740, cy: 200, color: '#d99e83', name: 'Mox' },
    { cx: 335, cy: 420, color: '#527a40', name: 'Zed' },
    { cx: 605, cy: 420, color: '#9a4a2e', name: 'Nim' },
  ];
  return (
    <svg viewBox="0 0 940 560" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="940" height="560" fill="#f5e2d8" />
      {chars.map((c) => (
        <g key={c.name}>
          {/* body */}
          <ellipse cx={c.cx} cy={c.cy + 40} rx="55" ry="65" fill={c.color} />
          {/* head */}
          <circle cx={c.cx} cy={c.cy - 30} r="42" fill={c.color} />
          {/* eyes */}
          <circle cx={c.cx - 14} cy={c.cy - 35} r="7" fill="#1f1d17" />
          <circle cx={c.cx + 14} cy={c.cy - 35} r="7" fill="#1f1d17" />
          <circle cx={c.cx - 12} cy={c.cy - 37} r="2.5" fill="#fff" />
          <circle cx={c.cx + 16} cy={c.cy - 37} r="2.5" fill="#fff" />
          {/* smile */}
          <path d={`M ${c.cx - 14} ${c.cy - 18} Q ${c.cx} ${c.cy - 6} ${c.cx + 14} ${c.cy - 18}`} stroke="#1f1d17" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* name */}
          <text x={c.cx} y={c.cy + 120} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600" fill="#1f1d17" letterSpacing="2">{c.name.toUpperCase()}</text>
        </g>
      ))}
      <text x="40" y="40" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#9a4a2e" letterSpacing="3">CHARACTER SET · CLASSROOM REFERENCE</text>
    </svg>
  );
}

export function Geometric3D() {
  return (
    <svg viewBox="0 0 940 560" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="g3d-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#24361c" />
          <stop offset="100%" stopColor="#080806" />
        </linearGradient>
        <radialGradient id="g3d-glow" cx="0.5" cy="0.45" r="0.5">
          <stop offset="0%" stopColor="#6f965c" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#6f965c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="940" height="560" fill="url(#g3d-bg)" />
      <rect width="940" height="560" fill="url(#g3d-glow)" />
      {/* sphere */}
      <circle cx="470" cy="280" r="160" fill="none" stroke="#93b383" strokeWidth="1.5" opacity="0.3" />
      <circle cx="470" cy="280" r="120" fill="none" stroke="#93b383" strokeWidth="1" opacity="0.2" />
      {/* 3D cube */}
      <g transform="translate(470, 280)">
        {/* front face */}
        <polygon points="-70,-40 70,-40 70,70 -70,70" fill="#6f965c" opacity="0.85" />
        {/* top face */}
        <polygon points="-70,-40 0,-90 140,-90 70,-40" fill="#93b383" opacity="0.85" />
        {/* right face */}
        <polygon points="70,-40 140,-90 140,20 70,70" fill="#3f6031" opacity="0.85" />
        {/* edges */}
        <polygon points="-70,-40 70,-40 70,70 -70,70" fill="none" stroke="#bcd0b0" strokeWidth="1.5" />
        <polygon points="-70,-40 0,-90 140,-90 70,-40" fill="none" stroke="#bcd0b0" strokeWidth="1.5" />
        <polygon points="70,-40 140,-90 140,20 70,70" fill="none" stroke="#bcd0b0" strokeWidth="1.5" />
        <line x1="-70" y1="-40" x2="0" y2="-90" stroke="#bcd0b0" strokeWidth="1.5" />
        <line x1="70" y1="-40" x2="140" y2="-90" stroke="#bcd0b0" strokeWidth="1.5" />
        <line x1="70" y1="70" x2="140" y2="20" stroke="#bcd0b0" strokeWidth="1.5" />
      </g>
      {/* floating shapes */}
      <circle cx="180" cy="120" r="30" fill="none" stroke="#c97a55" strokeWidth="3" />
      <rect x="740" y="380" width="50" height="50" fill="none" stroke="#d99e83" strokeWidth="3" transform="rotate(20 765 405)" />
      <polygon points="820,100 860,160 780,160" fill="none" stroke="#c97a55" strokeWidth="3" />
      <text x="40" y="530" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#6f965c" letterSpacing="3">3D RENDER · BLENDER · CYCLES</text>
    </svg>
  );
}

export function EventPosterSeries() {
  const posters = [
    { x: 60, y: 60, w: 230, h: 320, bg: '#c97a55', label: 'MUSIC', icon: '♪' },
    { x: 320, y: 100, w: 230, h: 320, bg: '#324c27', label: 'DANCE', icon: '✦' },
    { x: 580, y: 60, w: 230, h: 320, bg: '#1f1d17', label: 'DRAMA', icon: '◉' },
    { x: 190, y: 400, w: 230, h: 130, bg: '#6f965c', label: 'ART', icon: '◆' },
    { x: 450, y: 400, w: 230, h: 130, bg: '#9a4a2e', label: 'TECH', icon: '▲' },
  ];
  return (
    <svg viewBox="0 0 940 560" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="940" height="560" fill="#ecebe5" />
      {posters.map((p) => (
        <g key={p.label}>
          <rect x={p.x} y={p.y} width={p.w} height={p.h} rx="4" fill={p.bg} />
          <text x={p.x + p.w / 2} y={p.y + 60} textAnchor="middle" fontFamily="Fraunces, serif" fontSize="42" fontWeight="600" fill="#f6f5f2" fontStyle="italic">{p.icon}</text>
          <text x={p.x + p.w / 2} y={p.y + p.h / 2 + 20} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700" fill="#f6f5f2" letterSpacing="3">{p.label}</text>
          <line x1={p.x + 30} y1={p.y + p.h - 40} x2={p.x + p.w - 30} y2={p.y + p.h - 40} stroke="#f6f5f2" strokeWidth="1.5" opacity="0.5" />
          <text x={p.x + p.w / 2} y={p.y + p.h - 18} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#f6f5f2" opacity="0.7" letterSpacing="2">CULTURAL FEST 2023</text>
        </g>
      ))}
    </svg>
  );
}

export function CafeIdentity() {
  return (
    <svg viewBox="0 0 940 560" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="940" height="560" fill="#f6f5f2" />
      {/* coffee cup */}
      <g transform="translate(470, 260)">
        {/* saucer */}
        <ellipse cx="0" cy="120" rx="130" ry="18" fill="#d8d6cb" />
        {/* cup body */}
        <path d="M -90 -60 Q -90 80 -70 100 L 70 100 Q 90 80 90 -60 Z" fill="#1f1d17" />
        {/* coffee top */}
        <ellipse cx="0" cy="-60" rx="90" ry="22" fill="#322f24" />
        <ellipse cx="0" cy="-62" rx="80" ry="16" fill="#4c4939" />
        {/* handle */}
        <path d="M 90 -30 Q 150 -30 150 20 Q 150 60 90 50" fill="none" stroke="#1f1d17" strokeWidth="14" strokeLinecap="round" />
        {/* steam */}
        <path d="M -20 -90 Q -30 -120 -10 -140 Q 10 -160 -20 -190" fill="none" stroke="#b8b4a4" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
        <path d="M 20 -90 Q 30 -120 10 -140 Q -10 -160 20 -190" fill="none" stroke="#b8b4a4" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      </g>
      {/* wordmark */}
      <text x="470" y="450" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="52" fontWeight="500" fill="#1f1d17" fontStyle="italic">Brew &amp; Co.</text>
      <text x="470" y="485" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#8f8b78" letterSpacing="6">EST · 2023 · NEIGHBOURHOOD CAFÉ</text>
      {/* corner marks */}
      <g stroke="#c97a55" strokeWidth="2" fill="none">
        <path d="M 40 40 L 80 40 M 40 40 L 40 80" />
        <path d="M 900 40 L 860 40 M 900 40 L 900 80" />
        <path d="M 40 520 L 80 520 M 40 520 L 40 480" />
        <path d="M 900 520 L 860 520 M 900 520 L 900 480" />
      </g>
    </svg>
  );
}

export function WaveLoop() {
  return (
    <svg viewBox="0 0 940 560" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="wl-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5e2d8" />
          <stop offset="100%" stopColor="#e9c3b0" />
        </linearGradient>
      </defs>
      <rect width="940" height="560" fill="url(#wl-bg)" />
      {/* big cartoon hand */}
      <g transform="translate(470, 280)">
        {/* palm */}
        <ellipse cx="0" cy="20" rx="110" ry="130" fill="#c97a55" />
        {/* fingers */}
        <rect x="-85" y="-120" width="28" height="80" rx="14" fill="#c97a55" />
        <rect x="-45" y="-140" width="28" height="100" rx="14" fill="#c97a55" />
        <rect x="-5" y="-135" width="28" height="95" rx="14" fill="#c97a55" />
        <rect x="35" y="-120" width="28" height="80" rx="14" fill="#c97a55" />
        {/* thumb - waving */}
        <ellipse cx="75" cy="-40" rx="22" ry="50" fill="#d99e83" transform="rotate(35 75 -40)" />
        {/* highlight */}
        <ellipse cx="-30" cy="-10" rx="30" ry="50" fill="#d99e83" opacity="0.4" />
        {/* face on palm */}
        <circle cx="-25" cy="0" r="8" fill="#1f1d17" />
        <circle cx="25" cy="0" r="8" fill="#1f1d17" />
        <circle cx="-22" cy="-3" r="2.5" fill="#fff" />
        <circle cx="28" cy="-3" r="2.5" fill="#fff" />
        <path d="M -20 30 Q 0 50 20 30" stroke="#1f1d17" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
      {/* motion arcs */}
      <g fill="none" stroke="#9a4a2e" strokeWidth="3" strokeLinecap="round" opacity="0.4">
        <path d="M 680 200 Q 760 280 680 360" />
        <path d="M 730 180 Q 830 280 730 380" />
      </g>
      <text x="470" y="530" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#9a4a2e" letterSpacing="3">WAVE LOOP · SEAMLESS CYCLE · 24fps</text>
    </svg>
  );
}

export function DigitalPortrait() {
  return (
    <svg viewBox="0 0 940 560" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="dp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#322f24" />
          <stop offset="100%" stopColor="#1f1d17" />
        </linearGradient>
        <radialGradient id="dp-face" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0%" stopColor="#e9c3b0" />
          <stop offset="100%" stopColor="#c97a55" />
        </radialGradient>
      </defs>
      <rect width="940" height="560" fill="url(#dp-bg)" />
      {/* portrait silhouette */}
      <g transform="translate(470, 280)">
        {/* neck */}
        <rect x="-30" y="80" width="60" height="80" rx="20" fill="url(#dp-face)" />
        {/* shoulders */}
        <path d="M -120 260 Q -120 160 -60 140 L 60 140 Q 120 160 120 260 Z" fill="#4c4939" />
        {/* head */}
        <ellipse cx="0" cy="0" rx="95" ry="115" fill="url(#dp-face)" />
        {/* hair */}
        <path d="M -95 -20 Q -100 -120 0 -115 Q 100 -120 95 -20 Q 90 -60 50 -70 L -50 -70 Q -90 -60 -95 -20 Z" fill="#1f1d17" />
        {/* eyes */}
        <ellipse cx="-32" cy="5" rx="12" ry="6" fill="#1f1d17" />
        <ellipse cx="32" cy="5" rx="12" ry="6" fill="#1f1d17" />
        {/* brows */}
        <path d="M -48 -15 L -18 -18" stroke="#1f1d17" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 18 -18 L 48 -15" stroke="#1f1d17" strokeWidth="3.5" strokeLinecap="round" />
        {/* nose */}
        <path d="M 0 10 L -8 40 L 8 40 Z" fill="none" stroke="#9a4a2e" strokeWidth="2" opacity="0.4" />
        {/* lips */}
        <path d="M -25 60 Q 0 72 25 60 Q 0 80 -25 60" fill="#9a4a2e" opacity="0.7" />
        {/* light highlight */}
        <ellipse cx="-50" cy="-30" rx="20" ry="35" fill="#f6f5f2" opacity="0.15" />
      </g>
      {/* brush strokes accent */}
      <g opacity="0.3">
        <path d="M 100 100 Q 150 80 200 120" fill="none" stroke="#c97a55" strokeWidth="6" strokeLinecap="round" />
        <path d="M 800 450 Q 850 430 880 470" fill="none" stroke="#6f965c" strokeWidth="6" strokeLinecap="round" />
      </g>
      <text x="40" y="530" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#8f8b78" letterSpacing="3">DIGITAL PORTRAIT · PROCREATE · STUDY</text>
    </svg>
  );
}

export function StationerySystem() {
  return (
    <svg viewBox="0 0 940 560" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="940" height="560" fill="#ecebe5" />
      {/* business card 1 */}
      <g transform="translate(100, 80)">
        <rect width="300" height="180" rx="6" fill="#f6f5f2" stroke="#d8d6cb" strokeWidth="1" />
        <rect x="0" y="0" width="6" height="180" rx="3" fill="#c97a55" />
        <text x="30" y="60" fontFamily="Fraunces, serif" fontSize="28" fontWeight="600" fill="#1f1d17">Studio Forma</text>
        <text x="30" y="90" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#8f8b78" letterSpacing="2">CREATIVE STUDIO</text>
        <line x1="30" y1="105" x2="120" y2="105" stroke="#d8d6cb" strokeWidth="1" />
        <text x="30" y="130" fontFamily="Inter, sans-serif" fontSize="11" fill="#6b6755">hello@studioforma.in</text>
        <text x="30" y="150" fontFamily="Inter, sans-serif" fontSize="11" fill="#6b6755">+91 98765 43210</text>
      </g>
      {/* business card 2 (back) */}
      <g transform="translate(540, 80)">
        <rect width="300" height="180" rx="6" fill="#1f1d17" />
        <text x="150" y="100" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="52" fontWeight="300" fill="#c97a55" fontStyle="italic">f.</text>
      </g>
      {/* letterhead */}
      <g transform="translate(180, 300)">
        <rect width="580" height="220" rx="6" fill="#f6f5f2" stroke="#d8d6cb" strokeWidth="1" />
        <text x="30" y="40" fontFamily="Fraunces, serif" fontSize="20" fontWeight="500" fill="#1f1d17">Studio Forma</text>
        <line x1="30" y1="55" x2="550" y2="55" stroke="#ecebe5" strokeWidth="1" />
        <g fill="#ecebe5">
          <rect x="30" y="75" width="400" height="6" rx="3" />
          <rect x="30" y="95" width="380" height="6" rx="3" />
          <rect x="30" y="115" width="420" height="6" rx="3" />
          <rect x="30" y="135" width="360" height="6" rx="3" />
          <rect x="30" y="155" width="390" height="6" rx="3" />
        </g>
        <text x="30" y="195" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#b8b4a4" letterSpacing="2">STUDIO FORMA · LETTERHEAD</text>
      </g>
    </svg>
  );
}

export function DesignPiece({ project }: { project: Project }) {
  switch (project.id) {
    case 'motion-reel':
      return <KineticTypeReel />;
    case 'character-set':
      return <CharacterSet />;
    case '3d-abstract':
      return <Geometric3D />;
    case 'poster-series':
      return <EventPosterSeries />;
    case 'logo-system':
      return <CafeIdentity />;
    case 'wave-loop':
      return <WaveLoop />;
    case 'digital-painting':
      return <DigitalPortrait />;
    case 'stationery-set':
      return <StationerySystem />;
    default:
      return null;
  }
}
