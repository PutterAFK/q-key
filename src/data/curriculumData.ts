import { LessonContent } from '../types';

export const CURRICULUM_LEVELS = [
  {
    level: 1,
    title: 'Classical Computing & Communication',
    subtitle: 'Foundation of bits, binary data transmission, optical fiber carriers, and symmetric encryption theory.',
    badge: 'Level 1: Classical Foundation',
    color: '#38BDF8',
  },
  {
    level: 2,
    title: 'Quantum Fundamentals for BB84',
    subtitle: 'The quantum physical principles behind QKD: photons, linear polarization, superposition, bases, and no-cloning.',
    badge: 'Level 2: Quantum Mechanics',
    color: '#00E5FF',
  },
  {
    level: 3,
    title: 'QKD & BB84 Protocol',
    subtitle: 'Step-by-step quantum key establishment, Alice-Bob-Eve dynamics, photon sifting, QBER calculation, and privacy amplification.',
    badge: 'Level 3: Cryptographic Protocol',
    color: '#A855F7',
  },
];

export const LESSONS: LessonContent[] = [
  // LEVEL 1: Classical Computing & Communication
  {
    id: 'l1-classical-comm',
    level: 1,
    levelName: 'Classical Computing & Communication',
    title: 'Classical Communication',
    readingTime: '6 min read',
    overview: 'How information is modeled, encoded into physical signals, and transmitted across classical media using Shannon information theory.',
    keyConcepts: ['Transmitter & Receiver', 'Channel Capacity', 'Signal-to-Noise Ratio (SNR)', 'Bandwidth'],
    detailedContent: [
      {
        sectionTitle: 'Information Transmission Paradigm',
        paragraphs: [
          'In classical communication, information originates from a source (transmitter), is converted into physical electromagnetic signals or voltage differentials, propagates through a medium (copper wire, fiber optic cable, or free space), and is decoded at the destination (receiver).',
          'Claude Shannon established in 1948 that information can be quantified using entropy. A fundamental characteristic of classical signals is that any observer who monitors the transmission medium can measure and duplicate the signal voltage without disturbing the transmission itself.',
        ],
        formulaOrCode: 'C = B \\log_2 (1 + \\text{SNR}) \\quad \\text{[Shannon-Hartley Theorem]}',
      },
      {
        sectionTitle: 'The Eavesdropping Problem in Classical Channels',
        paragraphs: [
          'Because classical signals are composed of billions of electrons or photons per bit, an adversary can split or amplify a minute fraction of the signal to read the data without leaving detectable physical traces.',
        ],
      },
    ],
    quickCheck: {
      question: 'Why can classical communication signals be intercepted without alerting the sender or receiver?',
      options: [
        'Classical signals contain macroscopic ensembles of photons/electrons that can be tapped without destroying the carrier.',
        'Classical channels have zero noise margin.',
        'Binary bits cannot be encrypted.',
        'Fiber optic cables reflect light backward to the sender.',
      ],
      correctIndex: 0,
      explanation: 'Macroscopic classical signals consist of billions of particles per bit. An optical splitter can siphon 1% of the photons to read the data without disrupting the remaining 99%.',
    },
  },
  {
    id: 'l1-binary-number-system',
    level: 1,
    levelName: 'Classical Computing & Communication',
    title: 'Binary Number System',
    readingTime: '5 min read',
    overview: 'The fundamental discrete mathematical representation of computation and digital cryptographic strings using base-2 digits.',
    keyConcepts: ['Base-2 arithmetic', 'Bit representation', 'Byte alignment', 'Hexadecimal mapping'],
    detailedContent: [
      {
        sectionTitle: 'Discrete Logic and States',
        paragraphs: [
          'All digital cryptography relies on sequences of binary digits (bits) taking values of either 0 or 1. Unlike continuous analog amplitudes, binary logic provides robustness against thermal noise and signal degradation.',
          'In cryptographic protocols, secret keys are represented as sequences of independent, uniformly distributed random bits: K ∈ {0, 1}^n.',
        ],
        formulaOrCode: 'K = b_1 b_2 b_3 \\dots b_n, \\quad b_i \\in \\{0, 1\\}',
      },
    ],
    quickCheck: {
      question: 'In cryptographic key generation, what statistical property must a binary sequence possess?',
      options: [
        'Each bit must be independent and uniformly distributed with P(0) = P(1) = 0.5.',
        'The sequence must alternate strictly between 0 and 1.',
        'The first half of bits must match the second half.',
        'Bits must be divisible by 8.',
      ],
      correctIndex: 0,
      explanation: 'Cryptographic security requires true randomness where bits have equal probability (50% each) and zero mutual correlation.',
    },
  },
  {
    id: 'l1-data-encoding',
    level: 1,
    levelName: 'Classical Computing & Communication',
    title: 'Data Encoding',
    readingTime: '6 min read',
    overview: 'Transforming arbitrary messages into bit arrays through ASCII, UTF-8, and physical carrier modulations.',
    keyConcepts: ['ASCII standard', 'UTF-8 variable length', 'Non-Return-to-Zero (NRZ)', 'Pulse Modulation'],
    detailedContent: [
      {
        sectionTitle: 'From Text to Binary Vectors',
        paragraphs: [
          'Human-readable text strings are converted into binary sequences using standards such as ASCII (7-bit / 8-bit) and UTF-8. For instance, the character "Q" maps to decimal 81, which in 8-bit binary is 01010001.',
          'When transmitted across communication networks, these binary arrays are represented physically by optical pulses or phase shifts.',
        ],
        formulaOrCode: "'Q' \\to 81_{10} = 01010001_2, \\quad 'K' \\to 75_{10} = 01001011_2",
      },
    ],
    quickCheck: {
      question: 'What is the 8-bit ASCII binary representation of the capital letter "A" (ASCII 65)?',
      options: ['01000001', '10000010', '01000010', '00100001'],
      correctIndex: 0,
      explanation: '65 in decimal is 64 + 1 = 2^6 + 2^0 = 01000001 in binary.',
    },
  },
  {
    id: 'l1-cryptography',
    level: 1,
    levelName: 'Classical Computing & Communication',
    title: 'Cryptography',
    readingTime: '7 min read',
    overview: 'Symmetric and asymmetric cryptographic principles, computational complexity assumptions, and quantum vulnerability.',
    keyConcepts: ['Confidentiality', 'Integrity', 'RSA & ECC', 'Quantum Computer Threat'],
    detailedContent: [
      {
        sectionTitle: 'Computational vs Information-Theoretic Security',
        paragraphs: [
          'Modern asymmetric cryptography (RSA, Elliptic Curve Cryptography) relies on computational hardness assumptions, such as the difficulty of prime factorization or computing discrete logarithms on classical computers.',
          'However, Peter Shor demonstrated in 1994 that large-scale fault-tolerant quantum computers can solve these problems in polynomial time. Therefore, quantum-safe alternatives are critical to protect communication.',
        ],
      },
    ],
    quickCheck: {
      question: 'Why does asymmetric cryptography like RSA face obsolescence in the quantum era?',
      options: [
        "Shor's algorithm can factor large integers and solve discrete logs in polynomial time on a quantum computer.",
        'Quantum computers disable fiber optic cables.',
        'RSA keys are only 8 bits long.',
        'Symmetric ciphers do not use mathematical keys.',
      ],
      correctIndex: 0,
      explanation: "Shor's quantum algorithm factors RSA integers in O((log N)^3) polynomial time, breaking RSA and ECC schemes.",
    },
  },
  {
    id: 'l1-one-time-pad',
    level: 1,
    levelName: 'Classical Computing & Communication',
    title: 'One-Time Pad',
    readingTime: '8 min read',
    overview: 'The only mathematically proven unconditionally secure cipher, requiring a shared random key as long as the plaintext.',
    keyConcepts: ['Shannon perfect secrecy', 'Bitwise XOR (⊕)', 'Key reuse vulnerability', 'Key distribution problem'],
    detailedContent: [
      {
        sectionTitle: 'Perfect Secrecy Condition',
        paragraphs: [
          'In 1949, Claude Shannon mathematically proved that the One-Time Pad (OTP) achieves perfect secrecy: the ciphertext C reveals zero mutual information about the plaintext M, provided the key K is truly random, used only once, and never exposed.',
          'Encryption is performed via bitwise Exclusive-OR (XOR): C = M ⊕ K. Decryption is identical: M = C ⊕ K.',
        ],
        formulaOrCode: 'C_i = M_i \\oplus K_i, \\quad M_i = C_i \\oplus K_i, \\quad I(M; C) = 0',
      },
      {
        sectionTitle: 'The Classical Key Distribution Bottleneck',
        paragraphs: [
          'The historical barrier to widespread OTP adoption has been key distribution: how do Alice and Bob securely share gigabytes of random key bits without an interceptor copying them? This is precisely the problem Quantum Key Distribution solves.',
        ],
      },
    ],
    quickCheck: {
      question: 'What happens if a One-Time Pad key is reused to encrypt two different messages M1 and M2?',
      options: [
        'C1 ⊕ C2 = M1 ⊕ M2, canceling the key and leaking the message differences to an eavesdropper.',
        'The ciphertext becomes impossible to decrypt.',
        'The key expands automatically.',
        'Nothing; OTP remains unconditionally secure under reuse.',
      ],
      correctIndex: 0,
      explanation: 'XORing two ciphertexts encrypted with the same key cancels out the key (C1 ⊕ C2 = M1 ⊕ M2), exposing statistical patterns and leaking both plaintexts.',
    },
  },
  {
    id: 'l1-fiber-optic-communication',
    level: 1,
    levelName: 'Classical Computing & Communication',
    title: 'Fiber Optic Communication',
    readingTime: '6 min read',
    overview: 'Transmission of optical photons through high-purity silica glass waveguides at telecommunication wavelengths.',
    keyConcepts: ['Total internal reflection', 'Telecom wavelengths (1310nm / 1550nm)', 'Fiber attenuation (dB/km)', 'Single-mode fiber (SMF-28)'],
    detailedContent: [
      {
        sectionTitle: 'Optical Waveguides and Attenuation',
        paragraphs: [
          'Fiber optic cables guide electromagnetic radiation via total internal reflection between a higher-index silica core (n ≈ 1.468) and a lower-index cladding. Single-mode optical fiber (SMF-28) is standard in modern telecommunications.',
          'At the telecommunications C-band (1550 nm), standard silica fiber exhibits an attenuation minimum of approximately 0.2 dB/km, which corresponds to roughly 50% photon transmission every 15 kilometers.',
        ],
        formulaOrCode: 'P(z) = P_0 \\cdot 10^{-\\alpha z / 10}, \\quad \\alpha \\approx 0.2\\,\\text{dB/km at } 1550\\,\\text{nm}',
      },
    ],
    quickCheck: {
      question: 'Why are 1550 nm wavelength photons preferred for long-distance fiber-optic QKD?',
      options: [
        'Silica glass optical fiber has its lowest attenuation (loss) minimum (~0.2 dB/km) around 1550 nm.',
        '1550 nm photons travel faster than the speed of light in vacuum.',
        '1550 nm photons cannot be absorbed by photodetectors.',
        'Classical computers cannot read 1550 nm light.',
      ],
      correctIndex: 0,
      explanation: 'Standard silica telecommunication fibers exhibit an attenuation valley around 1550 nm (approx 0.18–0.20 dB/km), maximizing transmission range before photons are absorbed.',
    },
  },

  // LEVEL 2: Quantum Fundamentals for BB84
  {
    id: 'l2-qubit',
    level: 2,
    levelName: 'Quantum Fundamentals for BB84',
    title: 'Qubit',
    readingTime: '7 min read',
    overview: 'The fundamental two-level quantum mechanical state space, Dirac ket notation, and Bloch sphere representation.',
    keyConcepts: ['Two-level quantum state', 'State vector |ψ⟩', 'Complex probability amplitudes', 'Normalization constraint'],
    detailedContent: [
      {
        sectionTitle: 'Mathematical Definition of a Qubit',
        paragraphs: [
          'A classical bit resides in one of two discrete states: 0 or 1. A quantum bit (qubit) is a normalized vector in a two-dimensional complex Hilbert space ℂ².',
          'The state is expressed in Dirac bra-ket notation as a linear combination of orthonormal computational basis states |0⟩ and |1⟩.',
        ],
        formulaOrCode: '|\\psi\\rangle = \\alpha |0\\rangle + \\beta |1\\rangle, \\quad |\\alpha|^2 + |\\beta|^2 = 1, \\quad \\alpha, \\beta \\in \\mathbb{C}',
      },
    ],
    quickCheck: {
      question: 'What is the physical meaning of |α|² and |β|² in the qubit state |ψ⟩ = α|0⟩ + β|1⟩?',
      options: [
        'The probabilities of measuring the qubit in states |0⟩ and |1⟩ respectively.',
        'The speed and wavelength of the photon.',
        'The physical weight of the atom.',
        'The error rate of the quantum channel.',
      ],
      correctIndex: 0,
      explanation: 'By the Born rule, |α|² is the probability that projective measurement in the computational basis yields outcome 0, and |β|² yields outcome 1.',
    },
  },
  {
    id: 'l2-photon',
    level: 2,
    levelName: 'Quantum Fundamentals for BB84',
    title: 'Photon',
    readingTime: '6 min read',
    overview: 'The elementary quantum of the electromagnetic field acting as the mobile information carrier (flying qubit) in QKD.',
    keyConcepts: ['Quantized electromagnetic field', 'Single-photon sources', 'Weak coherent pulses (WCP)', 'Decoy state method'],
    detailedContent: [
      {
        sectionTitle: 'Photons as Flying Qubits',
        paragraphs: [
          'In quantum key distribution, photons are the ideal physical carrier because they travel at the speed of light in optical fibers (v ≈ 200,000 km/s) and interact extremely weakly with their ambient environment, preserving quantum coherence over tens of kilometers.',
          'Practical QKD systems frequently use heavily attenuated semiconductor laser diodes producing weak coherent pulses with mean photon number μ < 1 (typically μ ≈ 0.1 to 0.6 photons per pulse).',
        ],
      },
    ],
    quickCheck: {
      question: 'Why are weak coherent laser pulses attenuated to a mean photon number μ < 1 in practical BB84 systems?',
      options: [
        'To reduce the probability that a single pulse contains two or more photons, mitigating Photon Number Splitting (PNS) attacks.',
        'To make the laser brighter for human vision.',
        'Because optical fibers only accept micro-watt power levels.',
        'To invert the photon polarization.',
      ],
      correctIndex: 0,
      explanation: 'Poissonian photon statistics mean multiphoton pulses can be split by Eve without Bob noticing. Keeping μ < 1 suppresses multiphoton emission probabilities.',
    },
  },
  {
    id: 'l2-polarization',
    level: 2,
    levelName: 'Quantum Fundamentals for BB84',
    title: 'Polarization',
    readingTime: '7 min read',
    overview: 'The spatial orientation of the photon oscillating electric field vector used to encode binary bits in BB84.',
    keyConcepts: ['Horizontal (H / 0°)', 'Vertical (V / 90°)', 'Diagonal (D / 45°)', 'Anti-diagonal (A / 135°)'],
    detailedContent: [
      {
        sectionTitle: 'Linear Polarization States',
        paragraphs: [
          'A photon propagating along the z-axis has its transverse electric field oscillating in the x-y plane. In BB84, four linear polarization states are used:',
          '1. Horizontal |H⟩ (0°): Represents bit 0 in Rectilinear basis (+)',
          '2. Vertical |V⟩ (90°): Represents bit 1 in Rectilinear basis (+)',
          '3. Diagonal |D⟩ (45°): Represents bit 0 in Diagonal basis (×)',
          '4. Anti-diagonal |A⟩ (135°): Represents bit 1 in Diagonal basis (×)',
        ],
        formulaOrCode: '|D\\rangle = \\frac{1}{\\sqrt{2}}(|H\\rangle + |V\\rangle), \\quad |A\\rangle = \\frac{1}{\\sqrt{2}}(|H\\rangle - |V\\rangle)',
      },
    ],
    quickCheck: {
      question: 'How is a diagonal 45° polarized photon represented mathematically in terms of horizontal and vertical states?',
      options: [
        '|D⟩ = (|H⟩ + |V⟩) / √2',
        '|D⟩ = |H⟩ · |V⟩',
        '|D⟩ = |H⟩ - 2|V⟩',
        '|D⟩ = √2 |H⟩',
      ],
      correctIndex: 0,
      explanation: '45° polarization is an equal superposition of horizontal and vertical polarization components: (|H⟩ + |V⟩) / √2.',
    },
  },
  {
    id: 'l2-superposition',
    level: 2,
    levelName: 'Quantum Fundamentals for BB84',
    title: 'Superposition',
    readingTime: '6 min read',
    overview: 'Linear combination of basis states enabling quantum non-orthogonality and preventing eavesdropper cloning.',
    keyConcepts: ['Linearity of quantum mechanics', 'State vector superposition', 'Interference', 'Non-orthogonal states'],
    detailedContent: [
      {
        sectionTitle: 'Superposition and Non-Orthogonal States',
        paragraphs: [
          'In quantum mechanics, if |0⟩ and |1⟩ are valid physical states, any linear combination α|0⟩ + β|1⟩ is also an admissible physical state.',
          'Crucially for cryptography, the four BB84 states are non-orthogonal: |⟨0|+⟩|² = |⟨0|D⟩|² = 1/2. Quantum mechanics dictates that non-orthogonal states cannot be distinguished with 100% certainty by any physical measurement.',
        ],
        formulaOrCode: '|\\langle H | D \\rangle|^2 = \\left| \\frac{1}{\\sqrt{2}} \\right|^2 = \\frac{1}{2} = 50\\%',
      },
    ],
    quickCheck: {
      question: 'What is the probability of a 45° polarized photon passing through a 0° horizontal polarizing filter?',
      options: ['50% (1/2)', '100%', '0%', '25%'],
      correctIndex: 0,
      explanation: "By Malus's Law and the Born rule: cos²(45° - 0°) = (1/√2)² = 1/2 = 50%. The outcome is completely random.",
    },
  },
  {
    id: 'l2-quantum-measurement',
    level: 2,
    levelName: 'Quantum Fundamentals for BB84',
    title: 'Quantum Measurement',
    readingTime: '8 min read',
    overview: 'Wavefunction collapse, projective measurements (POVM), and the irreversible disturbance introduced by observation.',
    keyConcepts: ['Wavefunction collapse', 'Projection operator', 'Born rule', 'Measurement disturbance'],
    detailedContent: [
      {
        sectionTitle: 'The Irreversible Disturbance of Measurement',
        paragraphs: [
          'When an observer measures a quantum state, the state collapses probabilistically into one of the eigenstates of the measurement operator. The original superposition is permanently destroyed.',
          'If an eavesdropper (Eve) intercepts a photon and measures it in the wrong basis, she collapses its state. When she attempts to resend a photon to Bob, her wrong basis selection introduces observable errors.',
        ],
        formulaOrCode: 'P(m) = \\langle \\psi | M_m^\\dagger M_m | \\psi \\rangle, \\quad |\\psi\'\\rangle = \\frac{M_m |\\psi\\rangle}{\\sqrt{P(m)}}',
      },
    ],
    quickCheck: {
      question: 'What happens to a diagonal state |D⟩ when measured with a rectilinear (+) filter?',
      options: [
        'It collapses irreversibly to either |H⟩ (0°) or |V⟩ (90°) with equal 50% probability.',
        'It passes through unchanged as |D⟩.',
        'It is destroyed with zero output.',
        'It doubles its frequency.',
      ],
      correctIndex: 0,
      explanation: 'Measurement in an incompatible basis forces the quantum state to collapse randomly into one of the eigenstates of that basis.',
    },
  },
  {
    id: 'l2-quantum-basis',
    level: 2,
    levelName: 'Quantum Fundamentals for BB84',
    title: 'Quantum Basis',
    readingTime: '7 min read',
    overview: 'Sets of mutually orthonormal vectors spanning the state space and the concept of mutually unbiased bases (MUB).',
    keyConcepts: ['Rectilinear basis (+)', 'Diagonal basis (×)', 'Mutually Unbiased Bases (MUB)', 'Inner product overlap'],
    detailedContent: [
      {
        sectionTitle: 'Mutually Unbiased Bases in BB84',
        paragraphs: [
          'Two orthonormal bases B1 and B2 in a d-dimensional Hilbert space are Mutually Unbiased if the square modulus of the inner product between any state from B1 and any state from B2 is exactly 1/d.',
          'For qubits (d=2), the Rectilinear basis { |0⟩, |1⟩ } and Diagonal basis { |+⟩, |-⟩ } form a pair of MUBs: |⟨b_1|b_2⟩|² = 1/2 for all pairs.',
        ],
        formulaOrCode: '\\forall |u\\rangle \\in B_1, |v\\rangle \\in B_2: \\quad |\\langle u | v \\rangle|^2 = \\frac{1}{2}',
      },
    ],
    quickCheck: {
      question: 'If Bob measures a photon in the same basis Alice used to prepare it, what is Bob’s detection accuracy (ignoring channel noise)?',
      options: ['100% deterministic agreement', '50% random chance', '0% inversion', '75% accuracy'],
      correctIndex: 0,
      explanation: 'When sender and receiver use conjugate identical bases, the measured state aligns exactly with an eigenstate, yielding 100% fidelity.',
    },
  },
  {
    id: 'l2-no-cloning-theorem',
    level: 2,
    levelName: 'Quantum Fundamentals for BB84',
    title: 'No-Cloning Theorem',
    readingTime: '8 min read',
    overview: 'The fundamental physical theorem proven by Wootters, Zurek, and Dieks stating that an arbitrary unknown quantum state cannot be cloned.',
    keyConcepts: ['Unitary evolution', 'Linearity of quantum operators', 'Wootters-Zurek proof (1982)', 'Security implication for eavesdropping'],
    detailedContent: [
      {
        sectionTitle: 'The Mathematical Proof of No-Cloning',
        paragraphs: [
          'Suppose there exists a unitary cloning operator U such that for any arbitrary quantum state |ψ⟩ and a blank ancilla state |e⟩, U(|ψ⟩|e⟩) = |ψ⟩|ψ⟩.',
          'For two distinct states |ψ⟩ and |φ⟩, unitarity requires inner products to be preserved: ⟨ψ|φ⟩ = ⟨ψ|⟨e| U† U |φ⟩|e⟩ = (⟨ψ|φ⟩)². This equality holds if and only if ⟨ψ|φ⟩ = 0 or ⟨ψ|φ⟩ = 1, meaning only orthogonal or identical states could be copied.',
        ],
        formulaOrCode: '\\langle \\psi | \\phi \\rangle = (\\langle \\psi | \\phi \\rangle)^2 \\implies \\langle \\psi | \\phi \\rangle \\in \\{0, 1\\} \\quad \\text{[Contradiction]}',
      },
      {
        sectionTitle: 'Why No-Cloning Guarantees QKD Security',
        paragraphs: [
          'Because Eve cannot clone the quantum state of Alice’s photon, she cannot keep a perfect copy while forwarding the original to Bob. Any measurement she performs disturbs the state, introducing detectable errors.',
        ],
      },
    ],
    quickCheck: {
      question: 'Why is the No-Cloning Theorem the cornerstone of Quantum Key Distribution security?',
      options: [
        'An eavesdropper cannot duplicate unknown flying qubits to read them later without creating detectable physical disturbances.',
        'It prevents fiber optic cables from splitting into two cables.',
        'It forces all photons to travel at the speed of sound.',
        'It encrypts the hard drive of the receiver.',
      ],
      correctIndex: 0,
      explanation: 'Without the ability to clone arbitrary states, an eavesdropper cannot tap the line silently. Any measurement she executes alters the quantum state.',
    },
  },

  // LEVEL 3: QKD & BB84
  {
    id: 'l3-qkd-overview',
    level: 3,
    levelName: 'QKD & BB84 Protocol',
    title: 'Quantum Key Distribution',
    readingTime: '8 min read',
    overview: 'How quantum mechanics transforms key exchange from computational unbreakability to physical information-theoretic security.',
    keyConcepts: ['Key agreement vs data transmission', 'Quantum Channel vs Classical Channel', 'Information-theoretic security', 'Symmetric key renewal'],
    detailedContent: [
      {
        sectionTitle: 'What QKD Is and Is Not',
        paragraphs: [
          'A common misconception is that QKD transmits user messages directly via quantum channels. In reality, QKD is strictly a key distribution mechanism: it establishes an identical, shared, secret string of random binary numbers between two authenticated parties.',
          'Once the key is shared, Alice and Bob encrypt regular user data (text, video, files) over standard classical networks using symmetric ciphers like One-Time Pad or AES-256.',
        ],
      },
    ],
    quickCheck: {
      question: 'What is transmitted over the quantum optical fiber channel in a QKD system?',
      options: [
        'Single photons carrying quantum states to establish a shared random cryptographic key.',
        'Encrypted credit card files and emails directly.',
        'Classical high-power laser signals.',
        'Encrypted passwords stored on hard drives.',
      ],
      correctIndex: 0,
      explanation: 'The quantum channel carries single-photon quantum states strictly to negotiate shared random cryptographic keys, not the payload messages themselves.',
    },
  },
  {
    id: 'l3-bb84-protocol',
    level: 3,
    levelName: 'QKD & BB84 Protocol',
    title: 'BB84 Protocol',
    readingTime: '9 min read',
    overview: 'The seminal 1984 protocol created by Charles Bennett and Gilles Brassard utilizing 4 polarization states across 2 non-orthogonal bases.',
    keyConcepts: ['Bennett & Brassard (1984)', '4 Polarization states (0°, 90°, 45°, 135°)', '2 Bases (+ and ×)', 'Two-channel architecture'],
    detailedContent: [
      {
        sectionTitle: 'Protocol Architecture',
        paragraphs: [
          'Published in December 1984, BB84 was the world’s first quantum cryptography protocol. It relies on Alice sending single photons polarized in one of four states chosen randomly from two conjugate bases: Rectilinear (+) and Diagonal (×).',
          'Bob independently chooses a measurement basis at random for each incoming photon. After transmission, they communicate over an authenticated public classical channel to announce their basis choices.',
        ],
        formulaOrCode: '\\text{Bit } 0: \\; |0^\\circ\\rangle (+) \\;\\text{or}\\; |45^\\circ\\rangle (\\times); \\quad \\text{Bit } 1: \\; |90^\\circ\\rangle (+) \\;\\text{or}\\; |135^\\circ\\rangle (\\times)',
      },
    ],
    quickCheck: {
      question: 'How many distinct quantum polarization states are utilized in the BB84 protocol?',
      options: ['4 states across 2 bases', '2 states across 1 basis', '8 states across 4 bases', '1 state only'],
      correctIndex: 0,
      explanation: 'BB84 uses 4 states (0°, 90°, 45°, 135°) divided across 2 non-orthogonal bases (+ and ×).',
    },
  },
  {
    id: 'l3-alice-bob-eve',
    level: 3,
    levelName: 'QKD & BB84 Protocol',
    title: 'Alice, Bob, and Eve',
    readingTime: '7 min read',
    overview: 'The canonical cryptographic actors: Alice (transmitter), Bob (receiver), and Eve (eavesdropper performing intercept-resend).',
    keyConcepts: ['Legitimate parties', 'Eavesdropping strategy', 'Intercept-Resend attack', 'State perturbation'],
    detailedContent: [
      {
        sectionTitle: 'The Intercept-Resend Attack',
        paragraphs: [
          'In an intercept-resend attack, Eve intercepts Alice’s photon, chooses a measurement basis at random, records the outcome, prepares a new photon in her measured state, and forwards it to Bob.',
          'Because Eve does not know Alice’s basis, she guesses wrong 50% of the time. When she guesses wrong, she collapses the photon into the wrong basis, causing Bob to measure the wrong bit 50% of the time even when Bob and Alice picked the same basis.',
        ],
        formulaOrCode: 'P(\\text{Error} | \\text{Bases match}) = P(\\text{Eve wrong}) \\times P(\\text{Bob error} | \\text{Eve wrong}) = \\frac{1}{2} \\times \\frac{1}{2} = 25\\%',
      },
    ],
    quickCheck: {
      question: 'What is the theoretical error rate (QBER) introduced into the sifted key if Eve intercepts and resends 100% of the photons?',
      options: ['25%', '50%', '0%', '100%'],
      correctIndex: 0,
      explanation: 'Eve guesses wrong 50% of the time, and when she does, Bob gets an error 50% of the time: 0.5 × 0.5 = 25% error rate in the sifted key.',
    },
  },
  {
    id: 'l3-encoding-and-measurement',
    level: 3,
    levelName: 'QKD & BB84 Protocol',
    title: 'Encoding and Measurement',
    readingTime: '8 min read',
    overview: 'Hardware implementation: laser pulses, polarization modulators, polarizing beam splitters (PBS), and single-photon avalanche diodes (SPAD).',
    keyConcepts: ['Polarizing Beam Splitter (PBS)', 'Pockels cell modulator', 'Single-Photon Avalanche Diodes (SPAD)', 'Dark count rate'],
    detailedContent: [
      {
        sectionTitle: 'Hardware Implementation of BB84',
        paragraphs: [
          'Alice uses a laser diode combined with high-speed electro-optic modulators (such as a Pockels cell or liquid crystal retarder) to rotate photon polarizations at gigahertz clock rates.',
          'Bob directs received photons into a 50:50 passive beam splitter to choose his measurement basis randomly, followed by Polarizing Beam Splitters (PBS) and Single-Photon Avalanche Diodes (SPADs) or Superconducting Nanowire Single-Photon Detectors (SNSPDs).',
        ],
      },
    ],
    quickCheck: {
      question: 'What optical device separates orthogonal polarization states into two distinct spatial paths in Bob’s receiver?',
      options: [
        'A Polarizing Beam Splitter (PBS)',
        'A standard mirror',
        'A magnifying glass',
        'A solar panel',
      ],
      correctIndex: 0,
      explanation: 'A Polarizing Beam Splitter transmits horizontally polarized light while reflecting vertically polarized light, directing them to separate detectors.',
    },
  },
  {
    id: 'l3-sifting',
    level: 3,
    levelName: 'QKD & BB84 Protocol',
    title: 'Sifting',
    readingTime: '7 min read',
    overview: 'Public basis comparison over classical channels to filter out mismatched measurements, retaining roughly 50% of the raw bits.',
    keyConcepts: ['Public classical channel', 'Basis announcement (not bit values!)', 'Sifted key', '50% theoretical yield'],
    detailedContent: [
      {
        sectionTitle: 'The Sifting Step',
        paragraphs: [
          'After Bob detects the photons, Alice and Bob exchange their chosen bases (+ or ×) over the classical channel. Crucially, they NEVER announce the actual bit values (0 or 1).',
          'Whenever their bases match, they keep the bit. When their bases differ, they discard the bit. In an ideal channel without eavesdropping, matching bases yield ~50% of the transmitted bits as the "sifted key".',
        ],
        formulaOrCode: '\\text{Keep } b_i \\iff \\text{Basis}_A(i) == \\text{Basis}_B(i)',
      },
    ],
    quickCheck: {
      question: 'During the sifting phase, what information do Alice and Bob exchange over the public channel?',
      options: [
        'Only the basis choices (+ or ×) used for each photon, NEVER the bit values.',
        'Their private decrypted passwords.',
        'The complete bit values of their keys.',
        'The laser wavelengths and serial numbers.',
      ],
      correctIndex: 0,
      explanation: 'Only the basis choices are revealed. Disclosing the bit values would allow anyone listening to learn the secret key.',
    },
  },
  {
    id: 'l3-qber',
    level: 3,
    levelName: 'QKD & BB84 Protocol',
    title: 'QBER',
    readingTime: '8 min read',
    overview: 'Quantum Bit Error Rate estimation to quantify channel noise, detector dark counts, and bound potential eavesdropper information.',
    keyConcepts: ['Error fraction formula', 'Test bit sample sacrifice', 'Shor-Preskill security threshold (~11%)', 'Noise floor'],
    detailedContent: [
      {
        sectionTitle: 'Definition and Thresholds of QBER',
        paragraphs: [
          'The Quantum Bit Error Rate (QBER) is the ratio of incorrect bits in the sifted key to the total number of tested sifted bits.',
          'Alice and Bob publicly compare a randomly selected subset of their sifted key bits to calculate the QBER. If the QBER is below the theoretical threshold of ~11.0% (for one-way classical post-processing under BB84), they proceed. If QBER > 11%, an eavesdropper may possess too much information, and the session is aborted.',
        ],
        formulaOrCode: '\\text{QBER} = \\frac{N_{\\text{error}}}{N_{\\text{sample}}} \\times 100\\%, \\quad \\text{Threshold} \\le 11.0\\%',
      },
    ],
    quickCheck: {
      question: 'What is the critical QBER threshold for the standard BB84 protocol above which secure key distribution is aborted?',
      options: ['Approximately 11.0%', '50.0%', '1.0%', '85.0%'],
      correctIndex: 0,
      explanation: 'Under the Shor-Preskill security proof, 11% is the upper bound of tolerable error; above 11%, Eve could know more about the key than error correction can remove.',
    },
  },
  {
    id: 'l3-error-correction',
    level: 3,
    levelName: 'QKD & BB84 Protocol',
    title: 'Error Correction',
    readingTime: '7 min read',
    overview: 'Classical reconciliation protocols (Cascade, Winnow, LDPC) that eliminate bit errors between Alice and Bob while minimizing leaked parity information.',
    keyConcepts: ['Cascade protocol', 'Winnow algorithm', 'Low-Density Parity-Check (LDPC)', 'Information leakage to Eve'],
    detailedContent: [
      {
        sectionTitle: 'Information Reconciliation',
        paragraphs: [
          'Even in an honest channel without Eve, optical fiber imperfections, alignment drift, and detector dark counts cause 1%–4% error rates. Error correction eliminates these discrepancies so Alice and Bob share identical bitstrings.',
          'Modern QKD systems employ Low-Density Parity-Check (LDPC) codes operating close to the Shannon limit, minimizing the number of parity bits disclosed over the classical channel.',
        ],
      },
    ],
    quickCheck: {
      question: 'Why must error correction algorithms in QKD minimize the number of parity bits exchanged?',
      options: [
        'Every parity bit revealed over the public channel gives Eve partial information about the secret key.',
        'Parity bits overheat the fiber optic cable.',
        'Parity bits invert the Alice laser.',
        'Classical channels cannot transmit parity.',
      ],
      correctIndex: 0,
      explanation: 'Any parity data sent publicly is intercepted by Eve. The more parity information leaked, the more bits must be sacrificed during privacy amplification.',
    },
  },
  {
    id: 'l3-privacy-amplification',
    level: 3,
    levelName: 'QKD & BB84 Protocol',
    title: 'Privacy Amplification',
    readingTime: '8 min read',
    overview: 'Universal hashing techniques that compress the reconciled key, reducing Eve mutual information to an exponentially negligible fraction.',
    keyConcepts: ['Universal Hash Functions (Toeplitz)', 'Leftover Hash Lemma', 'Key compression factor', 'Negligible security parameter (ε)'],
    detailedContent: [
      {
        sectionTitle: 'Eliminating Eavesdropper Information',
        paragraphs: [
          'After error correction, Eve may hold partial knowledge of the key from channel interception and leaked parity bits. Privacy amplification uses universal hash functions to compress the n-bit reconciled key down to a shorter m-bit secret key (m < n).',
          'By the Leftover Hash Lemma, this mathematical compression reduces Eve’s mutual information to an exponentially tiny value (e.g. 2^-100), yielding an unconditionally secure key.',
        ],
        formulaOrCode: 'K_{\\text{final}} = h(K_{\\text{reconciled}}), \\quad I(K_{\\text{final}}; E) \\le 2^{-s}',
      },
    ],
    quickCheck: {
      question: 'What mathematical mechanism is applied during Privacy Amplification to destroy Eve’s partial key knowledge?',
      options: [
        'Universal 2-hashing (such as Toeplitz matrix multiplication) compressing the key into a shorter, perfectly secure string.',
        'Repeating the key three times.',
        'Adding zeros at the end of the key.',
        'Converting the key to decimal.',
      ],
      correctIndex: 0,
      explanation: 'Universal hashing mixes all input bits so that even slight partial knowledge of the original bits provides virtually zero knowledge of the hashed output bits.',
    },
  },
  {
    id: 'l3-secret-key-generation',
    level: 3,
    levelName: 'QKD & BB84 Protocol',
    title: 'Secret Key Generation',
    readingTime: '7 min read',
    overview: 'The complete end-to-end pipeline outputting verified symmetric random key material ready for One-Time Pad or AES-256-GCM encryption.',
    keyConcepts: ['Final secure bit rate', 'Symmetric key rotation', 'OTP payload encryption', 'End-to-end cryptographic pipeline'],
    detailedContent: [
      {
        sectionTitle: 'From Quantum States to Cryptographic Keys',
        paragraphs: [
          'The complete BB84 pipeline: (1) Quantum State Preparation & Transmission → (2) Bob Measurement → (3) Sifting → (4) QBER Estimation → (5) Error Correction → (6) Privacy Amplification.',
          'The final key is stored in secure Key Management Systems (KMS) and fed directly into high-throughput hardware encryptors protecting financial, healthcare, government, and telecommunications data.',
        ],
      },
    ],
    quickCheck: {
      question: 'What is the final outcome of a successful BB84 execution between Alice and Bob?',
      options: [
        'An identical, secret, uniformly random bit string shared only between Alice and Bob with bounded eavesdropper information.',
        'A public certificate signed by a central bank.',
        'A single photon trapped forever in a box.',
        'A quantum computer program.',
      ],
      correctIndex: 0,
      explanation: 'The successful output is a shared, truly random secret cryptographic key known with high probability only to Alice and Bob.',
    },
  },
];
