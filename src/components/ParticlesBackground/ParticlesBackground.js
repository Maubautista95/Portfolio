import React, { useMemo } from 'react';
import Particles from '@tsparticles/react';
import styled from 'styled-components';

const ParticlesWrapper = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;

  & > div,
  canvas {
    width: 100%;
    height: 100%;
  }
`;

function ParticlesBackground({ id }) {
  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      particles: {
        color: { value: '#ffffff' },
        links: {
          color: '#ffffff',
          distance: 130,
          enable: true,
          opacity: 0.25,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.8,
          direction: 'none',
          outModes: { default: 'bounce' },
        },
        number: {
          density: { enable: true, area: 800 },
          value: 45,
        },
        opacity: { value: 0.45 },
        shape: { type: 'circle' },
        size: { value: { min: 1, max: 2.5 } },
      },
      detectRetina: true,
    }),
    []
  );

  return (
    <ParticlesWrapper>
      <Particles id={id} options={options} />
    </ParticlesWrapper>
  );
}

export default ParticlesBackground;
