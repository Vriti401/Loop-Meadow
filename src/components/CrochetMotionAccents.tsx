interface CrochetMotionAccentsProps {
  variant?: 'atelier' | 'meadow';
}

/**
 * Decorative crochet motion layer rendered purely with inline SVG, soft pastel
 * gradients, transforms, opacity, and subtle stroke flow so every animation
 * stays lightweight and respects `prefers-reduced-motion`.
 */
export function CrochetMotionAccents({ variant = 'meadow' }: CrochetMotionAccentsProps) {
  const isAtelier = variant === 'atelier';

  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Breathing pastel atmospheric washes */}
      <div
        className="absolute -top-28 -left-24 w-96 h-96 rounded-full blur-3xl animate-aura-breathe"
        style={{ background: isAtelier ? 'var(--color-blush)' : 'var(--color-lavender)' }}
      />
      <div
        className="absolute top-1/4 -right-20 w-[26rem] h-[26rem] rounded-full blur-3xl animate-aura-breathe"
        style={{
          background: isAtelier ? 'var(--color-lavender)' : 'var(--color-blush)',
          animationDelay: '3.5s',
        }}
      />
      <div
        className="absolute -bottom-28 left-1/3 w-[28rem] h-[28rem] rounded-full blur-3xl animate-aura-breathe"
        style={{
          background: 'var(--color-sage-soft)',
          animationDelay: '6.5s',
        }}
      />

      {/* Flowing stitched yarn threads */}
      <svg
        className={`absolute left-0 w-full opacity-45 animate-drift-thread ${
          isAtelier ? 'top-6 h-40' : 'top-8 h-36'
        }`}
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d={
            isAtelier
              ? 'M-40 50 C 180 120, 360 15, 590 78 C 820 140, 1020 18, 1260 66 C 1360 88, 1440 54, 1500 42'
              : 'M-40 94 C 170 22, 330 146, 540 72 C 740 8, 880 126, 1080 56 C 1250 0, 1370 92, 1500 50'
          }
          stroke={isAtelier ? '#D48C87' : '#9681BC'}
          strokeWidth="1.5"
          strokeDasharray="7 9"
          strokeLinecap="round"
          className="animate-stitch-flow"
        />
      </svg>

      <svg
        className="absolute bottom-4 left-0 w-full h-32 opacity-35 animate-drift-thread"
        style={{ animationDelay: '3.2s' }}
        viewBox="0 0 1440 130"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d={
            isAtelier
              ? 'M-20 75 C 240 20, 460 112, 740 55 C 1000 4, 1200 105, 1480 48'
              : 'M-20 48 C 210 116, 410 14, 640 74 C 860 124, 1100 24, 1480 68'
          }
          stroke={isAtelier ? '#9681BC' : '#D48C87'}
          strokeWidth="1.2"
          strokeDasharray={isAtelier ? '5 8' : undefined}
          strokeLinecap="round"
        />
      </svg>

      {/* Delicate looping yarn swirl on the left edge */}
      <svg
        className={`hidden md:block absolute opacity-35 animate-float-alt ${
          isAtelier ? 'bottom-10 left-[2%] w-24 h-24' : 'top-16 left-[3%] w-24 h-24'
        }`}
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M12 68 C 24 20, 72 16, 62 52 C 55 76, 28 72, 34 48 C 39 28, 78 30, 88 70"
          stroke="#972B19"
          strokeOpacity="0.45"
          strokeWidth="1.3"
          strokeDasharray="4 4"
          strokeLinecap="round"
          className="animate-stitch-flow"
        />
      </svg>

      {/* Slow-spinning crochet rosette / mandala medallion (right corner) */}
      <svg
        className={`hidden sm:block absolute opacity-45 animate-spin-whisper ${
          isAtelier ? 'top-8 right-[4%] w-20 h-20' : 'bottom-8 right-[5%] w-24 h-24'
        }`}
        viewBox="0 0 96 96"
        fill="none"
      >
        <g stroke="#1C1C17" strokeOpacity="0.22" strokeWidth="1.1">
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse
              key={i}
              cx="48"
              cy="20"
              rx="8"
              ry="16"
              fill={i % 2 === 0 ? '#F7DCDA' : '#ECE3F6'}
              fillOpacity="0.82"
              transform={`rotate(${i * 45} 48 48)`}
            />
          ))}
          <circle cx="48" cy="48" r="10" fill="#FFE599" />
          <circle
            cx="48"
            cy="48"
            r="6"
            fill="none"
            stroke="#972B19"
            strokeOpacity="0.4"
            strokeDasharray="2 3"
          />
        </g>
      </svg>

      {/* Floating hand-drawn crochet daisy */}
      <svg
        className={`hidden sm:block absolute opacity-80 animate-float-slow ${
          isAtelier ? 'top-14 left-[3%] w-12 h-12' : 'bottom-14 left-[6%] w-14 h-14'
        }`}
        viewBox="0 0 64 64"
        fill="none"
      >
        <g stroke="#1C1C17" strokeOpacity="0.3" strokeWidth="1.15">
          <ellipse cx="32" cy="14" rx="7" ry="11" fill="#FFFFFF" />
          <ellipse cx="32" cy="50" rx="7" ry="11" fill="#FFFFFF" />
          <ellipse cx="14" cy="32" rx="11" ry="7" fill="#FFFFFF" />
          <ellipse cx="50" cy="32" rx="11" ry="7" fill="#FFFFFF" />
          <ellipse
            cx="19"
            cy="19"
            rx="7"
            ry="10"
            transform="rotate(-45 19 19)"
            fill="#F7DCDA"
          />
          <ellipse
            cx="45"
            cy="19"
            rx="7"
            ry="10"
            transform="rotate(45 45 19)"
            fill="#F7DCDA"
          />
          <ellipse
            cx="19"
            cy="45"
            rx="7"
            ry="10"
            transform="rotate(45 19 45)"
            fill="#F7DCDA"
          />
          <ellipse
            cx="45"
            cy="45"
            rx="7"
            ry="10"
            transform="rotate(-45 45 45)"
            fill="#F7DCDA"
          />
          <circle cx="32" cy="32" r="8" fill="#F4B942" />
        </g>
      </svg>

      {/* Swaying crochet tulip bud */}
      <svg
        className={`hidden md:block absolute opacity-80 animate-sway-gentle ${
          isAtelier ? 'bottom-12 right-[6%] w-11 h-16' : 'top-10 right-[9%] w-12 h-16'
        }`}
        viewBox="0 0 48 72"
        fill="none"
      >
        <path
          d="M24 34 C 24 46, 23 56, 24 68"
          stroke="#6C9377"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 54 C 16 52, 11 45, 11 38 C 18 39, 22 45, 24 54 Z"
          fill="#DFECE2"
          stroke="#1C1C17"
          strokeOpacity="0.28"
          strokeWidth="1.1"
        />
        <path
          d="M24 34 C 13 34, 11 22, 14 10 C 19 15, 21 18, 24 10 C 27 18, 29 15, 34 10 C 37 22, 35 34, 24 34 Z"
          fill={isAtelier ? '#F7DCDA' : '#ECE3F6'}
          stroke="#1C1C17"
          strokeOpacity="0.28"
          strokeWidth="1.1"
        />
      </svg>

      {/* Floating lavender crochet bloom */}
      {!isAtelier && (
        <svg
          className="hidden lg:block absolute top-14 left-[18%] w-10 h-10 opacity-75 animate-float-alt"
          viewBox="0 0 64 64"
          fill="none"
        >
          <g stroke="#1C1C17" strokeOpacity="0.28" strokeWidth="1.1">
            <circle cx="32" cy="16" r="10" fill="#ECE3F6" />
            <circle cx="47" cy="27" r="10" fill="#ECE3F6" />
            <circle cx="41" cy="45" r="10" fill="#ECE3F6" />
            <circle cx="23" cy="45" r="10" fill="#ECE3F6" />
            <circle cx="17" cy="27" r="10" fill="#ECE3F6" />
            <circle cx="32" cy="32" r="7" fill="#FFE599" />
          </g>
        </svg>
      )}

      {/* Drifting soft petals */}
      <svg
        className="absolute top-[12%] left-[24%] w-3.5 h-3.5 animate-petal-drift"
        viewBox="0 0 16 16"
        fill="#F7DCDA"
      >
        <path d="M8 1C11 4 14 8 8 15C2 8 5 4 8 1Z" stroke="#D48C87" strokeOpacity="0.45" strokeWidth="0.8" />
      </svg>
      <svg
        className="hidden sm:block absolute top-[20%] right-[22%] w-3 h-3 animate-petal-drift"
        style={{ animationDelay: '3.8s' }}
        viewBox="0 0 16 16"
        fill="#ECE3F6"
      >
        <path d="M8 1C11 4 14 8 8 15C2 8 5 4 8 1Z" stroke="#9681BC" strokeOpacity="0.45" strokeWidth="0.8" />
      </svg>
      <svg
        className="hidden lg:block absolute top-[26%] left-[52%] w-3 h-3 animate-petal-drift"
        style={{ animationDelay: '6.2s' }}
        viewBox="0 0 16 16"
        fill="#DFECE2"
      >
        <path d="M8 1C11 4 14 8 8 15C2 8 5 4 8 1Z" stroke="#6C9377" strokeOpacity="0.4" strokeWidth="0.8" />
      </svg>

      {/* Subtle twinkling four-point sparkles */}
      <svg
        className="absolute top-[18%] left-[34%] w-4 h-4 animate-twinkle"
        viewBox="0 0 24 24"
        fill="#D48C87"
      >
        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
      </svg>
      <svg
        className="hidden sm:block absolute bottom-[24%] left-[13%] w-3.5 h-3.5 animate-twinkle-delayed"
        viewBox="0 0 24 24"
        fill="#9681BC"
      >
        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
      </svg>
      <svg
        className="hidden md:block absolute top-[22%] right-[16%] w-4 h-4 animate-twinkle-delayed"
        style={{ animationDelay: '0.8s' }}
        viewBox="0 0 24 24"
        fill="#F4B942"
      >
        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
      </svg>
      <svg
        className="hidden lg:block absolute bottom-[18%] right-[28%] w-3 h-3 animate-twinkle"
        style={{ animationDelay: '2.4s' }}
        viewBox="0 0 24 24"
        fill="#D48C87"
      >
        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
      </svg>
    </div>
  );
}
