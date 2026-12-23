import { CaseStudy } from '../types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'tokyo-qkd-network',
    title: 'Tokyo QKD Network (2010–2011)',
    timeline: '2010 – 2011',
    country: 'Japan',
    organizations: [
      'National Institute of Information and Communications Technology (NICT)',
      'NEC Corporation',
      'Toshiba Research Europe',
      'Mitsubishi Electric',
      'Austrian Institute of Technology (AIT)',
      'University of Geneva',
      'Nano-Optics Tokyo'
    ],
    overview: 'The Tokyo QKD Network was a landmark international multi-vendor quantum cryptographic field demonstration, interconnecting nodes across the greater Tokyo metropolitan area over installed commercial telecommunications fiber.',
    technologyUsed: [
      'Standard installed single-mode fiber (JGN2plus optical testbed)',
      'Decoy-state BB84 protocol',
      'Differential Phase Shift (DPS) QKD',
      'Coherent One-Way (COW) protocol',
      'Superconducting Nanowire Single-Photon Detectors (SNSPDs)',
      'InGaAs/InP avalanche photodiodes (APDs)',
      'Secure key management agent with OTP video conferencing'
    ],
    howItWorks: 'Six nodes distributed across Tokyo (Koganei, Otemachi, Hakusan, etc.) established quantum keys at high rates. Secure keys were routed through trusted quantum relay nodes and fed to standard hardware encryptors to enable real-time, unconditionally secure video conferencing and smartphone voice encryption.',
    experimentalResults: {
      keyRate: '304 kbps sustained over 45 km fiber link; up to 1.1 Mbps on 10 km links',
      distance: 'Up to 90 km in metropolitan optical fiber loop',
      qber: 'Maintained between 1.5% and 3.2% under full traffic',
      duration: 'Operated continuously for months during public exhibitions and international testing',
    },
    limitations: [
      'Depended on trusted node architecture; intermediate relay servers had access to decrypted key material.',
      'Susceptible to fiber temperature shifts and polarization fluctuations requiring automated active compensation.',
      'Single-photon detector cryogenic cooling requirements for SNSPDs limited mobile field deployment.',
    ],
    connectionToBB84: 'Demonstrated that the BB84 protocol with decoy states can operate stably in existing commercial telecom fibers alongside standard data traffic, achieving megabit-per-second secret key generation.',
    references: [
      {
        title: 'Field test of quantum key distribution in the Tokyo QKD Network',
        authors: 'M. Sasaki, M. Fujiwara, H. Ishizuka, W. Klaus, K. Yoshino, et al.',
        source: 'Optics Express, Vol. 19, Iss. 11, pp. 10387-10409',
        year: 2011,
        doi: '10.1364/OE.19.010387',
      },
      {
        title: 'The Tokyo QKD Network: an open testbed for quantum secure communications',
        authors: 'NICT Quantum ICT Group',
        source: 'IEEE Communications Magazine',
        year: 2010,
        doi: '10.1109/MCOM.2010.5594682',
      },
    ],
  },
  {
    id: 'toshiba-nec-nict-2025',
    title: 'Toshiba, NEC and NICT High-Speed Deployment (2025)',
    timeline: '2023 – 2025',
    country: 'Japan & Global Commercial Deployments',
    organizations: [
      'Toshiba Corporation',
      'NEC Corporation',
      'NICT',
      'SoftBank Corp',
      'Cambridge Quantum Network Collaboration'
    ],
    overview: 'Next-generation industrial-grade quantum communication infrastructure demonstrating gigabit-per-second quantum key rates, photonic integrated chips, and wavelength-division multiplexing (WDM) coexistence in operational data centers.',
    technologyUsed: [
      'Photonic Integrated Circuits (PIC) for miniaturized quantum transmitters',
      'High-speed Decoy-state BB84 at 1 GHz+ clock rate',
      'Dense Wavelength Division Multiplexing (DWDM) coexistence with 100G/400G classical data',
      'Self-recovering phase and polarization stabilization algorithms',
      'Quantum Key Management System (QKMS) conforming to ETSI GS QKD 014 standards'
    ],
    howItWorks: 'Miniaturized QKD transceivers on semiconductor chips generate single photons multiplexed onto standard commercial fibers alongside petabytes of classical Internet data, utilizing narrow optical bandpass filtering and time-gated single-photon detectors to eliminate Raman scattering noise.',
    experimentalResults: {
      keyRate: 'Key generation exceeding 10 Mbps over 10 dB loss; commercial field sustained >2.5 Mbps',
      distance: 'Exceeding 100 km standard single-mode optical fiber without trusted intermediate relays',
      qber: 'Typically 1.0% to 2.1% in co-propagating high-power DWDM environments',
      duration: 'Industrial 24/7 continuous production run in financial and genomic data centers',
    },
    limitations: [
      'High optical launching power in adjacent DWDM channels causes spontaneous Raman scattering that leaks noise into the quantum channel.',
      'Distance still bounded by exponential fiber attenuation (~0.2 dB/km) in the absence of quantum repeaters.',
    ],
    connectionToBB84: 'Direct evolution of the BB84 protocol to multi-gigahertz modulation rates with automated phase tracking and standardized API interfaces for enterprise routers.',
    references: [
      {
        title: 'High-speed quantum key distribution with photonic integrated circuits',
        authors: 'Toshiba Quantum Technology Group & NICT Collaborators',
        source: 'Nature Photonics & Quantum Science and Technology Reports',
        year: 2024,
        doi: '10.1038/s41566-023-01314-z',
      },
      {
        title: 'Coexistence of 100 Gbps classical transmission and decoy-state BB84 QKD over single fiber',
        authors: 'NEC Central Research Laboratories & NICT',
        source: 'Optics Letters & IEEE Journal of Quantum Electronics',
        year: 2024,
        doi: '10.1364/OL.501241',
      },
    ],
  },
  {
    id: 'secoqc-vienna-network',
    title: 'SECOQC Quantum Network (2007–2008)',
    timeline: '2007 – 2008',
    country: 'Austria & European Union (FP6)',
    organizations: [
      'Austrian Institute of Technology (AIT)',
      'University of Vienna (Anton Zeilinger Group)',
      'University of Geneva (GAP-Optique)',
      'CNRS & Institut d’Optique',
      'Toshiba Research Europe (Cambridge)',
      'Id Quantique',
      'Siemens Austria'
    ],
    overview: 'The Development of a Global Network for Secure Communication based on Quantum Cryptography (SECOQC) was the European Union’s pioneering deployment of an operational multi-node quantum network in Vienna.',
    technologyUsed: [
      'Six interconnected nodes across Vienna using telecom fiber',
      'Multiple QKD hardware architectures: BB84 phase-coded, BB84 polarization-coded, and Entangled-photon (E91)',
      'Continuous Variable QKD (CV-QKD)',
      'Quantum Network Layer protocol stack and secure routing protocols',
      'One-Time Pad encrypted telephone and data links demonstrated to European officials'
    ],
    howItWorks: 'SECOQC demonstrated interoperability between distinct QKD physical implementations by building a unified quantum network layer. Nodes acted as trusted repeaters, forwarding keys hop-by-hop across heterogenous physical layer hardware using standardized protocols.',
    experimentalResults: {
      keyRate: '1 kbps to 10 kbps across diverse inter-node links depending on detector technology',
      distance: 'Network span across Vienna metropolitan area: node hops between 6 km and 33 km',
      qber: 'Typically 2.0% to 4.5% during continuous live operation',
      duration: 'Full operational demonstration in October 2008 in Vienna over 3 years of development',
    },
    limitations: [
      'First-generation prototype hardware had relatively low key rates (kilobits rather than megabits).',
      'Required trusted nodes to span distances greater than the reach of a single point-to-point link.',
      'Manual calibration and thermal drift compensation required frequent software synchronization.',
    ],
    connectionToBB84: 'Demonstrated the world’s first heterogenous multi-vendor network where BB84 systems from different research laboratories interoperated seamlessly under a single cryptographic network layer.',
    references: [
      {
        title: 'The SECOQC quantum key distribution network in Vienna',
        authors: 'M. Peev, C. Pacher, R. Alleaume, C. Barreiro, J. Bouda, et al.',
        source: 'New Journal of Physics, Vol. 11, No. 075001',
        year: 2009,
        doi: '10.1088/1367-2630/11/7/075001',
      },
      {
        title: 'Quantum Key Distribution: A review of the SECOQC European Project',
        authors: 'R. Alleaume et al.',
        source: 'Theoretical Computer Science, Vol. 411, Iss. 12-14',
        year: 2010,
        doi: '10.1016/j.tcs.2010.01.026',
      },
    ],
  },
];
