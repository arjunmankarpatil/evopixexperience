import React from 'react';

interface LeafShadowsOverlayProps {
  visible: boolean;
}

export const LeafShadowsOverlay: React.FC<LeafShadowsOverlayProps> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden mix-blend-multiply"
    >
      {/* Warm dappled sunlight diagonal glow */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 28% 22%, rgba(255,244,214,0.32) 0%, transparent 45%), radial-gradient(circle at 72% 68%, rgba(255,238,195,0.22) 0%, transparent 42%)',
        }}
      />

      {/* Soft blurred organic tree-branch & leaf shadows */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="leaf-shadow-sway w-[112%] h-[112%] -ml-[6%] -mt-[6%] opacity-[0.42]"
        style={{ filter: 'blur(22px)' }}
      >
        <defs>
          <radialGradient id="leafShade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#091C11" stopOpacity="0.82" />
            <stop offset="70%" stopColor="#0B2214" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#0B2214" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left corner canopy clusters */}
        <g fill="url(#leafShade)">
          <ellipse cx="140" cy="180" rx="160" ry="74" transform="rotate(-24 140 180)" />
          <ellipse cx="260" cy="110" rx="130" ry="62" transform="rotate(18 260 110)" />
          <ellipse cx="95" cy="340" rx="145" ry="68" transform="rotate(-42 95 340)" />
          <ellipse cx="230" cy="480" rx="170" ry="78" transform="rotate(14 230 480)" />
          <ellipse cx="110" cy="640" rx="145" ry="68" transform="rotate(-18 110 640)" />
        </g>

        {/* Diagonal dappled leaves stretching across the spread */}
        <g fill="url(#leafShade)">
          <ellipse cx="780" cy="210" rx="130" ry="56" transform="rotate(-32 780 210)" />
          <ellipse cx="910" cy="320" rx="150" ry="64" transform="rotate(22 910 320)" />
          <ellipse cx="835" cy="465" rx="125" ry="54" transform="rotate(-19 835 465)" />
          <ellipse cx="995" cy="590" rx="165" ry="72" transform="rotate(28 995 590)" />
          <ellipse cx="1160" cy="720" rx="180" ry="82" transform="rotate(-15 1160 720)" />
        </g>

        {/* Right edge foliage cluster */}
        <g fill="url(#leafShade)">
          <ellipse cx="1290" cy="170" rx="155" ry="70" transform="rotate(26 1290 170)" />
          <ellipse cx="1340" cy="420" rx="175" ry="80" transform="rotate(-28 1340 420)" />
          <ellipse cx="1240" cy="840" rx="170" ry="74" transform="rotate(18 1240 840)" />
        </g>
      </svg>
    </div>
  );
};
