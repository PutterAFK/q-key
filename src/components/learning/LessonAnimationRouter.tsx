import React from 'react';
import { Language } from '../../context/LanguageContext';
import { BinaryAnimation } from './animations/BinaryAnimation';
import { OneTimePadAnimation } from './animations/OneTimePadAnimation';
import { PhotonWavePacketAnimation } from './animations/PhotonWavePacketAnimation';
import { PolarizationAnimation } from './animations/PolarizationAnimation';
import { QuantumBasisAnimation } from './animations/QuantumBasisAnimation';
import { BB84ProtocolAnimation } from './animations/BB84ProtocolAnimation';
import { ClassicalChannelAnimation } from './animations/ClassicalChannelAnimation';
import { FiberOpticAnimation } from './animations/FiberOpticAnimation';
import { QubitSuperpositionAnimation } from './animations/QubitSuperpositionAnimation';
import { EavesdroppingAnimation } from './animations/EavesdroppingAnimation';
import { SiftingAnimation } from './animations/SiftingAnimation';
import { QberAnimation } from './animations/QberAnimation';

interface LessonAnimationRouterProps {
  lessonId: string;
  language: Language;
}

export const LessonAnimationRouter: React.FC<LessonAnimationRouterProps> = ({
  lessonId,
  language,
}) => {
  switch (lessonId) {
    // Level 1: Classical Computing & Communication
    case 'l1-classical-comm':
    case 'l1-data-encoding':
      return <ClassicalChannelAnimation language={language} />;

    case 'l1-binary-number-system':
      return <BinaryAnimation language={language} />;

    case 'l1-cryptography':
    case 'l1-one-time-pad':
      return <OneTimePadAnimation language={language} />;

    case 'l1-fiber-optic-communication':
      return <FiberOpticAnimation language={language} />;

    // Level 2: Quantum Fundamentals for BB84
    case 'l2-qubit':
    case 'l2-superposition':
      return <QubitSuperpositionAnimation language={language} />;

    case 'l2-photon':
      return <PhotonWavePacketAnimation language={language} />;

    case 'l2-polarization':
      return <PolarizationAnimation language={language} />;

    case 'l2-quantum-measurement':
    case 'l2-quantum-basis':
      return <QuantumBasisAnimation language={language} />;

    case 'l2-no-cloning-theorem':
      return <EavesdroppingAnimation language={language} />;

    // Level 3: QKD & BB84 Protocol
    case 'l3-qkd-overview':
    case 'l3-bb84-protocol':
    case 'l3-encoding-and-measurement':
      return <BB84ProtocolAnimation language={language} />;

    case 'l3-alice-bob-eve':
      return <EavesdroppingAnimation language={language} />;

    case 'l3-sifting':
      return <SiftingAnimation language={language} />;

    case 'l3-qber':
    case 'l3-error-correction':
    case 'l3-privacy-amplification':
    case 'l3-secret-key-generation':
      return <QberAnimation language={language} />;

    default:
      return <BB84ProtocolAnimation language={language} />;
  }
};
