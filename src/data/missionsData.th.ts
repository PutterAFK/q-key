import { Mission } from '../types';

export const THAI_MISSIONS: Mission[] = [
  // ระดับที่ 1: ผู้เริ่มต้นควอนตัม (Level 1: Quantum Beginner)
  {
    id: 'm1-binary-explorer',
    tier: 1,
    tierName: 'ระดับที่ 1: ผู้เริ่มต้นควอนตัม',
    title: 'ผู้สำรวจเลขฐานสอง (Binary Explorer)',
    description: 'เรียนรู้ระบบเลขฐาน 2 ที่เป็นรากฐานของสารสนเทศดิจิทัล และเตรียมเวกเตอร์ฐานสองสำหรับการเข้ารหัสลับ',
    objectives: [
      'แปลงเลขจำนวนเต็มฐานสิบให้เป็นเวกเตอร์เลขฐานสอง 8 บิต',
      'วิเคราะห์คุณสมบัติความเท่าเทียม (Parity) และเอนโทรปีของเลขฐานสอง',
      'ทำความเข้าใจสถานะทางตรรกะแบบไม่ต่อเนื่องในระบบโทรคมนาคม'
    ],
    difficulty: 'ระดับเริ่มต้น',
    xpReward: 50,
    isUnlocked: true,
    isCompleted: false,
  },
  {
    id: 'm1-secret-message',
    tier: 1,
    tierName: 'ระดับที่ 1: ผู้เริ่มต้นควอนตัม',
    title: 'ข้อความลับ (Secret Message)',
    description: 'ทดลองใช้รหัสลับ One-Time Pad (OTP) และพิสูจน์ว่าทำไมความปลอดภัยสมบูรณ์แบบของ Shannon จึงต้องการกุญแจสุ่มที่ไม่ใช้ซ้ำ',
    objectives: [
      'แปลงข้อความอักขระ ASCII ให้เป็นอาร์เรย์ฐานสอง',
      'ดำเนินการเข้ารหัสแบบบิตต่อบิตด้วย XOR ร่วมกับกุญแจจริง',
      'สังเกตผลกระทบอันเลวร้ายของการนำกุญแจเดิมมาใช้ซ้ำกับข้อความสองชุด'
    ],
    difficulty: 'ระดับเริ่มต้น',
    xpReward: 75,
    isUnlocked: true,
    isCompleted: false,
  },
  {
    id: 'm1-light-traveler',
    tier: 1,
    tierName: 'ระดับที่ 1: ผู้เริ่มต้นควอนตัม',
    title: 'ผู้ท่องลำแสง (Light Traveler)',
    description: 'ติดตามพัลส์แสงผ่านสายใยแก้วนำแสงซิลิกาที่ความยาวคลื่นโทรคมนาคม 1550 nm',
    objectives: [
      'คำนวณการสูญเสียจากการลดทอนข้ามระยะทาง 10 km, 25 km และ 50 km',
      'ระบุดัชนีหักเหของแกนกลางและชั้นหุ้มของสายใยแก้วโหมดเดี่ยว',
      'อธิบายว่าทำไมผู้ดักฟังแบบคลาสสิกจึงสามารถดักฟังสายแสงได้โดยไม่ถูกจับได้'
    ],
    difficulty: 'ระดับเริ่มต้น',
    xpReward: 80,
    isUnlocked: true,
    isCompleted: false,
  },
  {
    id: 'm1-bit-vs-qubit',
    tier: 1,
    tierName: 'ระดับที่ 1: ผู้เริ่มต้นควอนตัม',
    title: 'บิตปะทะคิวบิต (Bit vs Qubit)',
    description: 'เปรียบเทียบบิตคลาสสิกที่มีค่าแน่นอน กับสถานะควอนตัมสองระดับบนทรงกลมบลอค (Bloch Sphere)',
    objectives: [
      'ระบุสถานะฐานเชิงการคำนวณ |0⟩ และ |1⟩',
      'ทำความเข้าใจแอมพลิจูดความน่าจะเป็น α และ β ที่ซึ่ง |α|² + |β|² = 1',
      'แยกแยะเวกเตอร์สถานะแบบต่อเนื่องออกจากผลลัพธ์การวัดแบบไม่ต่อเนื่อง'
    ],
    difficulty: 'ระดับเริ่มต้น',
    xpReward: 100,
    isUnlocked: true,
    isCompleted: false,
  },

  // ระดับที่ 2: นักสำรวจควอนตัม (Level 2: Quantum Explorer)
  {
    id: 'm2-photon-polarization',
    tier: 2,
    tierName: 'ระดับที่ 2: นักสำรวจควอนตัม',
    title: 'โพลาไรเซชันของโฟตอน (Photon Polarization)',
    description: 'เชี่ยวชาญสถานะโพลาไรเซชันเชิงเส้น 4 แบบที่ใช้ในโพรโทคอล BB84: แนวนอน, แนวตั้ง, แนวทะแยง และแนวทะแยงมุมกลับ',
    objectives: [
      'จับคู่มุมโพลาไรเซชันทางกายภาพ (0°, 90°, 45°, 135°) กับค่าบิตฐานสอง',
      'ทำความเข้าใจกฎของมาลัส (Malus’s Law) ในการส่งผ่านโฟตอนผ่านตัวกรองโพลาไรซ์',
      'สร้างสมการเวกเตอร์ทางคณิตศาสตร์ของสถานะแนวทะแยง'
    ],
    difficulty: 'ระดับกลาง',
    xpReward: 120,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm1-bit-vs-qubit',
  },
  {
    id: 'm2-choose-your-basis',
    tier: 2,
    tierName: 'ระดับที่ 2: นักสำรวจควอนตัม',
    title: 'เลือกฐานของคุณ (Choose Your Basis)',
    description: 'ทำความเข้าใจคู่ฐานที่ไม่เอนเอียง (MUBs) ด้วยการสลับระหว่างฐานแนวตั้งฉาก (+) และฐานทะแยง (×)',
    objectives: [
      'พิสูจน์ว่า |⟨u|v⟩|² = 0.5 สำหรับสถานะข้ามฐานระหว่างฐานตั้งฉากและฐานทะแยง',
      'คาดการณ์ผลการตรวจจับแบบแน่นอน 100% เทียบกับแบบสุ่ม 50/50',
      'ตรวจสอบว่าความไม่เข้ากันของฐานช่วยปกป้องช่องทางควอนตัมได้อย่างไร'
    ],
    difficulty: 'ระดับกลาง',
    xpReward: 130,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm2-photon-polarization',
  },
  {
    id: 'm2-quantum-measurement',
    tier: 2,
    tierName: 'ระดับที่ 2: นักสำรวจควอนตัม',
    title: 'การวัดค่าทางควอนตัม (Quantum Measurement)',
    description: 'สังเกตการวัดแบบโปรเจกชัน และดูว่าการวัดทำให้สถานะซูเปอร์โพซิชันยุบตัวอย่างไม่อาจย้อนกลับได้อย่างไร',
    objectives: [
      'จำลองการยุบตัวของสถานะบนโฟตอนเดี่ยวโดยใช้ Polarizing Beam Splitter (PBS)',
      'คำนวณความน่าจะเป็นในการตรวจพบ |0⟩ เมื่อวัดสถานะ |+⟩ ในฐาน (+)',
      'อธิบายว่าทำไมการรบกวนจากการวัดจึงเป็นกฎพื้นฐานทางฟิสิกส์ ไม่ใช่ข้อผิดพลาดของอุปกรณ์'
    ],
    difficulty: 'ระดับกลาง',
    xpReward: 150,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm2-choose-your-basis',
  },
  {
    id: 'm2-no-cloning-challenge',
    tier: 2,
    tierName: 'ระดับที่ 2: นักสำรวจควอนตัม',
    title: 'ความท้าทายทฤษฎีบทห้ามโคลน (No-Cloning Challenge)',
    description: 'ศึกษาข้อพิสูจน์ Wootters-Zurek และค้นพบว่าทำไม Eve จึงไม่สามารถคัดลอกโฟตอนที่กำลังเดินทางได้โดยไม่รบกวนสถานะ',
    objectives: [
      'พิสูจน์ทางคณิตศาสตร์ว่าตัวดำเนินการยูนิทารีไม่สามารถทำสำเนาสถานะที่ไม่ตั้งฉากกันได้',
      'จำลองความพยายามสร้างแอมพลิฟายเออร์ดักฟังคิวบิต',
      'สรุปการรับประกันความปลอดภัยของ BB84 ต่อการดักฟังแบบพาสซีฟ'
    ],
    difficulty: 'ระดับกลาง',
    xpReward: 160,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm2-quantum-measurement',
  },

  // ระดับที่ 3: ผู้เชี่ยวชาญ BB84 (Level 3: BB84 Master)
  {
    id: 'm3-alices-mission',
    tier: 3,
    tierName: 'ระดับที่ 3: ผู้เชี่ยวชาญ BB84',
    title: "ภารกิจของ Alice (Alice's Mission)",
    description: 'กำหนดค่าสถานีส่งสัญญาณเชิงแสงควอนตัมของ Alice สุ่มสร้างสายอักขระบิต และมอดูเลตสถานะโพลาไรเซชันของโฟตอน',
    objectives: [
      'เตรียมลำดับบิตสุ่มโดยใช้เครื่องกำเนิดจำนวนสุ่มควอนตัมแท้จริง (QRNG)',
      'กำหนดฐานแนวตั้งฉาก (+) หรือฐานทะแยง (×) ให้กับแต่ละบิต',
      'ปล่อยพัลส์เลเซอร์แบบอ่อนที่มีจำนวนโฟตอนเฉลี่ย μ ตามที่สอบเทียบไว้'
    ],
    difficulty: 'ระดับสูง',
    xpReward: 180,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm2-no-cloning-challenge',
  },
  {
    id: 'm3-bobs-mission',
    tier: 3,
    tierName: 'ระดับที่ 3: ผู้เชี่ยวชาญ BB84',
    title: "ภารกิจของ Bob (Bob's Mission)",
    description: 'ตั้งสถานีรับสัญญาณของ Bob สุ่มเลือกฐานการวัดอย่างอิสระ และบันทึกสัญญาณโฟตอนบนเครื่องตรวจวัด SPAD',
    objectives: [
      'เลือกฐานการวัดอิสระสำหรับแต่ละพัลส์แสงที่เดินทางเข้ามา',
      'ตรวจจับโฟตอนเดี่ยวโดยใช้ Single-Photon Avalanche Diodes (SPADs)',
      'บันทึกเวลาการตรวจจับและเวกเตอร์ผลลัพธ์ดิบของการวัด'
    ],
    difficulty: 'ระดับสูง',
    xpReward: 180,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-alices-mission',
  },
  {
    id: 'm3-sifting-challenge',
    tier: 3,
    tierName: 'ระดับที่ 3: ผู้เชี่ยวชาญ BB84',
    title: 'ความท้าทายการร่อนบิต (Sifting Challenge)',
    description: 'สื่อสารผ่านช่องทางคลาสสิกสาธารณะเพื่อร่อนบิตดิบ และตัดทิ้งประมาณ 50% ของบิตที่เลือกฐานไม่ตรงกัน',
    objectives: [
      'เปรียบเทียบฐานที่ Alice และ Bob เลือกใช้ผ่านช่องทางสาธารณะ',
      'ตัดทิ้งตำแหน่งบิตที่เลือกฐานไม่ตรงกัน',
      'สกัดกุญแจลับที่ร่อนแล้ว (Sifted Key) โดยไม่เปิดเผยค่าบิตจริงแม้แต่บิตเดียว'
    ],
    difficulty: 'ระดับสูง',
    xpReward: 200,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-bobs-mission',
  },
  {
    id: 'm3-find-eve',
    tier: 3,
    tierName: 'ระดับที่ 3: ผู้เชี่ยวชาญ BB84',
    title: 'ค้นหา Eve (Find Eve)',
    description: 'ตรวจจับผู้ดักฟังบนสายสัญญาณควอนตัมโดยการวิเคราะห์อัตราความผิดพลาดของบิตควอนตัม (QBER)',
    objectives: [
      'สุ่มสละบิตตัวอย่างจาก Sifted Key เพื่อนำมาคำนวณอัตราความผิดพลาด',
      'คำนวณค่า QBER เชิงทดลองและเทียบกับเกณฑ์ความปลอดภัย 11% ของ Shor-Preskill',
      'แยกแยะสัญญาณรบกวนทางกายภาพทั่วไปออกจากพฤติกรรมการดักฟังของ Eve'
    ],
    difficulty: 'ระดับสูง',
    xpReward: 220,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-sifting-challenge',
  },
  {
    id: 'm3-key-generator',
    tier: 3,
    tierName: 'ระดับที่ 3: ผู้เชี่ยวชาญ BB84',
    title: 'เครื่องสร้างกุญแจลับ (Key Generator)',
    description: 'ดำเนินการแก้ไขข้อผิดพลาด (Information Reconciliation) และขยายความเป็นส่วนตัวด้วยการแฮชสากล',
    objectives: [
      'ปรับประสานบิตที่ผิดพลาดโดยใช้การตรวจสอบแพริตี (Cascade / LDPC)',
      'ใช้เมทริกซ์แฮชสากล Toeplitz เพื่อบีบอัดกุญแจให้ปลอดภัยสูงสุด',
      'ลดทอนสารสนเทศที่ Eve รู้อยู่ให้ลดลงในระดับเอกซ์โพเนนเชียลจนไม่มีผลทางปฏิบัติ'
    ],
    difficulty: 'ระดับสูง',
    xpReward: 240,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-find-eve',
  },
  {
    id: 'm3-secure-communication',
    tier: 3,
    tierName: 'ระดับที่ 3: ผู้เชี่ยวชาญ BB84',
    title: 'การสื่อสารที่ปลอดภัย (Secure Communication)',
    description: 'นำกุญแจลับที่สกัดได้จากกระบวนการควอนตัมไปเข้ารหัสข้อความสำคัญด้วย One-Time Pad XOR',
    objectives: [
      'ป้อนกุญแจลับที่สกัดได้เข้าสู่กลไกการเข้ารหัสลับทางวิทยาการรหัสลับ',
      'เข้ารหัสข้อความต้นฉบับด้วย One-Time Pad',
      'สาธิตการส่งข้อความที่มีการพิสูจน์ตัวตนและปลอดภัยจากการดักฟัง 100%'
    ],
    difficulty: 'ระดับสูง',
    xpReward: 260,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-key-generator',
  },

  // ภารกิจสุดท้าย: สุดยอดความท้าทาย BB84 (Final Mission)
  {
    id: 'm4-ultimate-bb84-challenge',
    tier: 4,
    tierName: 'ภารกิจสุดท้าย',
    title: 'สุดยอดความท้าทาย BB84 (The Ultimate BB84 Challenge)',
    description: 'แบบทดสอบประมวลผลขั้นสูง: กำหนดค่า Alice, ปกป้องช่องทางควอนตัมจากผู้ดักฟัง, ปรับแก้สัญญาณรบกวน, ขยายความเป็นส่วนตัว และสร้างกุญแจลับ 128 บิตที่สมบูรณ์',
    objectives: [
      'รันกระบวนการส่งโฟตอน BB84 แบบครบวงจร 32 อนุภาค',
      'ระบุได้อย่างถูกต้องว่า Eve แอบดักฟังหรือไม่จากค่า QBER ในกุญแจที่ร่อนแล้ว',
      'กลั่นกุญแจลับที่ผ่านการตรวจสอบขนาด 128 บิตโดยมีค่าความผิดพลาดเป็นศูนย์',
      'ทำขั้นตอนหลังการวัดให้เสร็จสิ้นภายใต้ขอบเขตพารามิเตอร์ที่เหมาะสมที่สุด'
    ],
    difficulty: 'ระดับเชี่ยวชาญ',
    xpReward: 500,
    isUnlocked: false,
    isCompleted: false,
    requiredMissionId: 'm3-secure-communication',
  },
];
