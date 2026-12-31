import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type AuroraTitleProps = {
  title: string;
  subtitle: string;
  colorA: string;
  colorB: string;
  accent: string;
};

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Blob: React.FC<{
  color: string;
  index: number;
  frame: number;
  width: number;
  height: number;
  duration: number;
}> = ({color, index, frame, width, height, duration}) => {
  const phase = random(`blob-phase-${index}`) * Math.PI * 2;
  const speed = 0.012 + random(`blob-speed-${index}`) * 0.01;
  const x = width * (0.2 + 0.6 * (0.5 + 0.5 * Math.sin(frame * speed + phase)));
  const y =
    height * (0.2 + 0.6 * (0.5 + 0.5 * Math.cos(frame * speed * 0.8 + phase * 1.7)));
  const size = Math.max(width, height) * (0.7 + 0.25 * random(`blob-size-${index}`));
  const fade = interpolate(
    frame,
    [0, 30, Math.max(31, duration - 20), duration],
    [0, 0.9, 0.9, 0.6],
    CLAMP,
  );
  return (
    <div
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle at center, ${color} 0%, transparent 62%)`,
        opacity: fade,
      }}
    />
  );
};

const Particles: React.FC<{
  frame: number;
  width: number;
  height: number;
  accent: string;
}> = ({frame, width, height, accent}) => {
  return (
    <>
      {new Array(70).fill(0).map((_, i) => {
        const seed = `particle-${i}`;
        const baseX = random(`${seed}-x`) * width;
        const speed = 0.3 + random(`${seed}-speed`) * 1.1;
        const baseY = random(`${seed}-y`) * height;
        const y = (((baseY - frame * speed) % height) + height) % height;
        const x =
          baseX + Math.sin(frame / 34 + random(`${seed}-phase`) * Math.PI * 2) * 24;
        const size = 1.5 + random(`${seed}-size`) * 4;
        const twinkle =
          0.2 +
          0.8 * Math.abs(Math.sin(frame / 16 + random(`${seed}-twinkle`) * Math.PI * 2));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              background: accent,
              opacity: twinkle,
              boxShadow: `0 0 ${size * 4}px ${accent}`,
            }}
          />
        );
      })}
    </>
  );
};

export const AuroraTitle: React.FC<AuroraTitleProps> = ({
  title,
  subtitle,
  colorA,
  colorB,
  accent,
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();

  const titleIn = spring({frame: frame - 18, fps, config: {damping: 200, mass: 0.8}});
  const titleOpacity = interpolate(frame, [18, 48], [0, 1], CLAMP);
  const titleY = interpolate(titleIn, [0, 1], [70, 0]);
  const letterSpacing = interpolate(
    frame,
    [18, 90],
    [18, 6],
    {...CLAMP, easing: Easing.out(Easing.cubic)},
  );

  const subIn = spring({frame: frame - 48, fps, config: {damping: 200}});
  const subOpacity = interpolate(frame, [48, 78], [0, 1], CLAMP);
  const subY = interpolate(subIn, [0, 1], [40, 0]);

  const lineWidth = interpolate(
    frame,
    [36, 86],
    [0, 420],
    {...CLAMP, easing: Easing.out(Easing.cubic)},
  );

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0],
    CLAMP,
  );

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #05060f 0%, #0b1024 50%, #05060f 100%)',
      }}
    >
      <Blob color={colorA} index={0} frame={frame} width={width} height={height} duration={durationInFrames} />
      <Blob color={colorB} index={1} frame={frame} width={width} height={height} duration={durationInFrames} />
      <Blob color={accent} index={2} frame={frame} width={width} height={height} duration={durationInFrames} />
      <Particles frame={frame} width={width} height={height} accent={accent} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          opacity: exitOpacity,
          padding: '0 8%',
        }}
      >
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            letterSpacing,
            fontSize: Math.round(width * 0.052),
            fontWeight: 800,
            lineHeight: 1.1,
            color: '#ffffff',
            textAlign: 'center',
            fontFamily:
              '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Inter", system-ui, sans-serif',
            textShadow: `0 0 ${width * 0.02}px ${accent}55`,
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: lineWidth,
            height: 4,
            marginTop: 36,
            marginBottom: 36,
            borderRadius: 2,
            background: `linear-gradient(90deg, transparent, ${colorB}, ${accent}, transparent)`,
          }}
        />
        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            fontSize: Math.round(width * 0.018),
            fontWeight: 400,
            letterSpacing: 4,
            color: '#c7d2fe',
            textAlign: 'center',
            fontFamily:
              '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Inter", system-ui, sans-serif',
          }}
        >
          {subtitle}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
