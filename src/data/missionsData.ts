import { Mission } from '../types';

export const MISSIONS: Mission[] = [
  // LEVEL 1: Quantum Beginner
  {
    id: 'm1-binary-explorer',
    tier: 1,
    tierName: 'Level 1: Quantum Beginner',
    title: 'Binary Explorer',
    description: 'Learn the fundamental base-2 system that underpins digital information and prepare binary vectors for cryptographic operations.',
    objectives: [
      'Convert decimal integers into 8-bit binary vectors',
      'Analyze binary parity and entropy properties',
      'Understand discrete logic states in telecommunications'
    ],
    difficulty: 'Beginner',
    xpReward: 50,
    isUnlocked: true,
    isCompleted: false,
  },
  {
    id: 'm1-secret-message',
    tier: 1,
    tierName: 'Level 1: Quantum Beginner',
    title: 'Secret Message',
    description: 'Explore the One-Time Pad (OTP) cipher and prove why Shannon perfect secrecy demands random, non-reusable keys.',
    objectives: [
      'Encode an ASCII text string into a binary array',
      'Execute bitwise XOR encryption with an authentic key',
      'Observe the disastrous effect of reusing a key across two plaintexts'
    ],
    difficulty: 'Beginner',
    xpReward: 75,
    isUnlocked: true,
    isCompleted: false,
  },
  {
    id: 'm1-light-traveler',
    tier: 1,
    tierName: 'Level 1: Quantum Beginner',
    title: 'Light Traveler',
    description: 'Trace optical pulses through silica optical fiber at 1550 nm telecommunication wavelengths.',
    objectives: [
      'Calculate attenuation losses across 10 km, 25 km, and 50 km fibers',
      'Identify single-mode fiber core and cladding refractive indices',
      'Explain why classical eavesdroppers can tap optical lines undetected'
    ],
    difficulty: 'Beginner',
    xpReward: 80,
    isUnlocked: true,
    isCompleted: false,
  },
  {
    id: 'm1-bit-vs-qubit',
    tier: 1,
    tierName: 'Level 1: Quantum Beginner',
    title: 'Bit vs Qubit',
    description: 'Contrast deterministic classical bits with two-level quantum states represented on the Bloch sphere.',
    objectives: [
      'Identify computational basis states |0⟩ and |1⟩',
      'Understand probability amplitudes α and β such that |α|² + |β|² = 1',
      'Distinguish continuous state vectors from discrete measurement outcomes'
    ],
    difficulty: 'Beginner',
    xpReward: 100,
    isUnlocked: true,
    isCompleted: false,
  },

  // LEVEL 2: Quantum Explorer
  {
    id: 'm2-photon-polarization',
    tier: 2,
    tierName: 'Level 2: Quantum Explorer',
    title: 'Photon Polarization',
    description: 'Master the four linear polarization states used in the BB84 protocol: Horizontal, Vertical, Diagonal, and Anti-diagonal.',
    objectives: [
      'Map physical polarization angles (0°, 90°, 45°, 135°) to binary bits',
      'Understand how Malus’s Law governs photon transmission through linear polarizers',
      'Derive the mathematical vector representation of diagonal states'
    ],
    difficulty: 'Intermediate',
    xpReward: 120,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm1-bit-vs-qubit',
  },
  {
    id: 'm2-choose-your-basis',
    tier: 2,
    tierName: 'Level 2: Quantum Explorer',
    title: 'Choose Your Basis',
    description: 'Navigate Mutually Unbiased Bases (MUBs) by toggling between Rectilinear (+) and Diagonal (×) orientations.',
    objectives: [
      'Demonstrate that |⟨u|v⟩|² = 0.5 between any rectilinear and diagonal states',
      'Predict deterministic vs. 50/50 probabilistic detection outcomes',
      'Verify that basis incompatibility protects the quantum channel'
    ],
    difficulty: 'Intermediate',
    xpReward: 130,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm2-photon-polarization',
  },
  {
    id: 'm2-quantum-measurement',
    tier: 2,
    tierName: 'Level 2: Quantum Explorer',
    title: 'Quantum Measurement',
    description: 'Investigate projective measurements and witness how measurement irreversibly collapses superpositions.',
    objectives: [
      'Simulate state collapse on a single photon using a Polarizing Beam Splitter',
      'Calculate the probability of detecting |0⟩ when measuring |+⟩ in basis (+)',
      'Explain why measurement disturbance is fundamental to physics, not a hardware flaw'
    ],
    difficulty: 'Intermediate',
    xpReward: 150,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm2-choose-your-basis',
  },
  {
    id: 'm2-no-cloning-challenge',
    tier: 2,
    tierName: 'Level 2: Quantum Explorer',
    title: 'No-Cloning Challenge',
    description: 'Examine the Wootters-Zurek proof and discover why Eve cannot copy flying qubits without altering their quantum state.',
    objectives: [
      'Prove mathematically that unitary operators cannot duplicate non-orthogonal states',
      'Simulate an eavesdropping amplifier attempt',
      'Formulate the security guarantee of BB84 against passive wiretapping'
    ],
    difficulty: 'Intermediate',
    xpReward: 160,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm2-quantum-measurement',
  },

  // LEVEL 3: BB84 Master
  {
    id: 'm3-alices-mission',
    tier: 3,
    tierName: 'Level 3: BB84 Master',
    title: "Alice's Mission",
    description: 'Configure Alice’s quantum optical transmitter, generate random bitstrings, and modulate photon polarization states.',
    objectives: [
      'Prepare a sequence of random bits using a true quantum random number generator (QRNG)',
      'Assign Rectilinear (+) or Diagonal (×) basis to each bit',
      'Emit weakly coherent laser pulses with calibrated mean photon number μ'
    ],
    difficulty: 'Advanced',
    xpReward: 180,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm2-no-cloning-challenge',
  },
  {
    id: 'm3-bobs-mission',
    tier: 3,
    tierName: 'Level 3: BB84 Master',
    title: "Bob's Mission",
    description: 'Set up Bob’s receiver station, select detection bases at random, and record photon click events on SPAD detectors.',
    objectives: [
      'Select independent measurement bases for each incoming pulse',
      'Detect single photons using Single-Photon Avalanche Diodes (SPADs)',
      'Record detection times and raw measurement vectors'
    ],
    difficulty: 'Advanced',
    xpReward: 180,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-alices-mission',
  },
  {
    id: 'm3-sifting-challenge',
    tier: 3,
    tierName: 'Level 3: BB84 Master',
    title: 'Sifting Challenge',
    description: 'Perform public classical communication to sift raw measurements, discarding ~50% incompatible basis instances.',
    objectives: [
      'Compare Alice and Bob basis choices over the public classical channel',
      'Discard bit positions where bases disagreed',
      'Extract the shared sifted key without revealing any secret bit values'
    ],
    difficulty: 'Advanced',
    xpReward: 200,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-bobs-mission',
  },
  {
    id: 'm3-find-eve',
    tier: 3,
    tierName: 'Level 3: BB84 Master',
    title: 'Find Eve',
    description: 'Detect an intercept-resend eavesdropper on the quantum optical line by analyzing the Quantum Bit Error Rate (QBER).',
    objectives: [
      'Sacrifice a random subset of sifted key bits for error rate estimation',
      'Compute the experimental QBER and test against the 11% Shor-Preskill threshold',
      'Distinguish baseline physical optical noise from an active eavesdropper'
    ],
    difficulty: 'Advanced',
    xpReward: 220,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-sifting-challenge',
  },
  {
    id: 'm3-key-generator',
    tier: 3,
    tierName: 'Level 3: BB84 Master',
    title: 'Key Generator',
    description: 'Execute classical post-processing: error correction (information reconciliation) and privacy amplification with universal hashing.',
    objectives: [
      'Reconcile bit errors using parity verification (Cascade / LDPC)',
      'Apply Toeplitz universal hash matrices to compress the key',
      'Shrink Eve’s mutual information to an exponentially negligible fraction'
    ],
    difficulty: 'Advanced',
    xpReward: 240,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-find-eve',
  },
  {
    id: 'm3-secure-communication',
    tier: 3,
    tierName: 'Level 3: BB84 Master',
    title: 'Secure Communication',
    description: 'Deploy the quantum-generated secret key to encrypt classified data using One-Time Pad XOR encryption.',
    objectives: [
      'Feed the distilled secret key into a cryptographic engine',
      'Encrypt plaintext with the One-Time Pad',
      'Demonstrate authenticated, eavesdropper-proof message transmission'
    ],
    difficulty: 'Advanced',
    xpReward: 260,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-key-generator',
  },

  // FINAL MISSION: The Ultimate BB84 Challenge
  {
    id: 'm4-ultimate-bb84-challenge',
    tier: 4,
    tierName: 'Final Mission',
    title: 'The Ultimate BB84 Challenge',
    description: 'The master comprehensive exam: configure Alice, defend the quantum channel against a stealthy eavesdropper, reconcile noise, amplify privacy, and establish secure communications.',
    objectives: [
      'Run an end-to-end 32-photon BB84 protocol sequence',
      'Correctly identify whether Eve intervened from the sifted key QBER',
      'Distill a 128-bit verified secret key with zero error',
      'Complete post-processing within optimal parameter bounds'
    ],
    difficulty: 'Expert',
    xpReward: 500,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-secure-communication',
  },
];
