export type AppPhase = 'INTRO' | 'SCENE' | 'FINALE';

export interface ParticleConfig {
  count: number;
  size: number;
  color: number;
  speed: number;
}

export interface IntroProps {
  onComplete: () => void;
}

export interface Scene3DProps {
  onFinale: () => void;
}
