import React from 'react';
import {Composition} from 'remotion';
import {InvisibleWaves} from './Video';
export const Root: React.FC = () => <Composition id="InvisibleWaves" component={InvisibleWaves} durationInFrames={5400} fps={60} width={1080} height={1920} />;