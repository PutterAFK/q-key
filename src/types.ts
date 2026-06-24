export type Language = 'th' | 'en';

export type Basis = '+' | 'x'; // +: Rectilinear, x: Diagonal
export type Bit = 0 | 1;

export interface SiftingRound {
  id: number;
  aliceBit: Bit;
  aliceBasis: Basis;
  bobBasis: Basis;
  bobBit: Bit | null; // Bob's measured bit
  matched: boolean | null; // Whether basis matched
  kept: 'kept' | 'pending' | 'discarded'; // Keep/Discard status
  resultBit: Bit | '-' | null; // final sifted bit (or '-' if discarded)
  isEveIntercepted: boolean;
  eveBasis?: Basis;
  eveBit?: Bit;
}

export interface QuizQuestion {
  id: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  question: {
    th: string;
    en: string;
  };
  choices: {
    th: string[];
    en: string[];
  };
  correctAnswer: number; // Index of correct answer
  explanation: {
    th: string;
    en: string;
  };
}

export interface Badge {
  id: string;
  name: { th: string; en: string };
  description: { th: string; en: string };
  icon: string;
  requirement?: string;
}

export interface UserStats {
  photonsSent: number;
  keysGenerated: number;
  quizAccuracy: number;
  missionsCompleted: number;
  quizzesCompleted?: number;
  eveDetected?: boolean;
}

export interface UserProfile {
  xp: number;
  level: number;
  badges: string[]; // List of badge IDs
  coins: number;
  diamonds: number;
  stats: UserStats;
  missionProgress: number; // Out of 10 e.g. 6/10
  completedMissions?: string[];
  dailyStreak?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

// Global translations dictionary
export const translations = {
  th: {
    title: 'QUANTUM QUEST',
    subtitle: 'ระบบจำลองการสื่อสารควันตัม BB84 QKD',
    navHome: 'หน้าแรก',
    navSim: 'จำลอง BB84',
    navDecoder: 'ถอดรหัสข้อความ',
    navQuiz: 'แบบทดสอบ',
    navAchievements: 'ความสำเร็จ',
    level: 'เลเวล',
    soundOn: 'เปิดเสียง',
    soundOff: 'ปิดเสียง',
    xp: 'XP',
    guideTitle: 'ผู้ช่วยควอนตัม (Quantum Guide)',
    guideSubtitle: 'พร้อมช่วยเหลือคุณเกี่ยวกับการจำลองและเนื้อหา QKD BB84',
    guidePlaceholder: 'ถามคำถามเกี่ยวกับ BB84...',
    send: 'ส่ง',

    // Home Tab
    welcomeTitle: 'ยินดีต้อนรับสู่ Quantum Quest',
    welcomeDesc: 'เรียนรู้วิธีการส่งกุญแจเข้ารหัสลับผ่านการสื่อสารเชิงควอนตัม BB84 Protocol ที่รับประกันความปลอดภัยสูงสุดทางกายภาพ',
    btnStartMission: 'เริ่มภารกิจ',
    btnShowDemo: 'ดูตัวอย่าง',
    whatIsQuantum: 'ควอนตัมคืออะไร?',
    quantumCommTitle: 'Quantum Communication',
    quantumCommDesc: 'การส่งข้อมูลโดยใช้อนุภาคควอนตัม เช่น โฟตอน ซึ่งส่งผลให้การดักฟังข้อมูลใดๆ รบกวนสถานะและเปิดเผยตัวผู้ดักฟังทันที',
    quantumCryptTitle: 'Quantum Cryptography',
    quantumCryptDesc: 'กระบวนการเข้ารหัสลับเชิงควอนตัมเพื่อสร้างรหัสลับที่ไม่มีวันถูกถอดรหัสได้ด้วยซูเปอร์คอมพิวเตอร์ทั่วไป',
    bb84Title: 'BB84 Protocol คืออะไร?',
    bb84Desc: 'โปรโตคอลการแลกเปลี่ยนรหัสคีย์ลับเชิงควอนตัม คิดค้นโดย Charles Bennett และ Gilles Brassard ในปี 1984 ใช้ประโยชน์จากกลศาสตร์ควอนตัม',
    stepsTitle: 'ขั้นตอนการทำงานของโปรโตคอล BB84',
    step1Name: '1. Generate (สร้างกุญแจ)',
    step1Desc: 'อลิซสุ่มสร้างบิตข้อมูลและสุ่มเลือกเบสวัดเพื่อให้ได้สถานะควอนตัมสุ่ม',
    step2Name: '2. Encode (เข้ารหัสควันตัม)',
    step2Desc: 'อลิซเข้ารหัสบิตข้อมูลลงในทิศทางการโพลาไรซ์ (Polarization) ของโฟตอนเดี่ยวตามเบสที่กำหนด',
    step3Name: '3. Transmit (ส่งข้อมูล)',
    step3Desc: 'ส่งโฟตอนเดี่ยวผ่านช่องสัญญาณควอนตัม (เช่น สายใยแก้วนำแสงหรืออากาศ)',
    step4Name: '4. Measure (วัดค่าเชิงควอนตัม)',
    step4Desc: 'บ๊อบรับโฟตอนและสุ่มเลือกเบสในการวัดค่า ผลลัพธ์อาจจะตรงหรือไม่ตรงกับทิศการส่ง',
    step5Name: '5. Sift (คัดกรองเบส)',
    step5Desc: 'ทั้งสองประกาศเผยแพร่เบสที่ใช้ผ่านช่องทางสาธารณะทั่วไป และเลือกเก็บเฉพาะบิตที่ใช้เบสเดียวกัน',
    step6Name: '6. Secret Key (กุญแจลับสมบูรณ์)',
    step6Desc: 'ผลลัพธ์จากบิตที่เบสตรงกัน จะกลายเป็น "กุญแจสมมาตรร่วม (Shared Key)" ที่ใช้เข้ารหัสข้อมูลได้อย่างปลอดภัย',

    // Simulator Tab
    activeMissionTitle: 'ภารกิจของวันนี้',
    activeMissionDesc: 'สร้างและส่งโฟตอนสำเร็จตามจำนวนที่กำหนดเพื่อรับรางวัลโบนัสทวีคูณ',
    aliceSender: 'อลิซ (ผู้ส่ง)',
    chooseBit: 'เลือกบิต',
    chooseBasis: 'เลือกเบส',
    polarizationPreview: 'ตัวอย่างโพลาไรซ์',
    bitVal: 'บิต =',
    basisVal: 'เบส =',
    polarName: 'โพลาไรซ์ =',
    btnCreatePhoton: 'สร้างและส่งโฟตอน',
    quantumChannel: 'ช่องสัญญาณควอนตัม',
    transmittingPhoton: 'โฟตอนกำลังเดินทาง...',
    progress: 'ความคืบหน้า',
    bobReceiver: 'บ๊อบ (ผู้รับ)',
    chooseBobBasis: 'เลือกเบสสำหรับบ๊อบเพื่อรับและวัดค่า',
    measurementResult: 'ผลการวัดค่า',
    basisMatched: 'เบสตรงกัน!',
    basisMismatched: 'เบสไม่ตรงกัน!',
    bitMeasure: 'บิตที่วัดได้:',
    keepAction: 'บิตนี้จะถูกเก็บไว้ (Keep)',
    discardAction: 'บิตนี้จะถูกโยนทิ้ง (Discard)',
    btnSaveResult: 'บันทึกผลการจำลอง',
    siftingTableTitle: 'ตารางคัดกรอง (Sifting Table)',
    colNo: 'ลำดับ',
    colAliceBit: 'บิตของอลิซ',
    colAliceBasis: 'เบสของอลิซ',
    colBobBasis: 'เบสของบ๊อบ',
    colResult: 'ผลลัพธ์',
    colAction: 'เก็บ/ทิ้ง',
    colBitObtained: 'บิตที่ได้',
    secretKeyTitle: 'กุญแจลับที่ได้ (Secret Key)',
    keyLength: 'ความยาวคีย์ลับ:',
    bits: 'บิต',
    viewDetails: 'ดูรายละเอียดเพิ่มเติม',
    eveAttackTitle: 'โหมดการโจมตีของอีฟ (Eve Intercept Attack)',
    qberTitle: 'QBER (Quantum Bit Error Rate)',
    eveDescOn: 'อีฟดักจับโฟตอน วัดทิศทาง แล้วสร้างโพลาไรซ์ส่งใหม่ ทำให้เกิด QBER เฉลี่ย ~25%',
    eveDescOff: 'ช่องสัญญาณปลอดภัยสูง ไม่มีผู้ดักฟังรบกวนโฟตอน QBER เป็น 0%',
    eveActiveStatus: 'ถูกดักซุ่ม!',
    eveInactiveStatus: 'ปลอดภัยสูงสุด',
    missionProgressText: 'เป้าหมายส่งโฟตอน:',
    rewardText: 'รางวัลภารกิจเมื่อสำเร็จ:',

    // Decoder Tab
    decoderTitle: 'ถอดรหัสข้อความด้วย OTP (Message Decoder & Encryption)',
    decoderDesc: 'จำลองการใช้กุญแจลับที่แลกเปลี่ยนผ่าน BB84 มาเข้ารหัสและถอดรหัสข้อความจริงด้วยเทคนิค One-Time Pad (XOR Encryption)',
    inputTextLabel: 'ใส่ข้อความภาษาอังกฤษเพื่อจำลองส่ง:',
    binaryInputLabel: 'บิตคีย์ลับที่ใช้เข้ารหัส (XOR):',
    encryptedHex: 'ข้อความเข้ารหัส (Hexadecimal):',
    decryptedText: 'ข้อความที่ถอดรหัสออกมาได้:',
    btnEncrypt: 'เข้ารหัสข้อความ',
    btnDecrypt: 'ถอดรหัสข้อความ',
    binaryStreamViewer: 'การจำลองรหัสไบนารีระดับบิต (Binary Stream)',
    asciiChartTitle: 'ตารางรหัส ASCII (ตัวอย่าง)',
    copyResult: 'คัดลอกรหัส',
    copiedAlert: 'คัดลอกสำเร็จ!',
    useKeyFromSim: 'ใช้กุญแจจากการจำลอง',

    // Quiz Tab
    quizTitle: 'แบบทดสอบพิชิตความรู้ Quantum',
    quizDesc: 'พิสูจน์ความเข้าใจของคุณเกี่ยวกับโปรโตคอล BB84 ตั้งแต่ระดับพื้นฐานไปจนถึงการวิเคราะห์ความปลอดภัยเชิงควอนตัมล้ำลึก',
    quizSelectLevel: 'กรุณาเลือกความยาก:',
    btnBeginner: 'ระดับเริ่มต้น (Beginner)',
    btnIntermediate: 'ระดับกลาง (Intermediate)',
    btnAdvanced: 'ระดับสูง (Advanced)',
    qNumber: 'คำถามข้อที่',
    correct: 'ถูกต้อง!',
    incorrect: 'ผิดพลาด!',
    btnNext: 'ถัดไป',
    btnRestart: 'ทำแบบทดสอบอีกครั้ง',
    congratulation: 'ยินดีด้วย!',
    quizFinishedText: 'คุณทำคะแนนผ่านเกณฑ์ที่ท้าทายได้อย่างเป็นเลิศ!',
    yourScore: 'คะแนนการทำบทเรียน:',
    rewardXp: 'รางวัลที่ได้รับ:',

    // Achievement Tab
    achieveTitle: 'ความสำเร็จและระดับโปรไฟล์',
    achieveStats: 'สถิติการเรียนรู้ของคุณ',
    statPhotons: 'จำนวนโฟตอนที่ส่งสะสม',
    statKeys: 'กุญแจลับที่สร้างเสร็จ',
    statQuiz: 'ความแม่นยำในการทำแบบทดสอบ',
    statMissions: 'ภารกิจย่อยที่บรรลุเป้าหมาย',
    unlockedBadges: 'เหรียญรางวัลเกียรติยศ (Badges)',
    certTitle: 'ประกาศนียบัตรยอดฝีมือควอนตัม (Quantum Certificate)',
    certDesc: 'สำเร็จภารกิจและปลดล็อคเหรียญรางวัลครบทั้งหมดเพื่อแลกใบเซอร์รับรองสิทธิ์ความเชี่ยวชาญการถอดรหัสเชิงควอนตัม',
    certStatusLocked: 'เงื่อนไขยังไม่ครบ: ต้องได้รับเหรียญรางวัลให้ครบทั้ง 5 และระดับเลเวล 4 ขึ้นไปเพื่อแลกประกาศนียบัตร',
    btnDownloadCert: 'แสดงใบประกาศนียบัตร',

    // Polarization directions
    polarH: 'แนวนอน (Horizontal ↔)',
    polarV: 'แนวตั้ง (Vertical ↕)',
    polarD45: 'แนวเฉียง 45 องศา (Diagonal ↗)',
    polarD135: 'แนวเฉียง 135 องศา (Diagonal ↖)',
  },
  en: {
    title: 'QUANTUM QUEST',
    subtitle: 'BB84 Quantum Key Distribution Simulator',
    navHome: 'Home',
    navSim: 'BB84 Simulator',
    navDecoder: 'Message Decoder',
    navQuiz: 'Quiz Challenge',
    navAchievements: 'Achievements',
    level: 'Level',
    soundOn: 'Sound On',
    soundOff: 'Sound Off',
    xp: 'XP',
    guideTitle: 'Quantum AI Guide',
    guideSubtitle: 'Here to help you with the simulation and BB84 QKDs',
    guidePlaceholder: 'Ask something about BB84...',
    send: 'Send',

    // Home Tab
    welcomeTitle: 'Welcome to Quantum Quest',
    welcomeDesc: 'Learn how to generate and exchange secure encryption keys via BB84 Quantum Communication protocol that guarantees absolute physical security.',
    btnStartMission: 'Start Mission',
    btnShowDemo: 'View Preview',
    whatIsQuantum: 'What is Quantum?',
    quantumCommTitle: 'Quantum Communication',
    quantumCommDesc: 'Transmitting information using quantum particles like photons. Any intercept attempt will degrade particle states, revealing eavesdroppers immediately.',
    quantumCryptTitle: 'Quantum Cryptography',
    quantumCryptDesc: 'The process of quantum cryptography to build cryptography keys that can never be cracked even by quantum supercomputers.',
    bb84Title: 'What is BB84 Protocol?',
    bb84Desc: 'A quantum key exchange protocol invented by Charles Bennett and Gilles Brassard in 1984 utilizing various quantum mechanics principles.',
    stepsTitle: 'How BB84 Protocol Operates',
    step1Name: '1. Generate States',
    step1Desc: 'Alice randomly generates data bits and chooses measurement bases to obtain random quantum states.',
    step2Name: '2. Quantum Encoding',
    step2Desc: 'Alice encodes data bits into polarization directions of single photons based on chosen bases.',
    step3Name: '3. Photon Transmission',
    step3Desc: 'Single photons are transmitted over a quantum channel (optical fibers or free-air).',
    step4Name: '4. Quantum Measurement',
    step4Desc: 'Bob receives single photons and randomly selects measurement bases to decode values.',
    step5Name: '5. Base Sifting',
    step5Desc: 'They publish their chosen bases publicly, keeping only the bits where their bases matched.',
    step6Name: '6. Shared Secret Key',
    step6Desc: 'The corresponding bits turn into a Shared Secret Symmetric Key, used to safely encrypt and decrypt.',

    // Simulator Tab
    activeMissionTitle: 'Today\'s Mission',
    activeMissionDesc: 'Successfully transmit the designated number of photons to obtain double reward multipliers.',
    aliceSender: 'Alice (Sender)',
    chooseBit: 'Select Bit',
    chooseBasis: 'Select Basis',
    polarizationPreview: 'Polarization Preview',
    bitVal: 'Bit =',
    basisVal: 'Basis =',
    polarName: 'Polarization =',
    btnCreatePhoton: 'Create & Send Photon',
    quantumChannel: 'Quantum Channel',
    transmittingPhoton: 'Photon travelling...',
    progress: 'Progress',
    bobReceiver: 'Bob (Receiver)',
    chooseBobBasis: 'Select basis for Bob to measure and receive',
    measurementResult: 'Measurement Result',
    basisMatched: 'Basis Matched!',
    basisMismatched: 'Basis Mismatched!',
    bitMeasure: 'Measured Bit:',
    keepAction: 'This bit will be Kept (Keep)',
    discardAction: 'This bit will be Discarded',
    btnSaveResult: 'Record Result',
    siftingTableTitle: 'Sifting Table',
    colNo: 'No.',
    colAliceBit: 'Alice\'s Bit',
    colAliceBasis: 'Alice\'s Basis',
    colBobBasis: 'Bob\'s Basis',
    colResult: 'Result',
    colAction: 'Keep/Discard',
    colBitObtained: 'Bit Obtained',
    secretKeyTitle: 'Shared Secret Key',
    keyLength: 'Secret Key Length:',
    bits: 'bits',
    viewDetails: 'See Details',
    eveAttackTitle: 'Eve Intercept Attack Mode',
    qberTitle: 'QBER (Quantum Bit Error Rate)',
    eveDescOn: 'Eve intercepts Alice\'s photons, measures, and resends. This introduces an average QBER of ~25%.',
    eveDescOff: 'Secure channel without eavesdroppers. QBER is 0%.',
    eveActiveStatus: 'COMPROMISED!',
    eveInactiveStatus: 'SECURE',
    missionProgressText: 'Target Transmissions:',
    rewardText: 'Completed Rewards:',

    // Decoder Tab
    decoderTitle: 'OTP Message Encoder & Decrypter',
    decoderDesc: 'Simulate using the secret key exchanged via BB84 to encrypt and decrypt actual text messages using One-Time Pad (XOR).',
    inputTextLabel: 'Enter letters in English to encrypt:',
    binaryInputLabel: 'Encryption Secret Key bits:',
    encryptedHex: 'Ciphertext (Hexadecimal):',
    decryptedText: 'Decrypted message output:',
    btnEncrypt: 'Encrypt Message',
    btnDecrypt: 'Decrypt Message',
    binaryStreamViewer: 'Binary Bit Stream Visualization',
    asciiChartTitle: 'Reference ASCII Table',
    copyResult: 'Copy Results',
    copiedAlert: 'Copied!',
    useKeyFromSim: 'Fetch Key from Simulator',

    // Quiz Tab
    quizTitle: 'Quantum Literacy Quiz Challenge',
    quizDesc: 'Prove your comprehensive understanding of the BB84 protocol ranging from basic photon mechanics to cryptographic security.',
    quizSelectLevel: 'Select Lesson Level:',
    btnBeginner: 'Beginner Level',
    btnIntermediate: 'Intermediate Level',
    btnAdvanced: 'Advanced Level',
    qNumber: 'Question No.',
    correct: 'Correct!',
    incorrect: 'Incorrect!',
    btnNext: 'Next Question',
    btnRestart: 'Restart Quiz',
    congratulation: 'Congratulations!',
    quizFinishedText: 'You have outstandingly achieved a passing grade in this level!',
    yourScore: 'Lesson Score:',
    rewardXp: 'Rewards Earned:',

    // Achievement Tab
    achieveTitle: 'Achievements & Profile Rankings',
    achieveStats: 'Your Comprehensive Learning Activity',
    statPhotons: 'Total Photons Sent',
    statKeys: 'Secret Keys Created',
    statQuiz: 'Quiz Answer Accuracy',
    statMissions: 'Missions Competencies',
    unlockedBadges: 'Unlocked Honor Badges',
    certTitle: 'Quantum Cryptography Certifications',
    certDesc: 'Complete all interactive exercises and claim the cryptographic qualification certification plaque.',
    certStatusLocked: 'Ineligible: Achieve all 5 learning Badges and progress to at least Level 4 to unlock the certificate.',
    btnDownloadCert: 'Display Plaque Certificate',

    // Polarization directions
    polarH: 'Horizontal ↔',
    polarV: 'Vertical ↕',
    polarD45: 'Diagonal 45° ↗',
    polarD135: 'Diagonal 135° ↖',
  },
};

// Preset Quiz Questions
export const quizQuestions: QuizQuestion[] = [
  // Beginner Questions
  {
    id: 1,
    level: 'beginner',
    question: {
      th: 'อนุภาคของแสงเดี่ยวที่นำมาใช้เป็นพาหะนำข้อมูลพื้นฐานเชิงควันตัมในทางฟิสิกส์สำหรับ BB84 คืออะไร?',
      en: 'What is the single light particle used as the fundamental carrier of quantum information in BB84?'
    },
    choices: {
      th: ['อิเล็กตรอน (Electron)', 'โปรตอน (Proton)', 'โฟตอน (Photon)', 'เลเซอร์บีม (Laserbeam)'],
      en: ['Electron', 'Proton', 'Photon', 'Laserbeam']
    },
    correctAnswer: 2,
    explanation: {
      th: 'โฟตอน (Photon) คืออนุภาคพื้นตัวแทนสำหรับแสงเดี่ยวในการส่งผ่านสัญญาณควอนตัม ซึ่งสามารถจัดทิศทางโพลาไรซ์เพื่อเป็นบิต 0 และ 1 ได้อย่างชัดเจน',
      en: 'A Photon is a single packet of light energy used to represent quantum states through polarizations representing bits 0 and 1.'
    }
  },
  {
    id: 2,
    level: 'beginner',
    question: {
      th: 'โปรโตคอลความปลอดภัย BB84 ใช้ระบบฐานวัด (Bases) ทั้งหมดกี่ประเภทในการทำงานมาตรฐาน?',
      en: 'How many types of measurement bases are utilized in the standard BB84 protocol?'
    },
    choices: {
      th: ['1 ประเภท', '2 ประเภท (แนวบวก + และแนวทแยง x)', '3 ประเภท', 'ไม่จำกัด'],
      en: ['1 type', '2 types (Rectilinear + and Diagonal x)', '3 types', 'Infinite']
    },
    correctAnswer: 1,
    explanation: {
      th: 'BB84 ใช้ระบบ 2 เบส ได้แก่ แนวนอน-แนวตั้ง (Rectilinear +) และ แนวกรวยเฉียง 45/135 องศา (Diagonal x) เพื่อการเข้ารหัสคีย์ลับ',
      en: 'BB84 makes use of exactly 2 bases: Rectilinear (+) and Diagonal (x), creating conjugation states.'
    }
  },
  {
    id: 3,
    level: 'beginner',
    question: {
      th: 'จะเกิดอะไรขึ้นถ้า Bob ทำการสุ่มเลือกเบสวัดผลลัพธ์ตรงกับเบสที่อลิซใช้เข้ารหัสส่งมา?',
      en: 'What happens when Bob measures a photon using the exact same basis Alice used for encoding?'
    },
    choices: {
      th: [
        'บ๊อบจะวัดได้ค่าสุ่ม 0 หรือ 1',
        'โฟตอนจะระเบิดออกทันที',
        'บ๊อบจะได้ค่าบิตที่ตรงกันกับบิตตั้งต้นของอลิซเสมอ (แม่นยำ 100%)',
        'อุปกรณ์จะรบกวนคลื่นสัญญาณเบี่ยงเบนออกไป'
      ],
      en: [
        'Bob measures a random bit 0 or 1 with 50% probability',
        'The photon collapses and explodes',
        'Bob always obtains the identical bit that Alice sent (100% precision)',
        'The system encounters high quantum interference'
      ]
    },
    correctAnswer: 2,
    explanation: {
      th: 'เมื่อวัดด้วยเบสตรงกัน รัฐเชิงกลศาสตร์ควอนตัมจะไม่ถูกบิดเบือน ส่งผลให้บ๊อบได้ข้อมูลตรงกับอลิซเสมอแบบแน่นอน',
      en: 'When measuring in parallel (matched) bases, Bob retrieves Alice\'s original bit value perfectly without error.'
    }
  },

  // Intermediate Questions
  {
    id: 4,
    level: 'intermediate',
    question: {
      th: 'ภายใต้เบสแบบ Rectilinear (+) ค่าโพลาไรเซชันของบิต 1 ในการออกแบบ BB84 ทั่วไปคือแนวใด?',
      en: 'In rectilinear basis (+), which polarization direction classically represents biological Bit 1?'
    },
    choices: {
      th: ['แนวตั้ง (Vertical ↕)', 'แนวนอน (Horizontal ↔)', 'มุมทแยงเฉียง 45°', 'มุมทแยงเฉียง 135°'],
      en: ['Vertical ↕', 'Horizontal ↔', 'Diagonal 45° ↗', 'Diagonal 135° ↖']
    },
    correctAnswer: 1,
    explanation: {
      th: 'ในการจำลองทั่วไป แนวนอน (Horizontal ↔) เป็นตัวแทนเข้ารหัสบิต 1 ของเบสบวก (+) ส่วนแนวตั้งเป็นตัวแทนบิต 0',
      en: 'By convention, Horizontal polarization (↔) is designated as Bit 1 in the rectilinear (+) basis.'
    }
  },
  {
    id: 5,
    level: 'intermediate',
    question: {
      th: 'กระบวนการ "คัดกรองเบส" (Sifting Phase) ของอลิซและบ๊อบ ดำเนินการผ่านช่องทางประเภทใด?',
      en: 'Through which channel do Alice and Bob perform the Sifting Phase?'
    },
    choices: {
      th: [
        'ช่องทางการสื่อสารควอนตัมโดยตรง',
        'ส่งจดหมายกระดาษรอยสักสายลับ',
        'ช่องทางการสื่อสารสาธารณะทั่วไป (Public Classical Channel เช่น อินเทอร์เน็ต)',
        'ไม่ต้องประสานงานคุยกันเลย'
      ],
      en: [
        'The primary direct quantum transmission channel',
        'Offline encrypted post letters',
        'A public classical channel (e.g., standard internet)',
        'No coordination is needed at all'
      ]
    },
    correctAnswer: 2,
    explanation: {
      th: 'ขั้นตอน Sifting คือการประกาศเบสที่แต่ละฝ่ายเลือก (เช่น +, x, +) ผ่านช่องประสานงานสาธารณะ ข้อมูลนี้ดักฟังได้แต่ไม่ทำให้กุญแจรั่ว เพราะไม่ได้เผยแพร่ค่าบิตจริง',
      en: 'The sifting phase is carried over a public classical channel. Revealing bases is secure since they never share actual bits.'
    }
  },
  {
    id: 6,
    level: 'intermediate',
    question: {
      th: 'หากอลิซเข้ารหัสบิตเป็น 1 ในเบส Rectilinear (+) แต่บ๊อบกลับเลือกวัดด้วยเบส Diagonal (x) บ๊อบจะได้ค่าบิตอย่างไร?',
      en: 'If Alice encodes Bit 1 in rectilinear (+) basis, and Bob measures in Diagonal (x) basis, what is Bob\'s outcome?'
    },
    choices: {
      th: [
        'บ๊อบไม่ได้บิตข้อมูลเลย เครื่องแสดงผลเป็นค่าว่าง',
        'จับร่องรอยได้สุ่มเป็น บิต 0 หรือ 1 อย่างละ 50% เทียบความรวดเร็ว',
        'ได้บิต 1 ตลอดเวลา',
        'ได้บิต 0 ตลอดเวลา'
      ],
      en: [
        'Bob measures void space / nothing',
        'Random outcomes of 0 or 1 with exactly 50% probability',
        'Constant Bit 1',
        'Constant Bit 0'
      ]
    },
    correctAnswer: 1,
    explanation: {
      th: 'เมื่อวัดผลด้วยเบสเฉียงที่ตั้งฉากเชิงมุมทำมุมเฉียงกับเบสป้อนเข้า คลื่นแรงกระทำควอนตัมจะเกิดการซ้อนสถานะแบบสุ่ม ได้ 0 หรือ 1 เท่าๆ กัน',
      en: 'Measuring with an incompatible conjugate basis causes the state to behave as a random superposition of 0 and 1, splitting probabilistic outcomes 50-50.'
    }
  },

  // Advanced Questions
  {
    id: 7,
    level: 'advanced',
    question: {
      th: 'เทคนิคการโจมตีมาตรฐานของอีฟที่เรียกว่า "Intercept-and-Resend" ส่งผลกระทบเชิงระบบอย่างไร?',
      en: 'What occurs during Eve\'s standard "Intercept-and-Resend" attack strategy?'
    },
    choices: {
      th: [
        'อีฟคัดลอกก๊อปปี้โฟตอนได้อย่างเสรีโดยที่ฝ่ายส่งไม่รู้ตัว',
        'อีฟดักสุ่มเบสเพื่อวัดโฟตอนอลิซ แล้วส่งโฟตอนใหม่ตามผลลัพธ์ของเธอ ส่งผลให้บ๊อบวัดพบค่าคลาดเคลื่อนสูงขึ้น',
        'อีฟทำให้โฟตอนลดความเร็วลงจนหยุดนิ่งกลางช่องสัญญาณ',
        'อีฟบล็อกสัญญาณควอนตัมทั้งหมดทำให้บ๊อบไม่ได้รับข้อมูลสักจุดเดียว'
      ],
      en: [
        'Eve clones the photon exactly and gains silent passive keys',
        'Eve measures Alice\'s photon with a random basis and resends a new photon in her measured state, introducing QBER errors for Bob',
        'Eve halts the photons in mid-air',
        'Eve shuts down the quantum channel completely'
      ]
    },
    correctAnswer: 1,
    explanation: {
      th: 'อีฟไม่อาจคัดลอกโฟตอนดั้งเดิมได้ จึงต้องแอบวัดค่าก่อนในฐานสุ่มซึ่งทำให้เกิดการเปลี่ยนแปลงสถานะโฟตอนนั้นๆ เมื่อเธอสร้างตัวแทนส่งต่อไปยังบ๊อบจึงแฝงอัตราผิดพลาดไปด้วยเสมอ',
      en: 'Since cloning states is forbidden, Eve must measure incoming states in random bases, altering the original state and generating QBER errors downstream.'
    }
  },
  {
    id: 8,
    level: 'advanced',
    question: {
      th: 'ตามหลักทฤษฎี หากผู้สอดแนม (Eve) แอบเข้าร่วมทำการโจมตีรหัสแทรกแซงทุกๆ โฟตอนที่ส่ง อัตราความผิดพลาดของบิตคัตกรอง (QBER) ที่คาดว่าจะวัดได้ในช่องสัญญาณจะเพิ่มสูงเป็นกี่เปอร์เซ็นต์?',
      en: 'Theoretically, if Eve intercepts and resends 100% of the transmitted photons, what is the expected QBER for Bob\'s sifted key?'
    },
    choices: {
      th: ['0%', '10%', '15.6%', '25%'],
      en: ['0%', '10%', '15.6%', '25%']
    },
    correctAnswer: 3,
    explanation: {
      th: 'เมื่ออีฟทำการวัดและส่งบิตซ่อมใหม่ ในกรณีที่เบสของอลิซและบ๊อบตรงกัน บ๊อบก็ยังมีสิทธิ์เดาสุ่มทิศทางของโฟตอนใหม่จากอีฟผิดได้ 50% ของเวลาทั้งหมด จึงเป็นอัตราความล้มเหลวเฉลี่ยรวมเป็น 25%',
      en: 'When Bob\'s basis matches Alice\'s, Eve\'s incorrect basis selection alters the photon. Therefore, Bob obtains the wrong bit in 25% of the sifted outcomes.'
    }
  },
  {
    id: 9,
    level: 'advanced',
    question: {
      th: 'ทฤษฎีบททางควอนตัมใดที่เป็นเสาหลักค้ำจุน ไม่ให้ผู้บุกรุกสามารถจำลองคัดลอกโฟตอนดั้งเดิมส่งต่อไปยังบ๊อบได้อย่างสัมบูรณ์?',
      en: 'Which quantum physics theorem prevents eavesdroppers from making duplicates of Alice\'s original photon?'
    },
    choices: {
      th: [
        'ทฤษฎีบทการควบคู่แห่งความไม่แน่นอนของไฮเซนเบิร์ก',
        'ทฤษฎีการห้ามโคลนนิ่งสถานะควอนตัม (No-Cloning Theorem)',
        'ทฤษฎีความสัมพันธ์ความเร็วแสงเสถียร',
        'กฎการเคลื่อนที่ข้อที่สามของนิวตัน'
      ],
      en: [
        'Heisenberg Uncertainty Principle relations',
        'The No-Cloning Theorem',
        'Special theory of relativity bounds',
        'Newton\'s Third Law of Motion'
      ]
    },
    correctAnswer: 1,
    explanation: {
      th: 'ทฤษฎีการห้ามโคลนนิ่ง (No-Cloning Theorem) พิสูจน์ทางฟิสิกส์ว่าการทำซ้ำสถานะควอนตัมสุ่มที่ไม่รู้จัก โดยที่สถานะแรกเริ่มยังคงเดิม เป็นสิ่งที่เป็นไปไม่ได้อย่างเด็ดขาด',
      en: 'The No-Cloning Theorem mathematically guarantees that copy-replicating an unknown quantum state, while preserving the original, is highly impossible.'
    }
  }
];

// Achievements badges pre-sets
export const badgePresets: Badge[] = [
  {
    id: 'first_photon',
    name: { th: 'เหรียญรางวัลโฟตอนแรกเริ่ม', en: 'First Photon' },
    description: { th: 'สร้างและส่งโพลาไรเซชันของแสงดวงแรกสำเร็จ (+50 XP)', en: 'Create and send your very first photon. (+50 XP)' },
    icon: '🏅',
    requirement: 'Send 1 photon'
  },
  {
    id: 'secret_key_creator',
    name: { th: 'ผู้สร้างรหัสกุญแจลับ', en: 'Secret Key Creator' },
    description: { th: 'สร้างรหัสกุญแจส่วนตัวร่วมสำเร็จเป็นครั้งแรก (+100 XP)', en: 'Generate your first secret key. (+100 XP)' },
    icon: '🔑',
    requirement: 'Generate 1 key'
  },
  {
    id: 'eve_detector',
    name: { th: 'ผู้ด็จจับอีฟสำเร็จ', en: 'Eve Detector' },
    description: { th: 'แอบประเมินช่องสัญญาณและตรวจจับความปั่นป่วนจากการประมวลของอีฟสำเร็จ (+150 XP)', en: 'Successfully detect an eavesdropper. (+150 XP)' },
    icon: '🛡️',
    requirement: 'Successfully detect Eve'
  },
  {
    id: 'quantum_explorer',
    name: { th: 'นักสำรวจสภาวะควอนตัม', en: 'Quantum Explorer' },
    description: { th: 'ส่งยิงร่องรอยโฟตอนสะสมผ่านช่องสัญญาณครบ 50 ดวง (+150 XP)', en: 'Send 50 photons. (+150 XP)' },
    icon: '🚀',
    requirement: 'Send 50 photons'
  },
  {
    id: 'qkd_specialist',
    name: { th: 'ผู้เชี่ยวชาญ QKD', en: 'QKD Specialist' },
    description: { th: 'วิเคราะห์การแลกเปลี่ยนคีย์สำเร็จโดยใช้โปรโตคอล BB84 (+150 XP)', en: 'Analyze key exchanges using the BB84 protocol. (+150 XP)' },
    icon: '📡',
    requirement: 'Perform full sifting'
  },
  {
    id: 'bb84_master',
    name: { th: 'ปรมาจารย์ระบบ BB84', en: 'BB84 Master' },
    description: { th: 'สะสมผลรวม XP และจบหลักสูตรอย่างคล่องแคล่ว', en: 'Complete all missions and understand the protocols thoroughly.' },
    icon: '👑',
    requirement: 'Complete all syllabus items'
  }
];

export interface LevelInfo {
  level: number;
  name: { th: string; en: string };
  minXp: number;
}

export interface Mission {
  id: string;
  name: { th: string; en: string };
  description: { th: string; en: string };
  rewardXp: number;
  rewardText: string;
}

export const MISSIONS: Mission[] = [
  {
    id: 'm1',
    name: { th: 'ส่ง 5 โฟตอน', en: 'Send 5 Photons' },
    description: { th: 'ยิงส่งอนุภาคแสงสำเร็จสะสมครบ 5 ครั้ง', en: 'Transmit a total of 5 photons.' },
    rewardXp: 100,
    rewardText: '+100 XP'
  },
  {
    id: 'm2',
    name: { th: 'สร้างคีย์กุญแจลับร่วม', en: 'Generate a Secret Key' },
    description: { th: 'สร้างและถอดรหัสคีย์ลับร่วมได้สำเร็จ', en: 'Generate a shared secret key of length >= 1' },
    rewardXp: 150,
    rewardText: '+150 XP'
  },
  {
    id: 'm3',
    name: { th: 'ดักจับและตรวจจับอีฟ', en: 'Detect Eve Using QBER' },
    description: { th: 'ดักสืบและประเมินอัตรา QBER ค้นหาการบั่นทอนของอีฟ', en: 'Run simulator with Eve active and measure QBER errors' },
    rewardXp: 250,
    rewardText: '+250 XP'
  },
  {
    id: 'm4',
    name: { th: 'ทำแบบทดสอบควอนตัม', en: 'Complete a Quiz' },
    description: { th: 'ทำแบบทดสอบตอบคำถามเสร็จสมบูรณ์หนึ่งระดับ', en: 'Successfully complete at least one Quiz level.' },
    rewardXp: 100,
    rewardText: '+100 XP'
  },
  {
    id: 'm5',
    name: { th: 'ก้าวถึงระดับ BB84 Master', en: 'Reach Level 10' },
    description: { th: 'เรียนรู้และอัพสถิติสะสมสะสมจนถึงเลเวล 10', en: 'Increase total level progression to Level 10' },
    rewardXp: 0, // gives badge directly
    rewardText: 'BB84 Master Badge'
  }
];

export const LEVELS: LevelInfo[] = [
  { level: 1, name: { th: 'Quantum Rookie (ผู้ฝึกหัดควอนตัม)', en: 'Quantum Rookie' }, minXp: 0 },
  { level: 2, name: { th: 'Photon Explorer (นักสำรวจโฟตอน)', en: 'Photon Explorer' }, minXp: 100 },
  { level: 3, name: { th: 'Basis Learner (ผู้เรียนรู้เบสวัด)', en: 'Basis Learner' }, minXp: 250 },
  { level: 4, name: { th: 'Quantum Explorer (นักผจญภัยควอนตัม)', en: 'Quantum Explorer' }, minXp: 500 },
  { level: 5, name: { th: 'Key Generator (ผู้สร้างคีย์ลับ)', en: 'Key Generator' }, minXp: 900 },
  { level: 6, name: { th: 'Secure Communicator (ผู้สื่อลับปลอดภัย)', en: 'Secure Communicator' }, minXp: 1400 },
  { level: 7, name: { th: 'Quantum Analyst (นักวิเคราะห์ควอนตัม)', en: 'Quantum Analyst' }, minXp: 2000 },
  { level: 8, name: { th: 'Eve Hunter (ผู้พิชิตสายดักฟัง)', en: 'Eve Hunter' }, minXp: 2700 },
  { level: 9, name: { th: 'Quantum Specialist (ผู้เชี่ยวชาญควอนตัม)', en: 'Quantum Specialist' }, minXp: 3500 },
  { level: 10, name: { th: 'BB84 Master (ปรมาจารย์ BB84)', en: 'BB84 Master' }, minXp: 5000 },
];

export function getLevelDetails(totalXp: number) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (totalXp >= LEVELS[i].minXp) {
      const currentLevel = LEVELS[i];
      const nextLevel = LEVELS[i + 1] || null;
      const xpInLevel = totalXp - currentLevel.minXp;
      const xpNeededForNext = nextLevel ? (nextLevel.minXp - currentLevel.minXp) : 1000;
      return {
        level: currentLevel.level,
        levelName: currentLevel.name,
        xpInLevel,
        xpNeededForNext,
        percentage: Math.min((xpInLevel / xpNeededForNext) * 100, 100),
      };
    }
  }
  return {
    level: 1,
    levelName: LEVELS[0].name,
    xpInLevel: totalXp,
    xpNeededForNext: 100,
    percentage: 0,
  };
}

export interface GlobalStats {
  totalVisitors: number;
  totalPhotons: number;
  totalKeys: number;
  totalQuizzes: number;
  totalMissions: number;
}

export interface AssessmentData {
  preTestScore: number | null;
  postTestScore: number | null;
}
