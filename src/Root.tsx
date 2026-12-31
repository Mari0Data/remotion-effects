import React from 'react';
import {Composition} from 'remotion';
import {AuroraTitle, type AuroraTitleProps} from './AuroraTitle';

const defaultProps: AuroraTitleProps = {
  title: 'Aurora Title',
  subtitle: 'Rendered on GitHub Actions',
  colorA: '#7c3aed',
  colorB: '#06b6d4',
  accent: '#a5f3fc',
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AuroraTitle"
      component={AuroraTitle}
      durationInFrames={180}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={defaultProps}
    />
  );
};
