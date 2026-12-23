export type AssessmentTopicId =
  | 'classical-binary'
  | 'cryptography-otp'
  | 'quantum-fundamentals'
  | 'photon-polarization'
  | 'bb84-protocol'
  | 'sifting-qber';

export type ExamSetId = 'set-a' | 'set-b' | 'set-c';

export interface ExamQuestion {
  id: string;
  setId: ExamSetId;
  topicId: AssessmentTopicId;
  topicNameEn: string;
  topicNameTh: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  questionEn: string;
  questionTh: string;
  optionsEn: [string, string, string, string];
  optionsTh: [string, string, string, string];
  correctAnswerIndex: number; // 0, 1, 2, or 3
  explanationEn: string;
  explanationTh: string;
}

export const TOPIC_METADATA: Record<AssessmentTopicId, { nameEn: string; nameTh: string; count: number }> = {
  'classical-binary': {
    nameEn: 'Classical Communication & Binary',
    nameTh: 'การสื่อสารแบบดั้งเดิมและระบบเลขฐานสอง',
    count: 3,
  },
  'cryptography-otp': {
    nameEn: 'Cryptography & One-Time Pad',
    nameTh: 'วิทยาการรหัสลับและ One-Time Pad',
    count: 3,
  },
  'quantum-fundamentals': {
    nameEn: 'Quantum Fundamentals',
    nameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    count: 4,
  },
  'photon-polarization': {
    nameEn: 'Photon & Polarization',
    nameTh: 'โฟตอนและโพลาไรเซชัน',
    count: 3,
  },
  'bb84-protocol': {
    nameEn: 'BB84 Protocol',
    nameTh: 'โพรโทคอล BB84',
    count: 4,
  },
  'sifting-qber': {
    nameEn: 'Sifting & QBER',
    nameTh: 'การร่อนกุญแจและอัตราความผิดพลาด QBER',
    count: 3,
  },
};

// ==========================================
// SET A (20 Questions)
// ==========================================
export const EXAM_SET_A: ExamQuestion[] = [
  // Topic 1: Classical Communication & Binary (3)
  {
    id: 'setA-01',
    setId: 'set-a',
    topicId: 'classical-binary',
    topicNameEn: 'Classical Communication & Binary',
    topicNameTh: 'การสื่อสารแบบดั้งเดิมและระบบเลขฐานสอง',
    difficulty: 'Beginner',
    questionEn: 'Why can classical optical signals traveling in a fiber optic cable be eavesdropped passively without altering the signal state?',
    questionTh: 'เหตุใดสัญญาณแสงแบบดั้งเดิมในสายใยแก้วนำแสงจึงสามารถถูกดักฟังแบบพาสซีฟได้โดยไม่เปลี่ยนแปลงสถานะของสัญญาณ?',
    optionsEn: [
      'Classical light pulses contain millions of identical photons, so tapping a fraction does not alter the remaining bits',
      'Optical fiber prevents photons from interacting with external glass cladding',
      'Classical detectors amplify quantum entanglement automatically',
      'Classical communication channels utilize infinite frequency modulation'
    ],
    optionsTh: [
      'พัลส์แสงแบบดั้งเดิมประกอบด้วยโฟตอนที่เหมือนกันหลายล้านตัว การแบ่งออกไปเพียงเล็กน้อยจึงไม่กระทบบิตที่เหลือ',
      'สายใยแก้วนำแสงป้องกันไม่ให้โฟตอนทำปฏิกิริยากับเปลือกแก้วภายนอก',
      'อุปกรณ์ตรวจจับแบบดั้งเดิมขยายการพัวพันควอนตัมโดยอัตโนมัติ',
      'ช่องทางการสื่อสารแบบดั้งเดิมใช้การมอดูเลตความถี่แบบอนันต์'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Classical optical pulses consist of vast ensembles of coherent photons (~10^6 to 10^9 photons). An eavesdropper can use a fiber beam splitter to tap 1% of the photons without disturbing the detector reading of the legitimate receiver.',
    explanationTh: 'พัลส์แสงแบบดั้งเดิมประกอบด้วยโฟตอนจำนวนมหาศาล (ประมาณ 10^6 ถึง 10^9 ตัว) ผู้ดักฟังจึงสามารถใช้ตัวแยกสัญญาณแบ่งแสงออกไป 1% เพื่ออ่านข้อมูลได้โดยที่ผู้รับปลายทางไม่สามารถตรวจจับการรบกวนได้'
  },
  {
    id: 'setA-02',
    setId: 'set-a',
    topicId: 'classical-binary',
    topicNameEn: 'Classical Communication & Binary',
    topicNameTh: 'การสื่อสารแบบดั้งเดิมและระบบเลขฐานสอง',
    difficulty: 'Beginner',
    questionEn: 'In digital binary representations, what is the bitwise XOR (⊕) result between bit 1 and bit 1?',
    questionTh: 'ในการคำนวณเลขฐานสอง ผลลัพธ์ระดับบิตของการดำเนินการ XOR (⊕) ระหว่างบิต 1 กับบิต 1 คือข้อใด?',
    optionsEn: ['0', '1', '10', 'Undefined'],
    optionsTh: ['0', '1', '10', 'ไม่สามารถนิยามได้'],
    correctAnswerIndex: 0,
    explanationEn: 'The XOR truth table dictates that identical inputs (0⊕0 or 1⊕1) evaluate to 0, while differing inputs (0⊕1 or 1⊕0) evaluate to 1.',
    explanationTh: 'ตารางค่าความจริงของ XOR กำหนดว่าหากข้อมูลนำเข้าเหมือนกัน (0⊕0 หรือ 1⊕1) จะได้ผลลัพธ์เป็น 0 ส่วนข้อมูลที่ต่างกัน (0⊕1 หรือ 1⊕0) จะได้ 1'
  },
  {
    id: 'setA-03',
    setId: 'set-a',
    topicId: 'classical-binary',
    topicNameEn: 'Classical Communication & Binary',
    topicNameTh: 'การสื่อสารแบบดั้งเดิมและระบบเลขฐานสอง',
    difficulty: 'Intermediate',
    questionEn: 'What attenuation level is typical for telecom silica single-mode optical fiber operating at the 1550 nm wavelength window?',
    questionTh: 'อัตราการลดทอนของสัญญาณแสง (Attenuation) ทั่วไปในสายใยแก้วนำแสงโหมดเดี่ยวที่หน้าต่างความยาวคลื่น 1550 nm คือเท่าใด?',
    optionsEn: [
      'Approximately 0.2 dB/km',
      'Approximately 3.0 dB/km',
      'Exactly 0.0 dB/km (lossless)',
      'Approximately 20.0 dB/km'
    ],
    optionsTh: [
      'ประมาณ 0.2 dB/km',
      'ประมาณ 3.0 dB/km',
      '0.0 dB/km (ไม่มีการสูญเสียเลย)',
      'ประมาณ 20.0 dB/km'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Silica glass reaches its minimum absorption and Rayleigh scattering window at 1550 nm (telecom C-band), exhibiting standard attenuation of ~0.2 dB/km, which is why QKD fiber systems target 1550 nm.',
    explanationTh: 'เนื้อแก้วซิลิกามีการดูดกลืนแสงและการกระเจิงของเรย์ลีห์ต่ำที่สุดที่ 1550 nm (C-band) โดยมีอัตราการลดทอนมาตรฐานอยู่ที่ ~0.2 dB/km ระบบ QKD ทางสายใยแก้วจึงใช้ความยาวคลื่นนี้เป็นหลัก'
  },

  // Topic 2: Cryptography & OTP (3)
  {
    id: 'setA-04',
    setId: 'set-a',
    topicId: 'cryptography-otp',
    topicNameEn: 'Cryptography & One-Time Pad',
    topicNameTh: 'วิทยาการรหัสลับและ One-Time Pad',
    difficulty: 'Intermediate',
    questionEn: 'Which condition was proven by Claude Shannon (1949) to be mandatory for the One-Time Pad (OTP) cipher to provide information-theoretic perfect secrecy?',
    questionTh: 'เงื่อนไขใดที่ Claude Shannon (1949) พิสูจน์ว่าเป็นข้อบังคับเด็ดขาดเพื่อให้รหัสลับ One-Time Pad (OTP) มีความปลอดภัยสมบูรณ์แบบทางทฤษฎีสารสนเทศ?',
    optionsEn: [
      'The key must be truly random, at least as long as the plaintext, and never reused',
      'The key must be generated using an RSA 4096-bit private certificate',
      'The plaintext must be compressed using SHA-256 before encryption',
      'The ciphertext must be transmitted exclusively over fiber-optic cable'
    ],
    optionsTh: [
      'กุญแจต้องสุ่มอย่างแท้จริง มีความยาวอย่างน้อยเท่ากับข้อความต้นฉบับ และห้ามนำกลับมาใช้ซ้ำเด็ดขาด',
      'กุญแจต้องสร้างขึ้นโดยใช้ใบรับรองส่วนตัว RSA ขนาด 4096 บิต',
      'ข้อความต้นฉบับต้องได้รับการบีบอัดด้วย SHA-256 ก่อนทำการเข้ารหัส',
      'ข้อความไซเฟอร์ต้องส่งผ่านสายใยแก้วนำแสงเท่านั้น'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Shannon proved that perfect secrecy requires the key entropy H(K) to equal or exceed the message entropy H(M). The key must be completely random, as long as the message, and strictly single-use.',
    explanationTh: 'Shannon พิสูจน์ว่าความปลอดภัยสมบูรณ์แบบกำหนดให้เอนโทรปีของกุญแจ H(K) ต้องไม่น้อยกว่าเอนโทรปีของข้อความ H(M) กุญแจต้องสุ่มแท้ ยาวเท่ากับข้อความ และใช้งานเพียงครั้งเดียวเท่านั้น'
  },
  {
    id: 'setA-05',
    setId: 'set-a',
    topicId: 'cryptography-otp',
    topicNameEn: 'Cryptography & One-Time Pad',
    topicNameTh: 'วิทยาการรหัสลับและ One-Time Pad',
    difficulty: 'Intermediate',
    questionEn: 'If a One-Time Pad key K is reused to encrypt two plaintexts M1 and M2 yielding ciphertexts C1 and C2, what vulnerability is exposed?',
    questionTh: 'หากนำกุญแจ One-Time Pad ชุดเดิม (K) ไปเข้ารหัสข้อความสองชุด M1 และ M2 จนได้ไซเฟอร์เท็กซ์ C1 และ C2 จะเกิดช่องโหว่ใดขึ้น?',
    optionsEn: [
      'C1 ⊕ C2 equals M1 ⊕ M2, canceling the secret key entirely and exposing mutual plaintext information',
      'The secret key is automatically broadcast to Eve over the quantum channel',
      'The encryption algorithm converts from symmetric to asymmetric RSA',
      'The ciphertexts become completely unreadable even to legitimate Bob'
    ],
    optionsTh: [
      'C1 ⊕ C2 จะเท่ากับ M1 ⊕ M2 ซึ่งตัดกุญแจลับออกไปอย่างสิ้นเชิงและเปิดเผยความสัมพันธ์ของข้อความทั้งสอง',
      'กุญแจลับจะถูกถ่ายทอดสัญญาณไปยัง Eve ผ่านช่องทางควอนตัมโดยอัตโนมัติ',
      'อัลกอริทึมการเข้ารหัสจะเปลี่ยนรูปแบบจากสมมาตรไปเป็นอสมมาตรแบบ RSA',
      'ข้อความไซเฟอร์จะไม่สามารถถอดรหัสได้เลยแม้แต่ผู้รับปลายทาง Bob'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Since C1 = M1 ⊕ K and C2 = M2 ⊕ K, XORing both ciphertexts yields C1 ⊕ C2 = (M1 ⊕ K) ⊕ (M2 ⊕ K) = M1 ⊕ M2. The key cancels out completely, allowing statistical frequency analysis to recover both messages.',
    explanationTh: 'เนื่องจาก C1 = M1 ⊕ K และ C2 = M2 ⊕ K เมื่อนำมา XOR กันจะได้ C1 ⊕ C2 = M1 ⊕ M2 ทำให้กุญแจลับ K หักล้างกันไปหมด ผู้ดักฟังจึงสามารถวิเคราะห์ความถี่เพื่อกู้ข้อความทั้งสองได้'
  },
  {
    id: 'setA-06',
    setId: 'set-a',
    topicId: 'cryptography-otp',
    topicNameEn: 'Cryptography & One-Time Pad',
    topicNameTh: 'วิทยาการรหัสลับและ One-Time Pad',
    difficulty: 'Beginner',
    questionEn: 'Why is Quantum Key Distribution (QKD) paired with One-Time Pad (OTP) in secure communication architectures?',
    questionTh: 'เหตุใดระบบ Quantum Key Distribution (QKD) จึงนิยมนำมาใช้ร่วมกับ One-Time Pad (OTP) ในสถาปัตยกรรมการสื่อสารที่ปลอดภัย?',
    optionsEn: [
      'QKD solves the key distribution problem by securely generating shared random keys, fulfilling OTP requirements',
      'QKD compresses the message payload so OTP can encrypt infinite lengths instantly',
      'QKD eliminates the need for Bob to perform mathematical decryption',
      'QKD replaces the classical Internet routing infrastructure with teleportation'
    ],
    optionsTh: [
      'QKD แก้ไขปัญหาการกระจายกุญแจด้วยการสร้างกุญแจสุ่มร่วมกันอย่างปลอดภัย ทำให้ตอบโจทย์เงื่อนไขของ OTP',
      'QKD บีบอัดขนาดของข้อมูลข้อความเพื่อให้ OTP เข้ารหัสข้อความยาวอนันต์ได้ในทันที',
      'QKD ตัดความจำเป็นที่ Bob จะต้องทำการคำนวณทางคณิตศาสตร์เพื่อถอดรหัส',
      'QKD เข้ามาแทนที่โครงสร้างพื้นฐานอินเทอร์เน็ตแบบดั้งเดิมด้วยการเทเลพอร์ต'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'The historic flaw of One-Time Pad was key distribution: how to deliver long random keys safely. QKD solves this by using quantum physics to distribute random symmetric keys with detectable eavesdropping.',
    explanationTh: 'ข้อจำกัดในอดีตของ One-Time Pad คือการส่งมอบกุญแจสุ่มขนาดยาวอย่างปลอดภัย QKD เข้ามาแก้ปัญหานี้โดยใช้ฟิสิกส์ควอนตัมสร้างและส่งมอบกุญแจลับร่วมกัน พร้อมทั้งสามารถตรวจจับการดักฟังได้'
  },

  // Topic 3: Quantum Fundamentals (4)
  {
    id: 'setA-07',
    setId: 'set-a',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Intermediate',
    questionEn: 'What does the Quantum No-Cloning Theorem (Wootters & Zurek, 1982) state?',
    questionTh: 'ทฤษฎีบทการห้ามคัดลอกสถานะควอนตัม (No-Cloning Theorem, Wootters & Zurek, 1982) กล่าวว่าอย่างไร?',
    optionsEn: [
      'It is physically impossible to create an identical copy of an arbitrary unknown quantum state',
      'Single photons can never be detected by silicon avalanche detectors',
      'Quantum entanglement cannot exist beyond a distance of 1 kilometer',
      'Classical bits cannot be transformed into quantum superposition states'
    ],
    optionsTh: [
      'เป็นไปไม่ได้ในทางฟิสิกส์ที่จะสร้างสำเนาที่เหมือนกันทุกประการของสถานะควอนตัมที่ไม่รู้จัก',
      'โฟตอนเดี่ยวไม่สามารถตรวจจับได้ด้วยตัวตรวจจับโฟตอนแบบ Avalanche',
      'การพัวพันทางควอนตัมไม่สามารถคงอยู่ได้เกินระยะทาง 1 กิโลเมตร',
      'บิตแบบคลาสสิกไม่สามารถแปลงเป็นสถานะซูเปอร์โพซิชันทางควอนตัมได้'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Due to the linearity of quantum mechanics, no unitary operator U exists such that U(|ψ⟩|0⟩) = |ψ⟩|ψ⟩ for all arbitrary unknown states |ψ⟩. This prevents Eve from copying flying qubits unnoticed.',
    explanationTh: 'เนื่องจากความเป็นเชิงเส้นของกลศาสตร์ควอนตัม จึงไม่มีตัวดำเนินการเอกภาพ (Unitary) ใดที่สามารถทำสำเนาสถานะที่ไม่รู้จัก |ψ⟩ ได้อย่างสมบูรณ์ ทำให้ Eve ไม่สามารถแอบคัดลอกคิวบิตกลางทางได้'
  },
  {
    id: 'setA-08',
    setId: 'set-a',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Intermediate',
    questionEn: 'What happens to a quantum superposition state |ψ⟩ when a projective measurement is performed on it?',
    questionTh: 'เกิดอะไรขึ้นกับสถานะซูเปอร์โพซิชัน |ψ⟩ เมื่อมีการวัดค่าแบบโปรเจกชัน (Projective Measurement)?',
    optionsEn: [
      'The state irreversibly collapses into one of the eigenstates of the measurement observable',
      'The state splits into two identical entangled photons',
      'The state remains unchanged while sending a classical notification',
      'The state inverts its energy spectrum to zero Kelvin'
    ],
    optionsTh: [
      'สถานะจะยุบตัวลง (Collapse) สู่สถานะไอเกนตัวใดตัวหนึ่งของตัวสังเกตการณ์อย่างไม่สามารถย้อนกลับได้',
      'สถานะจะแยกตัวออกเป็นโฟตอนสองตัวที่พัวพันกัน',
      'สถานะจะไม่เปลี่ยนแปลงใดๆ เลย แต่จะส่งสัญญาณแจ้งเตือนแบบคลาสสิกออกมา',
      'สถานะจะกลับสเปกตรัมพลังงานลงสู่อุณหภูมิศูนย์สัมบูรณ์'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'According to the measurement postulate, measuring a quantum superposition forces the wavefunction to collapse probabilistically into one specific eigenstate corresponding to the observed eigenvalue.',
    explanationTh: 'ตามสัจพจน์การวัดค่าทางควอนตัม การวัดสถานะซูเปอร์โพซิชันจะบังคับให้ฟังก์ชันคลื่นยุบตัวลงสู่ไอเกนสเตตเฉพาะตัวใดตัวหนึ่งตามความน่าจะเป็นที่กำหนดโดยแอมพลิจูด'
  },
  {
    id: 'setA-09',
    setId: 'set-a',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Beginner',
    questionEn: 'How does a quantum bit (qubit) differ fundamentally from a classical digital bit?',
    questionTh: 'ควอนตัมบิต (Qubit) แตกต่างจากบิตดิจิทัลแบบดั้งเดิม (Classical Bit) อย่างไรในระดับรากฐาน?',
    optionsEn: [
      'A classical bit is strictly 0 or 1, whereas a qubit can exist in a superposition α|0⟩ + β|1⟩',
      'A qubit can store infinite gigabytes of textual files in a single electron',
      'A qubit operates strictly on direct electrical voltage rather than wavefunctions',
      'A qubit never requires error correction or physical cooling'
    ],
    optionsTh: [
      'บิตแบบคลาสสิกเป็นได้เพียง 0 หรือ 1 อย่างแน่นอน แต่คิวบิตสามารถอยู่ในสถานะซูเปอร์โพซิชัน α|0⟩ + β|1⟩ ได้',
      'คิวบิตสามารถจัดเก็บไฟล์ข้อความขนาดกิกะไบต์ได้ไม่จำกัดภายในอิเล็กตรอนตัวเดียว',
      'คิวบิตทำงานโดยอาศัยแรงดันไฟฟ้ากระแสตรงโดยตรง ไม่เกี่ยวข้องกับฟังก์ชันคลื่น',
      'คิวบิตไม่จำเป็นต้องมีการแก้ไขข้อผิดพลาดหรือการควบคุมอุณหภูมิ'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'While classical bits are discrete binary values (0 or 1), a qubit is a two-level quantum system represented on the Bloch sphere as a linear superposition α|0⟩ + β|1⟩ where |α|² + |β|² = 1.',
    explanationTh: 'บิตแบบดั้งเดิมมีค่าตรรกะไม่ต่อเนื่องแน่นอน (0 หรือ 1) แต่คิวบิตเป็นระบบสองระดับบนทรงกลมบลอคที่สามารถอยู่ในสถานะการซ้อนทับเชิงเส้น α|0⟩ + β|1⟩ โดยที่ผลรวมความน่าจะเป็น |α|² + |β|² = 1'
  },
  {
    id: 'setA-10',
    setId: 'set-a',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Advanced',
    questionEn: 'In quantum information theory, what property defines two measurement bases as Mutually Unbiased Bases (MUBs)?',
    questionTh: 'ในทฤษฎีสารสนเทศควอนตัม คุณสมบัติใดที่บ่งชี้ว่าฐานสองฐานเป็นคู่ฐานที่ไม่เอนเอียงซึ่งกันและกัน (Mutually Unbiased Bases - MUBs)?',
    optionsEn: [
      'The transition probability |⟨u|v⟩|² between any state in the first basis and any state in the second basis equals 1/d (1/2 for qubits)',
      'Both bases have orthogonal coordinate axes aligned in the same spatial plane',
      'Measurements in either basis always yield identical deterministic outcomes',
      'The inner product of any state between both bases is strictly zero'
    ],
    optionsTh: [
      'ความน่าจะเป็นในการเปลี่ยนสถานะ |⟨u|v⟩|² ระหว่างสถานะในฐานแรกกับฐานที่สองมีค่าเท่ากับ 1/d เสมอ (1/2 สำหรับคิวบิต)',
      'ฐานทั้งสองมีแกนพิกัดตั้งฉากอยู่ในระนาบเชิงพื้นที่เดียวกันอย่างสมบูรณ์',
      'การวัดในฐานใดฐานหนึ่งจะได้ผลลัพธ์ที่แน่นอนและเหมือนกันเสมอ',
      'ผลคูณภายใน (Inner Product) ของสถานะข้ามฐานมีค่าเป็นศูนย์อย่างแน่นอน'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'For d-dimensional Hilbert spaces, bases {u_i} and {v_j} are mutually unbiased if |⟨u_i|v_j⟩|² = 1/d for all i,j. In two-dimensional qubit systems, this equals 1/2 (50% probability), ensuring maximal uncertainty when measured in the incorrect basis.',
    explanationTh: 'สำหรับมิติ d ฐานสองฐานจะไม่เอนเอียงต่อกันเมื่อ |⟨u_i|v_j⟩|² = 1/d สำหรับคิวบิต (d=2) ค่านี้คือ 1/2 (50%) หมายความว่าหากวัดผิดฐาน ผลลัพธ์จะสุ่มสมบูรณ์ 50/50'
  },

  // Topic 4: Photon & Polarization (3)
  {
    id: 'setA-11',
    setId: 'set-a',
    topicId: 'photon-polarization',
    topicNameEn: 'Photon & Polarization',
    topicNameTh: 'โฟตอนและโพลาไรเซชัน',
    difficulty: 'Beginner',
    questionEn: 'In the standard BB84 protocol implementation, which polarization angles represent bit 0 and bit 1 in the Rectilinear (+) basis?',
    questionTh: 'ในการนำโพรโทคอล BB84 มาใช้งานมาตรฐาน มุมโพลาไรเซชันใดแทนบิต 0 และบิต 1 ในฐานแนวตั้งฉาก (+)?',
    optionsEn: [
      'Bit 0 = 0° (Horizontal |H⟩), Bit 1 = 90° (Vertical |V⟩)',
      'Bit 0 = 45° (Diagonal |D⟩), Bit 1 = 135° (Anti-diagonal |A⟩)',
      'Bit 0 = 0°, Bit 1 = 180°',
      'Bit 0 = Right Circular, Bit 1 = Left Circular'
    ],
    optionsTh: [
      'บิต 0 = 0° (แนวนอน |H⟩), บิต 1 = 90° (แนวตั้ง |V⟩)',
      'บิต 0 = 45° (แนวทะแยง |D⟩), บิต 1 = 135° (แนวทะแยงมุมกลับ |A⟩)',
      'บิต 0 = 0°, บิต 1 = 180°',
      'บิต 0 = วงกลมขวา, บิต 1 = วงกลมซ้าย'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'The Rectilinear (+) basis comprises mutually orthogonal horizontal (0°) and vertical (90°) linear polarization modes, assigned to digital bit 0 and 1 respectively.',
    explanationTh: 'ฐานแนวตั้งฉาก (+) ประกอบด้วยโหมดโพลาไรเซชันเชิงเส้นที่ตั้งฉากกัน คือ แนวนอน (0°) และแนวตั้ง (90°) ซึ่งกำหนดแทนค่าบิต 0 และ 1 ตามลำดับ'
  },
  {
    id: 'setA-12',
    setId: 'set-a',
    topicId: 'photon-polarization',
    topicNameEn: 'Photon & Polarization',
    topicNameTh: 'โฟตอนและโพลาไรเซชัน',
    difficulty: 'Intermediate',
    questionEn: 'If a single photon prepared in the Diagonal state |+⟩ = 45° is measured using a Rectilinear (+) polarizing beam splitter, what is the probability of detecting bit 0 (0°)?',
    questionTh: 'หากส่งโฟตอนเดี่ยวที่เตรียมในสถานะแนวทะแยง |+⟩ = 45° ผ่านตัวแยกลำแสงโพลาไรซ์ในฐานแนวตั้งฉาก (+) ความน่าจะเป็นที่จะตรวจพบบิต 0 (0°) คือเท่าใด?',
    optionsEn: ['50% (0.50)', '100% (1.00)', '0% (0.00)', '25% (0.25)'],
    optionsTh: ['50% (0.50)', '100% (1.00)', '0% (0.00)', '25% (0.25)'],
    correctAnswerIndex: 0,
    explanationEn: 'The state |+⟩ = (1/√2)|0⟩ + (1/√2)|1⟩. When projected onto the rectilinear basis, the probability P(0) = |⟨0|+⟩|² = (1/√2)² = 1/2 or 50%.',
    explanationTh: 'สถานะ |+⟩ เขียนในรูปการซ้อนทับได้เป็น (1/√2)|0⟩ + (1/√2)|1⟩ เมื่อวัดในฐานแนวตั้งฉาก ความน่าจะเป็น P(0) = |⟨0|+⟩|² = (1/√2)² = 0.5 หรือ 50%'
  },
  {
    id: 'setA-13',
    setId: 'set-a',
    topicId: 'photon-polarization',
    topicNameEn: 'Photon & Polarization',
    topicNameTh: 'โฟตอนและโพลาไรเซชัน',
    difficulty: 'Advanced',
    questionEn: 'According to Malus\'s Law, what is the transmitted intensity fraction I/I0 when polarized light passes through a linear analyzer rotated by an angle θ = 45° relative to the incident polarization?',
    questionTh: 'ตามกฎของมาลัส (Malus\'s Law) สัดส่วนความเข้มแสงที่ส่งผ่าน I/I0 เมื่อแสงโพลาไรซ์ผ่านตัววิเคราะห์เชิงเส้นที่ทำมุม θ = 45° เทียบกับโพลาไรเซชันเดิมมีค่าเท่าใด?',
    optionsEn: [
      'cos²(45°) = 0.50 (50%)',
      'cos(45°) = 0.707 (70.7%)',
      'sin(45°) = 0.25 (25%)',
      'tan²(45°) = 1.00 (100%)'
    ],
    optionsTh: [
      'cos²(45°) = 0.50 (50%)',
      'cos(45°) = 0.707 (70.7%)',
      'sin(45°) = 0.25 (25%)',
      'tan²(45°) = 1.00 (100%)'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Malus\'s Law states I = I0 cos²(θ). For θ = 45°, cos(45°) = 1/√2, so cos²(45°) = 1/2 = 0.50. This classical relation underpins the single-photon quantum probability of 50%.',
    explanationTh: 'กฎของมาลัสระบุว่า I = I0 cos²(θ) เมื่อ θ = 45° จะได้ cos(45°) = 1/√2 ดังนั้น cos²(45°) = 1/2 หรือ 50% ซึ่งเป็นรากฐานของความน่าจะเป็นระดับโฟตอนเดี่ยว'
  },

  // Topic 5: BB84 Protocol (4)
  {
    id: 'setA-14',
    setId: 'set-a',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Beginner',
    questionEn: 'Who invented the BB84 Quantum Key Distribution protocol, and in what year was it published?',
    questionTh: 'ใครเป็นผู้คิดค้นโพรโทคอล Quantum Key Distribution แบบ BB84 และเผยแพร่ในปี ค.ศ. ใด?',
    optionsEn: [
      'Charles H. Bennett and Gilles Brassard in 1984',
      'Albert Einstein and Max Planck in 1927',
      'Peter Shor and John Preskill in 2000',
      'Claude Shannon and Alan Turing in 1948'
    ],
    optionsTh: [
      'Charles H. Bennett และ Gilles Brassard ในปี 1984',
      'Albert Einstein และ Max Planck ในปี 1927',
      'Peter Shor และ John Preskill ในปี 2000',
      'Claude Shannon และ Alan Turing ในปี 1948'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'The BB84 protocol was formulated by Charles Bennett (IBM) and Gilles Brassard (Université de Montréal) and presented at the IEEE International Conference on Computers, Systems and Signal Processing in Bangalore in December 1984.',
    explanationTh: 'โพรโทคอล BB84 ถูกคิดค้นขึ้นโดย Charles Bennett และ Gilles Brassard และนำเสนอในการประชุมวิชาการ IEEE ณ เมืองบังกาลอร์ เมื่อเดือนธันวาคม ปี 1984'
  },
  {
    id: 'setA-15',
    setId: 'set-a',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Intermediate',
    questionEn: 'During the basis announcement stage of BB84 over the public classical channel, what information do Alice and Bob exchange?',
    questionTh: 'ในขั้นตอนการแลกเปลี่ยนฐานวัดค่าของ BB84 ผ่านช่องทางคลาสสิกสาธารณะ Alice และ Bob เปิดเผยข้อมูลใดต่อกัน?',
    optionsEn: [
      'Only the sequence of bases (+ or ×) used for each photon, never the bit values',
      'The secret bit values (0 or 1) without disclosing the bases',
      'The private encryption keys and raw ciphertexts',
      'The physical GPS coordinates of the receiver detectors'
    ],
    optionsTh: [
      'เฉพาะลำดับฐาน (+ หรือ ×) ที่ใช้ในแต่ละโฟตอนเท่านั้น โดยไม่เปิดเผยค่าบิตเด็ดขาด',
      'ค่าบิตลับ (0 หรือ 1) โดยไม่เปิดเผยฐาน',
      'กุญแจเข้ารหัสลับส่วนบุคคลและข้อความไซเฟอร์ดิบ',
      'พิกัด GPS ทางกายภาพของตัวตรวจจับของผู้รับ'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Alice and Bob only announce their chosen bases (+ or ×). Knowing the basis alone reveals zero information about whether bit 0 or bit 1 was encoded, preserving cryptographic secrecy.',
    explanationTh: 'Alice และ Bob แลกเปลี่ยนเฉพาะฐานที่เลือกใช้ (+ หรือ ×) เท่านั้น การรู้เพียงฐานจะไม่ให้ข้อมูลใดๆ เกี่ยวกับค่าบิต (0 หรือ 1) เลย จึงรักษาความลับของกุญแจไว้ได้'
  },
  {
    id: 'setA-16',
    setId: 'set-a',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Advanced',
    questionEn: 'In an ideal intercept-resend attack where Eve measures every single photon before forwarding it to Bob, why does she introduce an expected 25% QBER in the sifted key?',
    questionTh: 'ในการโจมตีแบบ Intercept-resend ที่ Eve ดักวัดโฟตอนทุกตัวก่อนส่งต่อให้ Bob เหตุใดจึงเกิดอัตราความผิดพลาด QBER เฉลี่ย 25% ในกุญแจที่ร่อนแล้ว?',
    optionsEn: [
      'Eve picks the wrong basis 50% of the time, and when Bob measures that altered photon in Alice\'s basis, he gets an erroneous bit 50% of the time: 0.5 × 0.5 = 25%',
      'Fiber optic cable resistance increases by 25% whenever Eve connects a tap',
      'Alice\'s laser automatically attenuates photon intensity by a factor of 4',
      'Eve replaces every fourth photon with a dark count trigger'
    ],
    optionsTh: [
      'Eve เลือกฐานผิด 50% ของเวลา และเมื่อ Bob วัดโฟตอนที่ถูกรบกวนนั้นด้วยฐานของ Alice Bob จะมีโอกาสได้บิตผิดพลาด 50%: 0.5 × 0.5 = 25%',
      'ความต้านทานของสายใยแก้วเพิ่มขึ้น 25% เมื่อใดก็ตามที่ Eve นำอุปกรณ์มาต่อพ่วง',
      'เลเซอร์ของ Alice ลดความเข้มของโฟตอนลง 4 เท่าโดยอัตโนมัติ',
      'Eve สลับโฟตอนทุกๆ ตัวที่ 4 ด้วยการสร้างสัญญาณรบกวน Dark count'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'For sifted bits (Alice and Bob shared the same basis): 50% of the time Eve guessed the right basis and caused no error. 50% of the time Eve guessed the wrong basis, collapsing the photon into an incompatible state; Bob then had a 50% chance of measuring the incorrect bit. Error rate = 0.5 × 0.5 = 0.25 (25%).',
    explanationTh: 'สำหรับบิตที่ฐานตรงกัน: 50% ของเวลา Eve เลือกฐานถูกจึงไม่เกิดข้อผิดพลาด อีก 50% Eve เลือกฐานผิดทำให้สถานะยุบตัว และเมื่อ Bob วัดด้วยฐานเดิมของ Alice Bob จะมีโอกาสได้บิตผิด 50% คำนวณเป็น: 0.5 × 0.5 = 25%'
  },
  {
    id: 'setA-17',
    setId: 'set-a',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Intermediate',
    questionEn: 'What are the two post-processing stages performed on the sifted key before distilling the final unconditionally secure secret key?',
    questionTh: 'ขั้นตอนการประมวลผลขั้นสุดท้าย (Post-processing) 2 ขั้นตอนที่ทำกับกุญแจที่ร่อนแล้วเพื่อสกัดเป็นกุญแจลับบริสุทธิ์คือข้อใด?',
    optionsEn: [
      'Information Reconciliation (Error Correction) and Privacy Amplification',
      'Fast Fourier Transform and Huffman Compression',
      'RSA Key Generation and AES Encryption',
      'Symmetric Padding and SHA-3 Hashing'
    ],
    optionsTh: [
      'การประสานข้อมูลเพื่อแก้ไขข้อผิดพลาด (Information Reconciliation) และการขยายความเป็นส่วนตัว (Privacy Amplification)',
      'การแปลงฟูริเยร์แบบเร็วและการบีบอัดข้อมูลแบบฮัฟฟ์แมน',
      'การสร้างกุญแจ RSA และการเข้ารหัสแบบ AES',
      'การเติมข้อมูลสมมาตร (Padding) และการแฮชด้วย SHA-3'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Error correction eliminates discrepancies between Alice and Bob\'s sifted keys (via algorithms like Cascade or Winnow). Privacy amplification then applies universal 2-hash functions to shrink the key and eliminate any partial information leaked to Eve.',
    explanationTh: 'การแก้ไขข้อผิดพลาด (เช่น Cascade หรือ Winnow) ขจัดบิตที่คลาดเคลื่อนระหว่าง Alice และ Bob จากนั้นการขยายความเป็นส่วนตัว (Privacy Amplification) จะใช้ฟังก์ชันแฮชสากลบีบอัดกุญแจเพื่อตัดข้อมูลที่อาจหลุดไปถึง Eve ให้เหลือศูนย์'
  },

  // Topic 6: Sifting & QBER (3)
  {
    id: 'setA-18',
    setId: 'set-a',
    topicId: 'sifting-qber',
    topicNameEn: 'Sifting & QBER',
    topicNameTh: 'การร่อนกุญแจและอัตราความผิดพลาด QBER',
    difficulty: 'Beginner',
    questionEn: 'In standard BB84 with unbiased random basis choices, what percentage of transmitted raw photons are retained after the Sifting stage on average?',
    questionTh: 'ในโพรโทคอล BB84 มาตรฐานที่เลือกฐานแบบสุ่มเท่าๆ กัน โดยเฉลี่ยแล้วจะมีโฟตอนดิบกี่เปอร์เซ็นต์ที่ถูกเก็บรักษาไว้หลังขั้นตอนการร่อนบิต (Sifting)?',
    optionsEn: ['Approximately 50%', 'Exactly 100%', 'Approximately 25%', 'Approximately 75%'],
    optionsTh: ['ประมาณ 50%', '100% อย่างแน่นอน', 'ประมาณ 25%', 'ประมาณ 75%'],
    correctAnswerIndex: 0,
    explanationEn: 'Since Alice and Bob choose independently between two bases (+ and ×) with equal probability (p=0.5), their choices match exactly 50% of the time (P(match) = 0.5×0.5 + 0.5×0.5 = 0.5).',
    explanationTh: 'เนื่องจาก Alice และ Bob สุ่มเลือกฐาน (+ และ ×) อย่างอิสระต่อกันด้วยความน่าจะเป็น 0.5 โอกาสที่ฐานจะตรงกันจึงเท่ากับ (0.5×0.5 + 0.5×0.5) = 0.5 หรือ 50% บิตที่เหลืออีกครึ่งหนึ่งจะถูกตัดทิ้ง'
  },
  {
    id: 'setA-19',
    setId: 'set-a',
    topicId: 'sifting-qber',
    topicNameEn: 'Sifting & QBER',
    topicNameTh: 'การร่อนกุญแจและอัตราความผิดพลาด QBER',
    difficulty: 'Advanced',
    questionEn: 'What is the theoretical Shor-Preskill security threshold for the Quantum Bit Error Rate (QBER) in standard BB84?',
    questionTh: 'เกณฑ์ความปลอดภัยตามทฤษฎีของ Shor-Preskill สำหรับอัตราความผิดพลาดของบิตควอนตัม (QBER) ในโพรโทคอล BB84 คือค่าใด?',
    optionsEn: [
      '11.0% (approximately 11%)',
      '25.0% (approximately 25%)',
      '50.0% (approximately 50%)',
      '5.0% (approximately 5%)'
    ],
    optionsTh: [
      '11.0% (ประมาณ 11%)',
      '25.0% (ประมาณ 25%)',
      '50.0% (ประมาณ 50%)',
      '5.0% (ประมาณ 5%)'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Shor and Preskill (2000) proved unconditional security for BB84 provided the QBER is strictly below 11.0%. Above 11%, the mutual information between Alice and Bob I(A;B) drops below the information Eve can possess I(A;E), making secret key extraction impossible.',
    explanationTh: 'Shor และ Preskill (2000) พิสูจน์ว่า BB84 จะปลอดภัยสมบูรณ์แบบหากค่า QBER ต่ำกว่า 11.0% หากเกินกว่านี้ ข้อมูลร่วมระหว่าง Alice และ Bob จะน้อยกว่าข้อมูลที่ Eve สามารถครอบครองได้ จึงไม่สามารถสกัดกุญแจลับได้'
  },
  {
    id: 'setA-20',
    setId: 'set-a',
    topicId: 'sifting-qber',
    topicNameEn: 'Sifting & QBER',
    topicNameTh: 'การร่อนกุญแจและอัตราความผิดพลาด QBER',
    difficulty: 'Intermediate',
    questionEn: 'If Alice and Bob sift 200 raw bits, compare a sample of 40 matching-basis bits, and find 6 flipped bits, what is the calculated sample QBER?',
    questionTh: 'หาก Alice และ Bob ร่อนบิตได้ 200 บิต และสุ่มนำบิตที่ฐานตรงกัน 40 บิตมาเปรียบเทียบแล้วพบบิตที่ผิดพลาด 6 บิต อัตรา QBER ของตัวอย่างนี้คือเท่าใด?',
    optionsEn: [
      '15.0% (6 / 40 × 100%)',
      '3.0% (6 / 200 × 100%)',
      '30.0% (6 / 20 × 100%)',
      '85.0% (34 / 40 × 100%)'
    ],
    optionsTh: [
      '15.0% (6 / 40 × 100%)',
      '3.0% (6 / 200 × 100%)',
      '30.0% (6 / 20 × 100%)',
      '85.0% (34 / 40 × 100%)'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'QBER is calculated as (Number of Error Bits) / (Total Evaluated Sifted Sample Bits) = 6 / 40 = 0.15 or 15.0%. Since 15.0% > 11.0%, the key generation session must be aborted.',
    explanationTh: 'QBER คำนวณจาก (จำนวนบิตที่ผิดพลาด) / (จำนวนบิตตัวอย่างที่ฐานตรงกัน) = 6 / 40 = 0.15 หรือ 15.0% เนื่องจาก 15.0% สูงกว่าเกณฑ์ 11.0% เซสชันนี้จึงต้องยกเลิกเนื่องจากไม่ปลอดภัย'
  },
];

// ==========================================
// SET B (20 Questions)
// ==========================================
export const EXAM_SET_B: ExamQuestion[] = [
  // Topic 1: Classical Communication & Binary (3)
  {
    id: 'setB-01',
    setId: 'set-b',
    topicId: 'classical-binary',
    topicNameEn: 'Classical Communication & Binary',
    topicNameTh: 'การสื่อสารแบบดั้งเดิมและระบบเลขฐานสอง',
    difficulty: 'Beginner',
    questionEn: 'How many distinct binary states can be encoded using an 8-bit byte?',
    questionTh: 'ข้อมูลขนาด 1 ไบต์ (8 บิต) สามารถเข้ารหัสสถานะฐานสองที่แตกต่างกันได้ทั้งหมดกี่สถานะ?',
    optionsEn: ['256 states (2^8)', '128 states (2^7)', '64 states (8^2)', '1024 states (2^10)'],
    optionsTh: ['256 สถานะ (2^8)', '128 สถานะ (2^7)', '64 สถานะ (8^2)', '1024 สถานะ (2^10)'],
    correctAnswerIndex: 0,
    explanationEn: 'An n-bit binary register represents 2^n unique states. For n = 8 bits, 2^8 = 256 states (values 0 through 255).',
    explanationTh: 'ระบบเลขฐานสอง n บิตสามารถแทนสถานะที่ไม่ซ้ำกันได้ 2^n สถานะ สำหรับ 8 บิต คือ 2^8 = 256 สถานะ (ค่าตั้งแต่ 0 ถึง 255)'
  },
  {
    id: 'setB-02',
    setId: 'set-b',
    topicId: 'classical-binary',
    topicNameEn: 'Classical Communication & Binary',
    topicNameTh: 'การสื่อสารแบบดั้งเดิมและระบบเลขฐานสอง',
    difficulty: 'Intermediate',
    questionEn: 'In optical telecommunication, what is the primary physical cause of signal attenuation in ultra-pure silica glass fibers?',
    questionTh: 'ในการสื่อสารโทรคมนาคมทางแสง สาเหตุทางกายภาพหลักของการลดทอนสัญญาณในสายใยแก้วซิลิกาบริสุทธิ์คืออะไร?',
    optionsEn: [
      'Rayleigh scattering caused by microscopic density fluctuations in the glass matrix',
      'Quantum entanglement dissipation into surrounding ambient air',
      'Magnetic attraction between photons and copper grounding wires',
      'Nuclear decay of silicon isotopes inside the glass core'
    ],
    optionsTh: [
      'การกระเจิงของเรย์ลีห์ (Rayleigh Scattering) อันเกิดจากความแปรปรวนของความหนาแน่นระดับจุลภาคในเนื้อแก้ว',
      'การสลายตัวของการพัวพันควอนตัมออกสู่อากาศแวดล้อม',
      'แรงดึงดูดทางแม่เหล็กไฟฟ้าระหว่างโฟตอนกับสายกราวด์ทองแดง',
      'การสลายตัวของกัมมันตรังสีของไอโซโทปซิลิคอนในแกนกลางของสายใยแก้ว'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Rayleigh scattering arises from microscopic refractive index inhomogeneities frozen into the glass during fiber fabrication, scattering light backwards and sideways proportionally to 1/λ^4.',
    explanationTh: 'การกระเจิงของเรย์ลีห์เกิดจากความไม่สม่ำเสมอของความหนาแน่นและดัชนีหักเหในเนื้อแก้วระดับโมเลกุลที่เกิดขึ้นขณะหลอมสายใยแก้ว โดยอัตราการกระเจิงจะแปรผกผันกับความยาวคลื่นยกกำลังสี่ (1/λ^4)'
  },
  {
    id: 'setB-03',
    setId: 'set-b',
    topicId: 'classical-binary',
    topicNameEn: 'Classical Communication & Binary',
    topicNameTh: 'การสื่อสารแบบดั้งเดิมและระบบเลขฐานสอง',
    difficulty: 'Intermediate',
    questionEn: 'What is the algebraic property of the bitwise XOR operation that makes it reversible: if C = M ⊕ K, how is M recovered?',
    questionTh: 'คุณสมบัติทางพีชคณิตใดของการดำเนินการ XOR ที่ทำให้สามารถย้อนกลับได้: หาก C = M ⊕ K จะกู้คืนข้อความ M กลับมาได้อย่างไร?',
    optionsEn: [
      'M = C ⊕ K, because XOR is its own inverse (K ⊕ K = 0)',
      'M = C / K, using binary division',
      'M = NOT(C) AND K',
      'M = C OR K, using logical disjunction'
    ],
    optionsTh: [
      'M = C ⊕ K เนื่องจาก XOR เป็นอินเวิร์สของตัวมันเอง (K ⊕ K = 0)',
      'M = C / K โดยใช้การหารเลขฐานสอง',
      'M = NOT(C) AND K',
      'M = C OR K โดยใช้ตรรกะแบบ Disjunction'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'XOR is an involution (self-inverse operation). Since K ⊕ K = 0 and M ⊕ 0 = M, evaluating C ⊕ K = (M ⊕ K) ⊕ K = M ⊕ (K ⊕ K) = M ⊕ 0 = M perfectly recovers the original message.',
    explanationTh: 'XOR มีคุณสมบัติการเป็นอินเวิร์สของตัวเอง เนื่องจาก K ⊕ K = 0 และ M ⊕ 0 = M ดังนั้น C ⊕ K = (M ⊕ K) ⊕ K = M ⊕ 0 = M จึงกู้คืนข้อความเดิมได้อย่างสมบูรณ์'
  },

  // Topic 2: Cryptography & OTP (3)
  {
    id: 'setB-04',
    setId: 'set-b',
    topicId: 'cryptography-otp',
    topicNameEn: 'Cryptography & One-Time Pad',
    topicNameTh: 'วิทยาการรหัสลับและ One-Time Pad',
    difficulty: 'Intermediate',
    questionEn: 'Why do modern computational public-key cryptosystems like RSA and Elliptic Curve Cryptography (ECC) fail to offer information-theoretic security?',
    questionTh: 'เหตุใดระบบรหัสลับกุญแจสาธารณะสมัยใหม่ เช่น RSA และ Elliptic Curve (ECC) จึงไม่สามารถให้ความปลอดภัยสมบูรณ์แบบทางทฤษฎีสารสนเทศได้?',
    optionsEn: [
      'Their security relies on unproven mathematical hardness assumptions that can be solved by Shor\'s quantum algorithm',
      'Their key lengths are strictly limited to 8 bits',
      'They transmit secret keys over unencrypted analog radio channels',
      'They do not utilize binary numbers during signature generation'
    ],
    optionsTh: [
      'ความปลอดภัยขึ้นอยู่กับสมมติฐานความยากในการคำนวณทางคณิตศาสตร์ ซึ่งสามารถถูกถอดรหัสได้ด้วยอัลกอริทึมควอนตัมของ Shor',
      'ความยาวกุญแจถูกจำกัดไว้เพียง 8 บิตเท่านั้น',
      'ส่งกุญแจลับผ่านคลื่นวิทยุแอนะล็อกที่ไม่มีการเข้ารหัส',
      'ไม่ได้ใช้ระบบเลขฐานสองในขั้นตอนการสร้างลายมือชื่อดิจิทัล'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'RSA and ECC rely on computational hardness (factoring and discrete logarithms). Given sufficient computational power—such as a fault-tolerant quantum computer running Shor\'s algorithm—they are broken in polynomial time.',
    explanationTh: 'RSA และ ECC อาศัยความยากในการคำนวณ (การแยกตัวประกอบและการคำนวณลอการิทึมแบบไม่ต่อเนื่อง) หากมีพลังการคำนวณเพียงพอ เช่น คอมพิวเตอร์ควอนตัมที่รันอัลกอริทึมของ Shor ก็จะสามารถถอดรหัสได้ในเวลาพหุนาม'
  },
  {
    id: 'setB-05',
    setId: 'set-b',
    topicId: 'cryptography-otp',
    topicNameEn: 'Cryptography & One-Time Pad',
    topicNameTh: 'วิทยาการรหัสลับและ One-Time Pad',
    difficulty: 'Beginner',
    questionEn: 'If Alice wishes to encrypt the 4-bit message M = 1010 using OTP key K = 1100, what is the resulting ciphertext C?',
    questionTh: 'หาก Alice ต้องการเข้ารหัสข้อความ 4 บิต M = 1010 โดยใช้กุญแจ OTP K = 1100 ข้อความไซเฟอร์เท็กซ์ C ที่ได้คือข้อใด?',
    optionsEn: ['0110', '1110', '0010', '1001'],
    optionsTh: ['0110', '1110', '0010', '1001'],
    correctAnswerIndex: 0,
    explanationEn: 'Bitwise XOR calculation: 1⊕1=0, 0⊕1=1, 1⊕0=1, 0⊕0=0. The resulting ciphertext is 0110.',
    explanationTh: 'คำนวณ XOR ทีละบิต: 1⊕1=0, 0⊕1=1, 1⊕0=1, 0⊕0=0 ได้ผลลัพธ์ไซเฟอร์เท็กซ์คือ 0110'
  },
  {
    id: 'setB-06',
    setId: 'set-b',
    topicId: 'cryptography-otp',
    topicNameEn: 'Cryptography & One-Time Pad',
    topicNameTh: 'วิทยาการรหัสลับและ One-Time Pad',
    difficulty: 'Advanced',
    questionEn: 'What is the Shannon entropy H(X) of a truly random binary variable that produces 0 and 1 with equal probability (p = 0.5)?',
    questionTh: 'ค่าเอนโทรปีของแชนนอน H(X) ของตัวแปรสุ่มฐานสองที่มีโอกาสเกิด 0 และ 1 เท่ากัน (p = 0.5) มีค่าเท่ากับเท่าใด?',
    optionsEn: [
      '1.0 bit per symbol (maximum uncertainty)',
      '0.0 bits per symbol (complete certainty)',
      '0.5 bits per symbol',
      'Infinity'
    ],
    optionsTh: [
      '1.0 บิตต่อสัญลักษณ์ (ความไม่แน่นอนสูงสุด)',
      '0.0 บิตต่อสัญลักษณ์ (มีความแน่นอนสมบูรณ์)',
      '0.5 บิตต่อสัญลักษณ์',
      'อนันต์'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Shannon entropy H(X) = - Σ p(x) log2(p(x)) = - (0.5 log2(0.5) + 0.5 log2(0.5)) = - (-0.5 - 0.5) = 1.0 bit. A uniform binary distribution provides maximum entropy.',
    explanationTh: 'เอนโทรปีของแชนนอนคำนวณจาก H(X) = - Σ p(x) log2(p(x)) = - (0.5×(-1) + 0.5×(-1)) = 1.0 บิต ซึ่งเป็นค่าความไม่แน่นอนสูงสุดที่กุญแจสุ่มทางวิทยาการรหัสลับต้องการ'
  },

  // Topic 3: Quantum Fundamentals (4)
  {
    id: 'setB-07',
    setId: 'set-b',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Intermediate',
    questionEn: 'How does the Heisenberg Uncertainty Principle manifest in conjugate observables such as photon polarization bases in BB84?',
    questionTh: 'หลักความไม่แน่นอนของไฮเซนเบิร์ก (Heisenberg Uncertainty Principle) ปรากฏให้เห็นในคู่ตัวสังเกตการณ์สังยุค เช่น ฐานโพลาไรเซชันใน BB84 อย่างไร?',
    optionsEn: [
      'Measuring a photon along one basis completely randomizes its state along the conjugate basis',
      'Detecting a photon increases its velocity beyond the speed of light in vacuum',
      'Both polarization bases can be measured simultaneously with 100% precision using splitters',
      'Optical photons decay into electrons whenever an uncertainty measurement is initiated'
    ],
    optionsTh: [
      'การวัดค่าโฟตอนตามแนวฐานหนึ่งจะทำให้สถานะในฐานสังยุคกลายเป็นค่าสุ่มอย่างสมบูรณ์',
      'การตรวจจับโฟตอนจะเพิ่มความเร็วของมันให้เกินกว่าความเร็วแสงในสุญญากาศ',
      'ฐานโพลาไรเซชันทั้งสองสามารถวัดได้พร้อมกันด้วยความแม่นยำ 100% โดยใช้ตัวแยกลำแสง',
      'โฟตอนจะสลายตัวกลายเป็นอิเล็กตรอนเมื่อใดก็ตามที่มีการวัดค่าความไม่แน่นอน'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'In BB84, rectilinear (+) and diagonal (×) bases represent conjugate quantum observables. Gaining certainty about one basis destroys all prior information about the conjugate basis, making eavesdropping detectable.',
    explanationTh: 'ใน BB84 ฐานแนวตั้งฉาก (+) และฐานแนวทะแยง (×) ทำหน้าที่เป็นตัวสังเกตการณ์สังยุค การได้รับความแน่นอนในฐานหนึ่งจะทำลายข้อมูลของฐานคู่สังยุคจนหมดสิ้น ทำให้การดักฟังถูกตรวจจับได้'
  },
  {
    id: 'setB-08',
    setId: 'set-b',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Intermediate',
    questionEn: 'On the geometrical Bloch Sphere representation of a single qubit, where are orthogonal states located relative to each other?',
    questionTh: 'บนทรงกลมบลอค (Bloch Sphere) ที่ใช้แสดงสถานะของคิวบิตเดี่ยว สถานะที่ตั้งฉากกันทางควอนตัม (Orthogonal States) จะอยู่ ณ ตำแหน่งใดเมื่อเทียบกัน?',
    optionsEn: [
      'At antipodal points directly opposite each other (180° apart on the sphere)',
      'At 90° right angles on the equator',
      'Both located at the exact north pole |0⟩',
      'At the center origin point of the sphere'
    ],
    optionsTh: [
      'อยู่ที่จุดตรงข้ามกันพอดี (Antipodal points ทำมุม 180° บนทรงกลม)',
      'ทำมุมฉาก 90° บนเส้นศูนย์สูตรของทรงกลม',
      'อยู่ที่ตำแหน่งขั้วเหนือ |0⟩ ทั้งสองสถานะ',
      'อยู่ที่จุดศูนย์กลางภายในทรงกลม'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'On the Bloch sphere, orthogonal states |0⟩ and |1⟩ (which have an inner product ⟨0|1⟩ = 0) are located at antipodal points (north and south poles, separated by π radians or 180°).',
    explanationTh: 'บนทรงกลมบลอค สถานะที่ตั้งฉากกันทางควอนตัม เช่น |0⟩ และ |1⟩ (⟨0|1⟩ = 0) จะอยู่ตรงข้ามกัน 180° ในเชิงเรขาคณิต (เช่น ขั้วเหนือกับขั้วใต้ หรือแกน +X กับ -X)'
  },
  {
    id: 'setB-09',
    setId: 'set-b',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Beginner',
    questionEn: 'What is a Single-Photon Avalanche Diode (SPAD) primarily used for in a quantum key distribution receiver?',
    questionTh: 'ไดโอดหิมะถล่มตรวจจับโฟตอนเดี่ยว (SPAD) ถูกใช้งานเพื่อวัตถุประสงค์หลักใดในสถานีรับสัญญาณ QKD?',
    optionsEn: [
      'To register individual photon arrivals by generating an avalanche electrical current pulse',
      'To amplify laser pulses into multi-photon classical beams',
      'To convert electrical direct current into optical fiber glass',
      'To physically prevent Eve from cutting the submarine cables'
    ],
    optionsTh: [
      'เพื่อบันทึกการมาถึงของโฟตอนแต่ละตัวโดยการสร้างพัลส์กระแสไฟฟ้าแบบหิมะถล่ม (Avalanche)',
      'เพื่อขยายพัลส์เลเซอร์ให้กลายเป็นลำแสงคลาสสิกที่มีโฟตอนจำนวนมาก',
      'เพื่อแปลงกระแสไฟฟ้าตรงให้กลายเป็นเส้นใยแก้วนำแสง',
      'เพื่อป้องกันไม่ให้ Eve ตัดสายเคเบิลใต้น้ำในทางกายภาพ'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'A SPAD operates biased above its breakdown voltage (Geiger mode), such that absorption of a single photon triggers an avalanche breakdown current, registering a discrete macroscopic detection event.',
    explanationTh: 'SPAD ทำงานที่แรงดันไบแอสสูงกว่าแรงดันพังทลาย (Geiger mode) เมื่อโฟตอนเดี่ยวตกกระทบจะกระตุ้นให้เกิดกระแสไฟฟ้าไหลแบบหิมะถล่ม ทำให้ระบบตรวจจับสัญญาณได้แม้มีโฟตอนเพียงตัวเดียว'
  },
  {
    id: 'setB-10',
    setId: 'set-b',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Advanced',
    questionEn: 'Why can an eavesdropper not determine an unknown photon polarization state by measuring it using a single beam splitter?',
    questionTh: 'เหตุใดผู้ดักฟังจึงไม่สามารถระบุสถานะโพลาไรเซชันของโฟตอนเดี่ยวที่ไม่รู้จักได้ด้วยการวัดผ่านตัวแยกลำแสงเพียงตัวเดียว?',
    optionsEn: [
      'A single measurement yields only one classical bit and destroys the photon, providing insufficient statistics to reconstruct the superposition amplitude',
      'The beam splitter converts linear polarization into thermal heat instantly',
      'Single photons reflect only in the backwards direction when monitored',
      'Beam splitters violate energy conservation during quantum detection'
    ],
    optionsTh: [
      'การวัดครั้งเดียวให้ผลลัพธ์เพียง 1 บิตและทำลายโฟตอนไป ทำให้ไม่มีข้อมูลทางสถิติเพียงพอที่จะสร้างแอมพลิจูดเดิมขึ้นมาใหม่',
      'ตัวแยกลำแสงจะแปลงโพลาไรเซชันเชิงเส้นเป็นพลังงานความร้อนในทันที',
      'โฟตอนเดี่ยวจะสะท้อนกลับไปในทิศทางตรงกันข้ามเสมอเมื่อถูกเฝ้าดู',
      'ตัวแยกลำแสงฝ่าฝืนกฎการอนุรักษ์พลังงานในระหว่างการตรวจจับทางควอนตัม'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Quantum state tomography requires measuring a large ensemble of identically prepared states. For a single flying photon, Eve gets only one binary outcome, which collapses the state and leaves the original amplitudes undetermined.',
    explanationTh: 'การระบุสถานะควอนตัมต้องอาศัยการวัดโฟตอนจำนวนมากที่เตรียมในสถานะเดียวกัน แต่สำหรับโฟตอนเดี่ยวที่กำลังเดินทาง Eve จะได้ผลลัพธ์เพียง 1 บิต และโฟตอนจะยุบตัวลง ทำให้ไม่สามารถรู้สถานะเดิมได้'
  },

  // Topic 4: Photon & Polarization (3)
  {
    id: 'setB-11',
    setId: 'set-b',
    topicId: 'photon-polarization',
    topicNameEn: 'Photon & Polarization',
    topicNameTh: 'โฟตอนและโพลาไรเซชัน',
    difficulty: 'Beginner',
    questionEn: 'In the BB84 Diagonal (×) basis, which polarization angles represent digital bit 0 and bit 1?',
    questionTh: 'ในฐานแนวทะแยง (×) ของ BB84 มุมโพลาไรเซชันใดแทนบิต 0 และบิต 1?',
    optionsEn: [
      'Bit 0 = 45° (Diagonal |D⟩), Bit 1 = 135° (Anti-diagonal |A⟩)',
      'Bit 0 = 0° (Horizontal |H⟩), Bit 1 = 90° (Vertical |V⟩)',
      'Bit 0 = 30°, Bit 1 = 60°',
      'Bit 0 = 90°, Bit 1 = 270°'
    ],
    optionsTh: [
      'บิต 0 = 45° (แนวทะแยง |D⟩), บิต 1 = 135° (แนวทะแยงมุมกลับ |A⟩)',
      'บิต 0 = 0° (แนวนอน |H⟩), บิต 1 = 90° (แนวตั้ง |V⟩)',
      'บิต 0 = 30°, บิต 1 = 60°',
      'บิต 0 = 90°, บิต 1 = 270°'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'The Diagonal (×) basis is rotated by 45° relative to the rectilinear frame, using 45° for bit 0 and 135° for bit 1.',
    explanationTh: 'ฐานแนวทะแยง (×) หมุนทำมุม 45° เทียบกับฐานแนวตั้งฉาก โดยใช้มุม 45° แทนบิต 0 และมุม 135° แทนบิต 1'
  },
  {
    id: 'setB-12',
    setId: 'set-b',
    topicId: 'photon-polarization',
    topicNameEn: 'Photon & Polarization',
    topicNameTh: 'โฟตอนและโพลาไรเซชัน',
    difficulty: 'Intermediate',
    questionEn: 'What is a Polarizing Beam Splitter (PBS)?',
    questionTh: 'ตัวแยกลำแสงตามโพลาไรเซชัน (Polarizing Beam Splitter - PBS) คืออุปกรณ์ใด?',
    optionsEn: [
      'An optical component that transmits one linear polarization (e.g. Horizontal) while reflecting the orthogonal linear polarization (Vertical)',
      'A laser source that creates multiple identical cloned photons',
      'An electronic filter that blocks all photons regardless of polarization',
      'A fiber cable that amplifies quantum coherence without noise'
    ],
    optionsTh: [
      'อุปกรณ์ทางแสงที่ส่งผ่านโพลาไรเซชันเชิงเส้นหนึ่ง (เช่น แนวนอน) และสะท้อนโพลาไรเซชันที่ตั้งฉากกัน (แนวตั้ง) ออกไปอีกทาง',
      'แหล่งกำเนิดเลเซอร์ที่สร้างโฟตอนโคลนที่เหมือนกันจำนวนมาก',
      'ตัวกรองทางอิเล็กทรอนิกส์ที่ปิดกั้นโฟตอนทั้งหมดโดยไม่คำนึงถึงโพลาไรเซชัน',
      'สายใยแก้วที่ขยายความสอดคล้องทางควอนตัมโดยปราศจากสัญญาณรบกวน'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'A PBS separates incoming photons along orthogonal polarization axes (e.g. transmitting H and reflecting V), directing them toward separate single-photon detectors.',
    explanationTh: 'PBS จะแยกโฟตอนตามแนวแกนโพลาไรเซชันที่ตั้งฉากกัน เช่น ให้แสงแนวนอน (H) เดินทางผ่านไปตรงๆ และสะท้อนแสงแนวตั้ง (V) ออกทางด้านข้างไปยังตัวตรวจจับคนละตัว'
  },
  {
    id: 'setB-13',
    setId: 'set-b',
    topicId: 'photon-polarization',
    topicNameEn: 'Photon & Polarization',
    topicNameTh: 'โฟตอนและโพลาไรเซชัน',
    difficulty: 'Advanced',
    questionEn: 'If Alice prepares a photon in the Vertical state |1⟩ = 90° and Bob measures it in the Diagonal (×) basis, what are Bob\'s possible measurement outcomes?',
    questionTh: 'หาก Alice เตรียมโฟตอนในสถานะแนวตั้ง |1⟩ = 90° และ Bob นำไปวัดในฐานแนวทะแยง (×) ผลลัพธ์การวัดของ Bob จะเป็นอย่างไร?',
    optionsEn: [
      'Equal 50% probability of obtaining bit 0 (45°) and 50% probability of obtaining bit 1 (135°)',
      '100% deterministic probability of obtaining bit 1 (135°)',
      '100% deterministic probability of obtaining bit 0 (45°)',
      'The photon is absorbed without producing any detector click'
    ],
    optionsTh: [
      'มีโอกาส 50% เท่ากันที่จะได้บิต 0 (45°) หรือบิต 1 (135°)',
      'ได้บิต 1 (135°) อย่างแน่นอน 100%',
      'ได้บิต 0 (45°) อย่างแน่นอน 100%',
      'โฟตอนจะถูกดูดกลืนไปโดยไม่เกิดสัญญาณตรวจจับใดๆ บนเครื่องตรวจวัด'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'In terms of the diagonal basis, |1⟩ = (1/√2)|D⟩ - (1/√2)|A⟩. Measuring along the diagonal basis gives P(D) = |-1/√2|² = 0.5 and P(A) = |1/√2|² = 0.5, creating a purely random measurement.',
    explanationTh: 'สถานะแนวตั้ง |1⟩ สามารถเขียนกระจายในฐานทะแยงได้เป็น (1/√2)|D⟩ - (1/√2)|A⟩ ดังนั้นเมื่อวัดในฐานทะแยง โอกาสที่จะได้สถานะ |D⟩ หรือ |A⟩ จึงเท่ากันที่ 50%'
  },

  // Topic 5: BB84 Protocol (4)
  {
    id: 'setB-14',
    setId: 'set-b',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Beginner',
    questionEn: 'In BB84, which communication channel requires quantum properties, and which channel is purely classical?',
    questionTh: 'ในโพรโทคอล BB84 ช่องทางการสื่อสารใดที่ต้องใช้คุณสมบัติทางควอนตัม และช่องทางใดเป็นช่องทางแบบคลาสสิก?',
    optionsEn: [
      'The quantum channel transmits single polarized photons; the classical channel exchanges basis announcements and error correction data',
      'Both channels must be quantum optical fibers chilled to cryogenic temperatures',
      'The classical channel transmits flying qubits; the quantum channel transmits encrypted passwords',
      'Neither channel requires optical communication equipment'
    ],
    optionsTh: [
      'ช่องทางควอนตัมใช้ส่งโฟตอนเดี่ยวที่มีโพลาไรเซชัน ส่วนช่องทางคลาสสิกใช้แลกเปลี่ยนฐานวัดค่าและข้อมูลแก้ไขข้อผิดพลาด',
      'ทั้งสองช่องทางต้องเป็นสายใยแก้วควอนตัมที่หล่อเย็นด้วยอุณหภูมิเยือกแข็งยิ่งยวด',
      'ช่องทางคลาสสิกใช้ส่งคิวบิต ส่วนช่องทางควอนตัมใช้ส่งรหัสผ่านที่เข้ารหัสแล้ว',
      'ไม่มีช่องทางใดที่จำเป็นต้องใช้อุปกรณ์การสื่อสารทางแสง'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'BB84 requires two channels: an optical quantum channel for flying single photons, and an authenticated public classical channel (e.g. standard Internet or fiber) for reconciliation.',
    explanationTh: 'BB84 ต้องใช้สองช่องทางควบคู่กัน คือ ช่องทางควอนตัมสำหรับส่งโฟตอนเดี่ยว และช่องทางคลาสสิกสาธารณะที่มีการยืนยันตัวตนสำหรับแลกเปลี่ยนข้อมูลฐานและการแก้ไขข้อผิดพลาด'
  },
  {
    id: 'setB-15',
    setId: 'set-b',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Intermediate',
    questionEn: 'What is the role of an authenticated public classical channel in the BB84 protocol?',
    questionTh: 'ช่องทางคลาสสิกสาธารณะที่มีการยืนยันตัวตน (Authenticated Classical Channel) มีบทบาทสำคัญอย่างไรในโพรโทคอล BB84?',
    optionsEn: [
      'It prevents an active Man-In-The-Middle attacker from impersonating Alice or Bob during sifting and parameter estimation',
      'It allows Alice to remotely disable Eve\'s measurement detectors',
      'It converts photon polarization angles into classical Morse code',
      'It re-emits lost photons using optical quantum repeaters'
    ],
    optionsTh: [
      'ป้องกันไม่ให้ผู้โจมตีแบบ Man-In-The-Middle ปลอมแปลงตัวตนเป็น Alice หรือ Bob ในระหว่างการร่อนบิตและการประเมินพารามิเตอร์',
      'ช่วยให้ Alice สามารถสั่งปิดเครื่องตรวจจับของ Eve ได้จากระยะไกล',
      'แปลงมุมโพลาไรเซชันของโฟตอนให้กลายเป็นรหัสมอร์สแบบคลาสสิก',
      'ช่วยส่งโฟตอนที่สูญหายกลับไปใหม่โดยใช้อุปกรณ์ทวนสัญญาณควอนตัม'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Without authentication on the classical channel, an adversary could execute a Man-In-The-Middle attack, establishing separate keys with Alice and Bob. Authentication guarantees identity integrity.',
    explanationTh: 'หากช่องทางคลาสสิกไม่มีการยืนยันตัวตน ผู้โจมตีสามารถทำ Man-In-The-Middle โดยแกล้งทำเป็น Bob หลอก Alice และทำเป็น Alice หลอก Bob เพื่อขโมยกุญแจได้ การยืนยันตัวตนจึงป้องกันช่องโหว่นี้'
  },
  {
    id: 'setB-16',
    setId: 'set-b',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Advanced',
    questionEn: 'Why does an intercept-resend attack on a single photon inevitably leave detectable traces in the BB84 protocol?',
    questionTh: 'เหตุใดการโจมตีแบบ Intercept-resend บนโฟตอนเดี่ยวจึงทิ้งร่องรอยที่สามารถตรวจจับได้เสมอในโพรโทคอล BB84?',
    optionsEn: [
      'Because Eve cannot clone the state or measure in both bases simultaneously, wavefunction collapse alters the state when she chooses incorrectly',
      'Because single photons emit acoustic sound pulses when touched by unauthorized fiber taps',
      'Because fiber cables log the MAC address of any attached eavesdropping device',
      'Because Alice\'s transmitter receives an immediate quantum bounce reflection'
    ],
    optionsTh: [
      'เนื่องจาก Eve ไม่สามารถโคลนสถานะและไม่สามารถวัดทั้งสองฐานพร้อมกันได้ การยุบตัวของฟังก์ชันคลื่นจึงเปลี่ยนสถานะของโฟตอนเมื่อเธอเลือกฐานผิด',
      'เนื่องจากโฟตอนเดี่ยวจะส่งคลื่นเสียงออกมาเมื่อถูกแตะต้องโดยอุปกรณ์ดักฟัง',
      'เนื่องจากสายใยแก้วจะบันทึกเลข MAC Address ของอุปกรณ์ดักฟังที่เชื่อมต่อเข้ามา',
      'เนื่องจากตัวส่งของ Alice จะได้รับสัญญาณสะท้อนกลับทางควอนตัมในทันที'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Under the No-Cloning Theorem, Eve cannot copy the photon. She must measure it, guessing the basis. If her guess is wrong, the photon collapses into her basis, introducing errors that Alice and Bob detect as elevated QBER.',
    explanationTh: 'ตามทฤษฎีบทการห้ามโคลน Eve ไม่สามารถทำสำเนาโฟตอนได้ เธอจึงต้องเดาฐานเพื่อวัดค่า หากเดาผิด โฟตอนจะยุบตัวลงสู่ฐานของเธอ เมื่อ Bob นำไปวัดต่อจะเกิดข้อผิดพลาดที่สะท้อนออกมาในค่า QBER'
  },
  {
    id: 'setB-17',
    setId: 'set-b',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Intermediate',
    questionEn: 'What is the purpose of Privacy Amplification in QKD?',
    questionTh: 'วัตถุประสงค์ของการขยายความเป็นส่วนตัว (Privacy Amplification) ในระบบ QKD คืออะไร?',
    optionsEn: [
      'To shorten the sifted key using hash functions, reducing Eve\'s partial information below any negligible threshold',
      'To increase the physical volume and amplitude of the secret key audio files',
      'To encrypt the classical public channel using proprietary firewall rules',
      'To duplicate the key so multiple government agencies can share access'
    ],
    optionsTh: [
      'เพื่อย่นย่อกุญแจที่ร่อนแล้วด้วยฟังก์ชันแฮช ทำให้ข้อมูลที่ Eve อาจล่วงรู้ลดลงจนเข้าใกล้ศูนย์อย่างสมบูรณ์',
      'เพื่อเพิ่มระดับเสียงและความดังของไฟล์เสียงกุญแจลับ',
      'เพื่อเข้ารหัสช่องทางคลาสสิกสาธารณะด้วยระบบไฟร์วอลล์',
      'เพื่อทำสำเนากุญแจแจกจ่ายให้หน่วยงานรัฐหลายแห่งสามารถเข้าถึงร่วมกันได้'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Even after error correction, an eavesdropper may hold partial mutual information from channel leakage. Privacy amplification compresses the key using 2-universal hash functions, squeezing Eve\'s information exponentially close to zero.',
    explanationTh: 'แม้จะแก้ไขข้อผิดพลาดแล้ว Eve อาจยังมีข้อมูลบางส่วนจากการดักฟัง การขยายความเป็นส่วนตัวจะนำกุญแจมาผ่านฟังก์ชันแฮชสากลเพื่อลดขนาดลง บีบให้ข้อมูลที่ Eve ครอบครองลดลงจนแทบเป็นศูนย์'
  },

  // Topic 6: Sifting & QBER (3)
  {
    id: 'setB-18',
    setId: 'set-b',
    topicId: 'sifting-qber',
    topicNameEn: 'Sifting & QBER',
    topicNameTh: 'การร่อนกุญแจและอัตราความผิดพลาด QBER',
    difficulty: 'Beginner',
    questionEn: 'If Alice sends bit 1 in Rectilinear (+) basis (90°) and Bob measures in Rectilinear (+) basis, what bit does Bob measure under ideal, noiseless conditions?',
    questionTh: 'หาก Alice ส่งบิต 1 ในฐานแนวตั้งฉาก (+) (90°) และ Bob วัดด้วยฐานแนวตั้งฉาก (+) เช่นกัน ในสภาวะอุดมคติที่ไม่มีสัญญาณรบกวน Bob จะวัดได้บิตใด?',
    optionsEn: ['Bit 1 with 100% certainty', 'Bit 0 with 100% certainty', 'A random 50/50 mix of 0 and 1', 'No bit is detected'],
    optionsTh: ['บิต 1 ด้วยความแน่นอน 100%', 'บิต 0 ด้วยความแน่นอน 100%', 'ค่าสุ่ม 50/50 ระหว่าง 0 กับ 1', 'ไม่สามารถตรวจพบบิตใดๆ ได้'],
    correctAnswerIndex: 0,
    explanationEn: 'When Alice and Bob select the same basis (+ and +) and the channel has zero noise and no Eve, measurement is completely deterministic: Bob receives exactly what Alice encoded (bit 1).',
    explanationTh: 'เมื่อ Alice และ Bob เลือกฐานตรงกัน (+ กับ +) และไม่มีสัญญาณรบกวนหรือการดักฟัง ผลการวัดจะเป็นแบบกำหนดแน่นอน 100% คือ Bob จะตรวจจับได้บิต 1 เสมอ'
  },
  {
    id: 'setB-19',
    setId: 'set-b',
    topicId: 'sifting-qber',
    topicNameEn: 'Sifting & QBER',
    topicNameTh: 'การร่อนกุญแจและอัตราความผิดพลาด QBER',
    difficulty: 'Intermediate',
    questionEn: 'If a QKD test transmission yields a measured QBER of 3.2%, what action should Alice and Bob take according to BB84 security standards?',
    questionTh: 'หากการทดสอบส่งกุญแจในระบบ QKD วัดค่า QBER ได้ 3.2% Alice และ Bob ควรดำเนินการอย่างไรตามมาตรฐานความปลอดภัย BB84?',
    optionsEn: [
      'Proceed with Error Correction and Privacy Amplification, because 3.2% is well below the 11.0% threshold',
      'Abort the transmission immediately because any error greater than 0% indicates Eve',
      'Restart the laser generator at double the electrical voltage',
      'Publish the entire secret key in an open academic journal'
    ],
    optionsTh: [
      'ดำเนินการแก้ไขข้อผิดพลาดและการขยายความเป็นส่วนตัวต่อไป เนื่องจาก 3.2% ต่ำกว่าเกณฑ์ความปลอดภัย 11.0%',
      'ยกเลิกการส่งกุญแจทันทีเนื่องจากข้อผิดพลาดที่มากกว่า 0% แสดงว่ามี Eve อยู่เสมอ',
      'รีสตาร์ทเครื่องกำเนิดเลเซอร์ใหม่โดยเพิ่มแรงดันไฟฟ้าเป็นสองเท่า',
      'นำกุญแจลับทั้งหมดไปเผยแพร่ในวารสารวิชาการแบบเปิด'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Real optical fibers always exhibit baseline physical noise (detector dark counts, birefringence, thermal fluctuations) typically causing 1–4% QBER. Because 3.2% ≤ 11.0%, privacy amplification can distill a secure key.',
    explanationTh: 'ในสายใยแก้วจริงจะมีสัญญาณรบกวนพื้นฐานตามธรรมชาติ (เช่น Dark count, การสั่นไหวของแสง) ซึ่งมักทำให้เกิด QBER 1–4% เนื่องจาก 3.2% ยังต่ำกว่าเกณฑ์ 11.0% จึงสามารถแก้ไขข้อผิดพลาดและสกัดกุญแจต่อได้'
  },
  {
    id: 'setB-20',
    setId: 'set-b',
    topicId: 'sifting-qber',
    topicNameEn: 'Sifting & QBER',
    topicNameTh: 'การร่อนกุญแจและอัตราความผิดพลาด QBER',
    difficulty: 'Advanced',
    questionEn: 'How is the raw quantum key converted into the final secure key length L during privacy amplification as a function of QBER e?',
    questionTh: 'ในการขยายความเป็นส่วนตัว ความยาวกุญแจลับสุดท้าย L ถูกลดทอนลงจากความยาวกุญแจที่ร่อนแล้ว n ตามอัตราความผิดพลาด QBER (e) ด้วยฟังก์ชันใด?',
    optionsEn: [
      'L ≈ n · [1 - 2 · h2(e)], where h2 is the binary entropy function',
      'L = n · (1 + e)',
      'L = n / e²',
      'L = log2(n · e)'
    ],
    optionsTh: [
      'L ≈ n · [1 - 2 · h2(e)] โดยที่ h2 คือฟังก์ชันไบนารีเอนโทรปี',
      'L = n · (1 + e)',
      'L = n / e²',
      'L = log2(n · e)'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'According to the asymptotic key rate formula, asymptotic secret fraction r = 1 - 2·h2(e) where h2(e) = -e log2(e) - (1-e) log2(1-e). When e reaches ~11.0%, h2(e) reaches ~0.5, causing 1 - 2(0.5) = 0, yielding zero secure key.',
    explanationTh: 'ตามสูตรอัตรากุญแจปลอดภัยเชิงเส้นกำกับ r = 1 - 2·h2(e) โดย h2 คือฟังก์ชันเอนโทรปีของความผิดพลาด เมื่อ e แตะ 11.0% ค่า h2(e) จะอยู่ที่ประมาณ 0.5 ส่งผลให้ 1 - 2(0.5) = 0 คือผลผลิตกุญแจลับลดลงเหลือศูนย์'
  },
];

// ==========================================
// SET C (20 Questions)
// ==========================================
export const EXAM_SET_C: ExamQuestion[] = [
  // Topic 1: Classical Communication & Binary (3)
  {
    id: 'setC-01',
    setId: 'set-c',
    topicId: 'classical-binary',
    topicNameEn: 'Classical Communication & Binary',
    topicNameTh: 'การสื่อสารแบบดั้งเดิมและระบบเลขฐานสอง',
    difficulty: 'Beginner',
    questionEn: 'Which optical component is commonly used in classical fiber networks to split an optical signal into two separate fiber strands?',
    questionTh: 'อุปกรณ์ทางแสงชนิดใดที่นิยมใช้ในเครือข่ายสายใยแก้วแบบดั้งเดิมเพื่อแยกสัญญาณแสงออกเป็นสองเส้นทาง?',
    optionsEn: [
      'Fused Biconical Taper (FBT) Optical Beam Splitter / Coupler',
      'Quantum Teleportation Transceiver',
      'Cryogenic Superconducting Magnet',
      'Direct Current Rectifier'
    ],
    optionsTh: [
      'ตัวแยกสัญญาณแสง / คัปเปลอร์ (Fused Optical Beam Splitter / Coupler)',
      'เครื่องรับส่งการเทเลพอร์ตควอนตัม',
      'แม่เหล็กตัวนำยิ่งยวดอุณหภูมิต่ำยิ่งยวด',
      'วงจรเรียงกระแสไฟฟ้ากระแสตรง'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'An optical coupler/beam splitter divides an incoming optical beam by splitting power into two output fibers (e.g., 90/10 or 50/50 ratio), which allows classical optical wiretapping.',
    explanationTh: 'ตัวแยกสัญญาณแสง (Beam Splitter/Coupler) ทำหน้าที่แบ่งกำลังแสงของลำแสงนำเข้าออกไปยังสายใยแก้วสองเส้นทาง (เช่น อัตราส่วน 90/10 หรือ 50/50) ซึ่งเป็นช่องทางที่ผู้ดักฟังใช้ดักขโมยสัญญาณแสงแบบดั้งเดิม'
  },
  {
    id: 'setC-02',
    setId: 'set-c',
    topicId: 'classical-binary',
    topicNameEn: 'Classical Communication & Binary',
    topicNameTh: 'การสื่อสารแบบดั้งเดิมและระบบเลขฐานสอง',
    difficulty: 'Intermediate',
    questionEn: 'In ASCII binary encoding, the character "Q" is represented by binary 01010001. How many bits are set to 1 (its Hamming weight)?',
    questionTh: 'ในการเข้ารหัส ASCII ตัวอักษร "Q" แทนด้วยเลขฐานสอง 01010001 มีจำนวนบิตที่เป็น 1 (Hamming Weight) ทั้งหมดกี่บิต?',
    optionsEn: ['3 bits', '4 bits', '5 bits', '2 bits'],
    optionsTh: ['3 บิต', '4 บิต', '5 บิต', '2 บิต'],
    correctAnswerIndex: 0,
    explanationEn: 'Looking at binary 01010001: the 1s are at positions 1, 3, and 7 (indexing from left: 0, 1, 0, 1, 0, 0, 0, 1). Total count of 1s is 3.',
    explanationTh: 'นับจำนวนบิตที่มีค่าเป็น 1 ในสายอักขระ 01010001: มีบิต 1 ทั้งหมด 3 ตำแหน่ง (ตำแหน่งที่สอง สี่ และแปด) ดังนั้น Hamming Weight จึงเท่ากับ 3'
  },
  {
    id: 'setC-03',
    setId: 'set-c',
    topicId: 'classical-binary',
    topicNameEn: 'Classical Communication & Binary',
    topicNameTh: 'การสื่อสารแบบดั้งเดิมและระบบเลขฐานสอง',
    difficulty: 'Advanced',
    questionEn: 'Why do optical amplifiers like Erbium-Doped Fiber Amplifiers (EDFAs) successfully amplify classical light pulses but fail to amplify single-photon quantum signals in BB84?',
    questionTh: 'เหตุใดอุปกรณ์ขยายสัญญาณแสง เช่น EDFA จึงสามารถขยายพัลส์แสงแบบดั้งเดิมได้สำเร็จ แต่ไม่สามารถนำมาขยายสัญญาณโฟตอนเดี่ยวใน BB84 ได้?',
    optionsEn: [
      'Amplification involves spontaneous emission noise and measurement collapse, violating the No-Cloning Theorem and destroying quantum state coherence',
      'EDFAs operate only at microwave frequencies instead of 1550 nm',
      'Erbium atoms absorb single photons and convert them into electric voltage',
      'Optical fiber becomes opaque whenever an EDFA is powered on'
    ],
    optionsTh: [
      'กระบวนการขยายสัญญาณก่อให้เกิดการแผ่รังสีแบบเกิดขึ้นเอง (ASE Noise) และการยุบตัวของสถานะ ซึ่งขัดต่อทฤษฎีบทห้ามโคลนและทำลายความสอดคล้องทางควอนตัม',
      'EDFA ทำงานเฉพาะที่ความถี่ไมโครเวฟเท่านั้น ไม่สามารถทำงานที่ 1550 nm ได้',
      'อะตอมของเออร์เบียมจะดูดกลืนโฟตอนเดี่ยวและแปลงเป็นแรงดันไฟฟ้าทั้งหมด',
      'สายใยแก้วนำแสงจะทึบแสงในทันทีที่เปิดใช้งาน EDFA'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Optical amplifiers rely on stimulated emission, which is always accompanied by Amplified Spontaneous Emission (ASE) noise. Furthermore, replicating an unknown quantum state violates the No-Cloning Theorem, introducing fatal phase and polarization noise.',
    explanationTh: 'การขยายสัญญาณแสงอาศัยการปล่อยแสงแบบเหนี่ยวนำซึ่งจะมีสัญญาณรบกวน ASE เกิดขึ้นควบคู่กันเสมอ นอกจากนี้การทำสำเนาสถานะควอนตัมที่ไม่รู้จักยังขัดต่อทฤษฎีบท No-Cloning ทำให้ข้อมูลโพลาไรเซชันเดิมถูกทำลาย'
  },

  // Topic 2: Cryptography & OTP (3)
  {
    id: 'setC-04',
    setId: 'set-c',
    topicId: 'cryptography-otp',
    topicNameEn: 'Cryptography & One-Time Pad',
    topicNameTh: 'วิทยาการรหัสลับและ One-Time Pad',
    difficulty: 'Intermediate',
    questionEn: 'Who invented the One-Time Pad cipher, and in what patent was it first described?',
    questionTh: 'ใครเป็นผู้คิดค้นรหัสลับ One-Time Pad และได้รับการจดสิทธิบัตรครั้งแรกในชื่อของใคร?',
    optionsEn: [
      'Gilbert Vernam in 1917 (and Joseph Mauborgne who recognized the need for random keys)',
      'Alan Turing in 1940 at Bletchley Park',
      'Julius Caesar in 44 BC',
      'Whitfield Diffie and Martin Hellman in 1976'
    ],
    optionsTh: [
      'Gilbert Vernam ในปี 1917 (และ Joseph Mauborgne ผู้เสนอว่าต้องใช้กุญแจสุ่มแท้)',
      'Alan Turing ในปี 1940 ที่ Bletchley Park',
      'Julius Caesar เมื่อ 44 ปีก่อนคริสตกาล',
      'Whitfield Diffie และ Martin Hellman ในปี 1976'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Gilbert Vernam patented the XOR telegraph cipher in 1917 (US Patent 1,310,719). Army officer Joseph Mauborgne shortly thereafter realized that using an unrepeated random key tape yielded unbreakable secrecy.',
    explanationTh: 'Gilbert Vernam จดสิทธิบัตรรหัสโทรเลขแบบ XOR ในปี 1917 ต่อมานายทหาร Joseph Mauborgne ได้เสนอให้ใช้แถบกุญแจที่สุ่มอย่างแท้จริงและไม่นำมาใช้ซ้ำ ซึ่งต่อมารู้จักกันในชื่อ Vernam Cipher หรือ One-Time Pad'
  },
  {
    id: 'setC-05',
    setId: 'set-c',
    topicId: 'cryptography-otp',
    topicNameEn: 'Cryptography & One-Time Pad',
    topicNameTh: 'วิทยาการรหัสลับและ One-Time Pad',
    difficulty: 'Intermediate',
    questionEn: 'If an eavesdropper possesses infinite computational power, can she brute-force decrypt a message protected with a true One-Time Pad?',
    questionTh: 'หากผู้ดักฟังมีพลังการประมวลผลสูงเป็นอนันต์ (Infinite Computing Power) เธอจะสามารถใช้การ Brute-force ถอดรหัสข้อความที่เข้ารหัสด้วย One-Time Pad แท้ได้หรือไม่?',
    optionsEn: [
      'No, because trying all keys produces every possible plaintext of that length with equal mathematical probability',
      'Yes, infinite computing power can reverse any XOR operation in zero nanoseconds',
      'Yes, provided she knows the brand of the computer that ran the algorithm',
      'No, because One-Time Pad uses asymmetric prime factoring'
    ],
    optionsTh: [
      'ไม่ได้ เพราะการลองทุกกุญแจที่เป็นไปได้จะให้ข้อความที่เป็นไปได้ทั้งหมดที่มีความยาวเท่ากันด้วยความน่าจะเป็นเท่ากันทุกข้อความ',
      'ได้ เพราะพลังการคำนวณระดับอนันต์สามารถย้อนกลับการคำนวณ XOR ได้ในเวลาศูนย์วินาที',
      'ได้ หากเธอทราบยี่ห้อของคอมพิวเตอร์ที่ใช้ประมวลผลอัลกอริทึม',
      'ไม่ได้ เพราะ One-Time Pad ใช้วิธีการแยกตัวประกอบจำนวนเฉพาะแบบอสมมาตร'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'OTP possesses information-theoretic security. Every possible key produces a different plausible plaintext (e.g. "ATTACK" vs "RETREAT"). Without the key, the ciphertext contains literally zero Shannon information about which plaintext was sent.',
    explanationTh: 'OTP มีความปลอดภัยเชิงทฤษฎีสารสนเทศ การทดลองถอดรหัสทุกกุญแจจะให้ข้อความที่มีความหมายทุกข้อความที่เป็นไปได้เท่าๆ กัน (เช่น "บุกโจมตี" หรือ "ถอยทัพ") ผู้ดักฟังจึงไม่มีทางรู้ได้เลยว่าข้อความจริงคือข้อความใด'
  },
  {
    id: 'setC-06',
    setId: 'set-c',
    topicId: 'cryptography-otp',
    topicNameEn: 'Cryptography & One-Time Pad',
    topicNameTh: 'วิทยาการรหัสลับและ One-Time Pad',
    difficulty: 'Beginner',
    questionEn: 'What is a Pseudo-Random Number Generator (PRNG) as opposed to a True Random Number Generator (TRNG)?',
    questionTh: 'ตัวสร้างเลขสุ่มเทียม (PRNG) แตกต่างจากตัวสร้างเลขสุ่มแท้ (TRNG) อย่างไร?',
    optionsEn: [
      'A PRNG uses a deterministic mathematical algorithm starting from a seed, whereas a TRNG measures non-deterministic physical entropy',
      'A PRNG generates binary numbers while a TRNG generates decimal floating points',
      'A PRNG requires cryogenic temperatures while a TRNG runs on smartcards',
      'There is no mathematical or operational difference between PRNG and TRNG'
    ],
    optionsTh: [
      'PRNG ใช้อัลกอริทึมคณิตศาสตร์ที่ให้ผลลัพธ์แน่นอนตามค่าตั้งต้น (Seed) ส่วน TRNG วัดค่าเอนโทรปีทางกายภาพที่คาดเดาไม่ได้',
      'PRNG สร้างเฉพาะเลขฐานสอง ส่วน TRNG สร้างเฉพาะเลขทศนิยม',
      'PRNG ต้องใช้อุณหภูมิเย็นจัดยิ่งยวด ส่วน TRNG ทำงานบนสมาร์ตการ์ดทั่วไป',
      'ไม่มีความแตกต่างทางคณิตศาสตร์หรือการทำงานระหว่าง PRNG และ TRNG'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'PRNGs are algorithmic and deterministic; knowing the seed reveals the entire future sequence. TRNGs (like Quantum Random Number Generators - QRNGs) measure genuine physical quantum indeterminacy.',
    explanationTh: 'PRNG เป็นกระบวนการทางคณิตศาสตร์ที่หากรู้ค่า Seed ก็จะล่วงรู้ตัวเลขทั้งหมดในอนาคตได้ ส่วน TRNG (เช่น QRNG ทางควอนตัม) อาศัยการวัดปรากฏการณ์ทางฟิสิกส์ที่สุ่มอย่างแท้จริง'
  },

  // Topic 3: Quantum Fundamentals (4)
  {
    id: 'setC-07',
    setId: 'set-c',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Intermediate',
    questionEn: 'What does the term "Wavefunction Collapse" refer to in the Copenhagen interpretation of quantum mechanics?',
    questionTh: 'คำว่า "การยุบตัวของฟังก์ชันคลื่น" (Wavefunction Collapse) ตามการตีความแบบโคเปนเฮเกนหมายถึงสิ่งใด?',
    optionsEn: [
      'The instantaneous reduction of a superposition of states to a single definite eigenstate upon measurement',
      'The physical evaporation of an optical laser diode due to overheating',
      'The complete loss of internet connectivity during fiber network outages',
      'The decay of a single photon into two classical radio waves'
    ],
    optionsTh: [
      'การลดรูปของสถานะซูเปอร์โพซิชันลงสู่สถานะไอเกนเดี่ยวที่แน่นอนในทันทีที่มีการวัดค่า',
      'การระเหิดทางกายภาพของเลเซอร์ไดโอดเนื่องจากความร้อนสูงเกินไป',
      'การสูญเสียการเชื่อมต่ออินเทอร์เน็ตโดยสิ้นเชิงในระหว่างสายเคเบิลขาด',
      'การสลายตัวของโฟตอนเดี่ยวกลายเป็นคลื่นวิทยุคลาสสิกสองระลอก'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Upon measurement, the continuous Schrödinger evolution of the superposition state is interrupted; the system collapses discontinuously and probabilistically into the measured eigenstate.',
    explanationTh: 'เมื่อเกิดการวัดค่า สถานะซูเปอร์โพซิชันจะหยุดการวิวัฒนาการแบบต่อเนื่อง และยุบตัวลงสู่สถานะไอเกนเดี่ยวที่สอดคล้องกับผลลัพธ์ที่ตรวจวัดได้ในทันที'
  },
  {
    id: 'setC-08',
    setId: 'set-c',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Intermediate',
    questionEn: 'Why cannot quantum entanglement be utilized to transmit classical communication faster than light (the No-Communication Theorem)?',
    questionTh: 'เหตุใดปรากฏการณ์การพัวพันทางควอนตัม (Quantum Entanglement) จึงไม่สามารถนำมาใช้ส่งข้อมูลคลาสสิกเร็วกว่าความเร็วแสงได้ (No-Communication Theorem)?',
    optionsEn: [
      'Local measurements on an entangled state produce completely random outcomes; without a classical communication channel, no usable message is transmitted',
      'Because entangled photons travel strictly at acoustic speeds through glass',
      'Because entangled particles automatically disintegrate when moved',
      'Because the vacuum speed of light increases to infinity during entanglement'
    ],
    optionsTh: [
      'เพราะผลการวัดเฉพาะที่บนสถานะพัวพันจะให้ผลลัพธ์แบบสุ่ม หากปราศจากช่องทางคลาสสิกก็จะไม่สามารถส่งข้อความที่นำไปใช้ประโยชน์ได้',
      'เพราะโฟตอนที่พัวพันกันเดินทางด้วยความเร็วเสียงเท่านั้นในเนื้อแก้ว',
      'เพราะอนุภาคที่พัวพันกันจะสลายตัวทันทีเมื่อถูกเคลื่อนย้าย',
      'เพราะความเร็วแสงในสุญญากาศจะเพิ่มขึ้นเป็นอนันต์ในระหว่างที่มีการพัวพัน'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'The reduced density matrix of one subsystem is invariant under local operations performed on the other subsystem. Both parties observe random coin flips until classical correlation data is exchanged.',
    explanationTh: 'การวัดค่าของฝั่งหนึ่งจะเห็นผลลัพธ์เป็นค่าสุ่มล้วนๆ แม้ทั้งสองฝั่งจะมีความสัมพันธ์กัน แต่หากไม่มีช่องทางการสื่อสารแบบคลาสสิกมาเปรียบเทียบข้อมูล ก็จะไม่สามารถส่งข้อมูลหรือสื่อสารหากันได้'
  },
  {
    id: 'setC-09',
    setId: 'set-c',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Beginner',
    questionEn: 'What is a "dark count" in a single-photon detector?',
    questionTh: 'สัญญาณรบกวน "Dark Count" ในตัวตรวจจับโฟตอนเดี่ยวคืออะไร?',
    optionsEn: [
      'A false detection pulse triggered by thermal fluctuations or tunneling when no photon is actually present',
      'The number of photons absorbed by black optical tape',
      'A count of photons that travel at nighttime through optical fiber',
      'A detector error caused by turning off the electrical power'
    ],
    optionsTh: [
      'สัญญาณตรวจจับเท็จที่ถูกกระตุ้นโดยการสั่นไหวของอุณหภูมิหรือการทะลุผ่านทางกลศาสตร์ควอนตัม โดยที่ไม่มีโฟตอนจริงตกลงมา',
      'จำนวนโฟตอนที่ถูกดูดกลืนโดยเทปสีดำป้องกันแสงสะท้อน',
      'จำนวนโฟตอนที่เดินทางในเวลากลางคืนผ่านสายใยแก้วนำแสง',
      'ข้อผิดพลาดของตัวตรวจจับที่เกิดจากการปิดสวิตช์ไฟฟ้า'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Dark counts are spontaneous avalanche breakdown events in SPADs caused by thermal carrier generation rather than real photon absorption, contributing directly to baseline QBER.',
    explanationTh: 'Dark Count คือสัญญาณการนับที่เกิดขึ้นเองภายในตัวตรวจจับ SPAD โดยมีสาเหตุมาจากความร้อนหรือสัญญาณรบกวนภายในสารกึ่งตัวนำ ทั้งที่ไม่มีโฟตอนจริงมาตกกระทบ ซึ่งเป็นปัจจัยหนึ่งที่ทำให้เกิด QBER พื้นฐาน'
  },
  {
    id: 'setC-10',
    setId: 'set-c',
    topicId: 'quantum-fundamentals',
    topicNameEn: 'Quantum Fundamentals',
    topicNameTh: 'พื้นฐานฟิสิกส์ควอนตัม',
    difficulty: 'Advanced',
    questionEn: 'How does the Decoy State protocol enhance the security of practical BB84 against Photon Number Splitting (PNS) attacks?',
    questionTh: 'โพรโทคอลสถานะหลอก (Decoy State Protocol) ช่วยเสริมความปลอดภัยของ BB84 ต่อการโจมตีแบบ Photon Number Splitting (PNS) ได้อย่างไร?',
    optionsEn: [
      'Alice randomly varies the laser pulse mean photon number (intensities), allowing Alice and Bob to detect if Eve selectively taps multi-photon pulses',
      'Alice transmits decoy photons that physically blind Eve\'s detectors with laser heat',
      'Alice scrambles the classical channel with random decoy passwords',
      'Alice replaces all semiconductor lasers with continuous incandescent bulbs'
    ],
    optionsTh: [
      'Alice สุ่มปรับเปลี่ยนความเข้มเฉลี่ยของพัลส์เลเซอร์ ทำให้ Alice และ Bob ตรวจจับได้ทันทีหาก Eve เลือกดักจับเฉพาะพัลส์ที่มีหลายโฟตอน',
      'Alice ส่งโฟตอนหลอกที่มีความร้อนสูงไปทำลายเครื่องตรวจจับของ Eve ให้เสียหาย',
      'Alice สับสนช่องทางคลาสสิกด้วยการส่งรหัสผ่านหลอกแบบสุ่ม',
      'Alice แทนที่เลเซอร์ทั้งหมดด้วยหลอดไส้แบบโบราณที่ส่องสว่างต่อเนื่อง'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Practical QKD uses attenuated lasers where some pulses contain >1 photon. Eve could keep one photon and forward the other without disturbance (PNS attack). Decoy states (varying intensities) reveal Eve\'s photon-number dependent transmittance tampering.',
    explanationTh: 'แหล่งกำเนิดแสงในทางปฏิบัติเป็นเลเซอร์ลดทอนสัญญาณซึ่งบางครั้งจะมีมากกว่า 1 โฟตอน Eve อาจดักเก็บไว้ 1 ตัวแล้วส่งตัวที่เหลือไป (PNS Attack) วิธี Decoy State จะสุ่มเปลี่ยนความเข้มของแสง ทำให้ตรวจจับพฤติกรรมการดักจับแบบเลือกพัลส์ของ Eve ได้'
  },

  // Topic 4: Photon & Polarization (3)
  {
    id: 'setC-11',
    setId: 'set-c',
    topicId: 'photon-polarization',
    topicNameEn: 'Photon & Polarization',
    topicNameTh: 'โฟตอนและโพลาไรเซชัน',
    difficulty: 'Beginner',
    questionEn: 'What is the physical polarization angle of the Anti-diagonal state |-⟩ (|A⟩) in degrees?',
    questionTh: 'มุมโพลาไรเซชันทางกายภาพของสถานะแนวทะแยงมุมกลับ |-⟩ (|A⟩) คือกี่องศา?',
    optionsEn: ['135°', '45°', '90°', '0°'],
    optionsTh: ['135°', '45°', '90°', '0°'],
    correctAnswerIndex: 0,
    explanationEn: 'In linear polarization coordinate conventions: Horizontal is 0°, Vertical is 90°, Diagonal is 45°, and Anti-diagonal is 135° (or -45°).',
    explanationTh: 'ในพิกัดมุมของโพลาไรเซชันเชิงเส้น: แนวนอนคือ 0°, แนวตั้งคือ 90°, แนวทะแยงคือ 45°, และแนวทะแยงมุมกลับคือ 135°'
  },
  {
    id: 'setC-12',
    setId: 'set-c',
    topicId: 'photon-polarization',
    topicNameEn: 'Photon & Polarization',
    topicNameTh: 'โฟตอนและโพลาไรเซชัน',
    difficulty: 'Intermediate',
    questionEn: 'Why do single photons in long-distance optical fibers experience polarization drift, and how do practical QKD systems correct it?',
    questionTh: 'เหตุใดโฟตอนเดี่ยวในสายใยแก้วระยะไกลจึงเกิดการเบี่ยงเบนของโพลาไรเซชัน (Polarization Drift) และระบบ QKD จริงแก้ไขปัญหานี้อย่างไร?',
    optionsEn: [
      'Stress and temperature variations cause fiber birefringence; systems use dynamic piezo-electric polarization controllers to re-align frames',
      'Photons slow down due to glass friction; systems add optical oil lubrication',
      'The Earth\'s rotation flips all photons by 90° every 12 hours',
      'Polarization drift is mathematically impossible in single-mode fibers'
    ],
    optionsTh: [
      'ความเค้นและการเปลี่ยนแปลงอุณหภูมิทำให้เกิด Birefringence; ระบบจริงจึงใช้ตัวควบคุมโพลาไรเซชันแบบเพียโซอิเล็กทริกคอยชดเชยแนวแกน',
      'โฟตอนเคลื่อนที่ช้าลงจากแรงเสียดทานของแก้ว; ระบบจึงหยอดน้ำมันหล่อลื่นในสาย',
      'การหมุนของโลกกลับขั้วโฟตอน 90° ในทุกๆ 12 ชั่วโมง',
      'การเบี่ยงเบนของโพลาไรเซชันเป็นสิ่งที่เป็นไปไม่ได้ในทางคณิตศาสตร์ในสายใยแก้วโหมดเดี่ยว'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Environmental changes (temperature, mechanical vibrations) cause birefringence in standard fiber, rotating the polarization frame. Commercial QKD stations implement active feedback tracking with automated polarization controllers.',
    explanationTh: 'ความเค้นและอุณหภูมิที่เปลี่ยนไปทำให้เกิดปรากฏการณ์หักเหคู่ (Birefringence) ซึ่งหมุนมุมโพลาไรเซชันของโฟตอน ระบบ QKD จึงต้องมีชุดควบคุมโพลาไรเซชันอัตโนมัติคอยปรับชดเชยมุมอย่างต่อเนื่อง'
  },
  {
    id: 'setC-13',
    setId: 'set-c',
    topicId: 'photon-polarization',
    topicNameEn: 'Photon & Polarization',
    topicNameTh: 'โฟตอนและโพลาไรเซชัน',
    difficulty: 'Advanced',
    questionEn: 'In Dirac bra-ket notation, how is the diagonal basis state |+⟩ represented in terms of the rectilinear basis states |0⟩ and |1⟩?',
    questionTh: 'ในสัญกรณ์บรา-เคต (Dirac Notation) สถานะฐานทะแยง |+⟩ เขียนแทนด้วยสถานะฐานตั้งฉาก |0⟩ และ |1⟩ อย่างไร?',
    optionsEn: [
      '|+⟩ = (1/√2)|0⟩ + (1/√2)|1⟩',
      '|+⟩ = |0⟩ - |1⟩',
      '|+⟩ = √2|0⟩ + √2|1⟩',
      '|+⟩ = |0⟩ ⊗ |1⟩'
    ],
    optionsTh: [
      '|+⟩ = (1/√2)|0⟩ + (1/√2)|1⟩',
      '|+⟩ = |0⟩ - |1⟩',
      '|+⟩ = √2|0⟩ + √2|1⟩',
      '|+⟩ = |0⟩ ⊗ |1⟩'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'The state |+⟩ is an equal superposition of |0⟩ and |1⟩ with normalization factor 1/√2 so that || |+⟩ ||² = (1/√2)² + (1/√2)² = 1/2 + 1/2 = 1.',
    explanationTh: 'สถานะ |+⟩ เป็นการซ้อนทับเท่ากันของ |0⟩ และ |1⟩ โดยมีตัวคูณมาตรฐานคือ 1/√2 เพื่อให้ผลรวมของความน่าจะเป็นเท่ากับ 1 พอดี: (1/√2)² + (1/√2)² = 1'
  },

  // Topic 5: BB84 Protocol (4)
  {
    id: 'setC-14',
    setId: 'set-c',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Beginner',
    questionEn: 'In BB84 protocol terminology, who are Alice, Bob, and Eve?',
    questionTh: 'ในคำศัพท์เฉพาะของโพรโทคอล BB84 บุคคลชื่อ Alice, Bob, และ Eve คือใคร?',
    optionsEn: [
      'Alice is the sender, Bob is the legitimate receiver, and Eve is the potential eavesdropper',
      'Alice and Bob are optical cables, and Eve is the photon detector',
      'Alice is the internet router, Bob is the website server, and Eve is the firewall',
      'Alice and Bob are satellite ground stations, and Eve is the quantum computer'
    ],
    optionsTh: [
      'Alice คือผู้ส่ง, Bob คือผู้รับที่ถูกต้อง, และ Eve คือผู้ดักฟังที่อาจแทรกแซง',
      'Alice และ Bob คือสายเคเบิลนำแสง และ Eve คือเครื่องตรวจจับโฟตอน',
      'Alice คือเราเตอร์อินเทอร์เน็ต, Bob คือเซิร์ฟเวอร์, และ Eve คือไฟร์วอลล์',
      'Alice และ Bob คือสถานีภาคพื้นดินดาวเทียม และ Eve คือคอมพิวเตอร์ควอนตัม'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'In cryptographic literature, Alice and Bob represent the legitimate communicating endpoints, while Eve represents an unauthorized eavesdropper attempting to intercept communications.',
    explanationTh: 'ในทางวิทยาการรหัสลับ Alice และ Bob เป็นชื่อสมมติแทนคู่สื่อสารที่ถูกต้อง ส่วน Eve (Eavesdropper) คือผู้ไม่หวังดีที่พยายามแอบดักฟังข้อมูลในช่องทางการสื่อสาร'
  },
  {
    id: 'setC-15',
    setId: 'set-c',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Intermediate',
    questionEn: 'Why do Alice and Bob compare a random sample of their sifted bits and then discard that sample before key distillation?',
    questionTh: 'เหตุใด Alice และ Bob จึงต้องสุ่มนำบิตส่วนหนึ่งในกุญแจที่ร่อนแล้วมาเปรียบเทียบกัน และตัดบิตชุดตัวอย่างนั้นทิ้งไปหลังตรวจสอบ?',
    optionsEn: [
      'To measure the QBER and verify channel security without exposing any bits that will be used in the final secret key',
      'To provide Eve with decoy keys so she stops eavesdropping',
      'To satisfy European GDPR data minimization regulations',
      'Because the first 100 bits of any laser transmission are always physically corrupted'
    ],
    optionsTh: [
      'เพื่อคำนวณหาค่า QBER และตรวจสอบความปลอดภัยของช่องทาง โดยไม่ให้บิตที่ถูกเปิดเผยสาธารณะหลุดเข้าไปอยู่ในกุญแจลับสุดท้าย',
      'เพื่อให้กุญแจหลอกแก่ Eve เพื่อให้เธอหยุดการดักฟัง',
      'เพื่อให้เป็นไปตามกฎหมายคุ้มครองข้อมูลส่วนบุคคลของสหภาพยุโรป (GDPR)',
      'เพราะ 100 บิตแรกของเลเซอร์จะเกิดการเสียหายทางกายภาพเสมอ'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Comparing bits publicly over the classical channel reveals their values to Eve. Discarding the sample ensures that no publicly revealed bits remain in the final distilled secret key.',
    explanationTh: 'การนำบิตตัวอย่างมาเปรียบเทียบผ่านช่องทางคลาสสิกจะทำให้ Eve ทราบค่าบิตเหล่านั้นด้วย จึงจำเป็นต้องตัดบิตตัวอย่างทิ้งไปทั้งหมด ไม่นำมาใช้เป็นกุญแจลับสุดท้าย'
  },
  {
    id: 'setC-16',
    setId: 'set-c',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Advanced',
    questionEn: 'How does an entangled-photon QKD protocol (such as E91 proposed by Artur Ekert) differ from prepare-and-measure BB84?',
    questionTh: 'โพรโทคอล QKD แบบโฟตอนพัวพัน (เช่น E91 ของ Artur Ekert) แตกต่างจาก BB84 แบบเตรียมและส่ง (Prepare-and-measure) อย่างไร?',
    optionsEn: [
      'E91 uses an entangled photon pair source and tests Bell\'s Inequality violation to prove eavesdropping absence, rather than relying on state encoding from Alice',
      'E91 does not require single-photon detectors',
      'E91 works over infinite distances through copper coaxial cables',
      'E91 requires Alice to transmit plaintext unencrypted over radio waves'
    ],
    optionsTh: [
      'E91 ใช้แหล่งกำเนิดคู่โฟตอนที่พัวพันกันและทดสอบการละเมิดอสมการของเบลล์ (Bell\'s Inequality) เพื่อพิสูจน์ความปลอดภัย แทนที่จะให้ Alice เป็นผู้เตรียมสถานะเพียงฝ่ายเดียว',
      'E91 ไม่จำเป็นต้องใช้อุปกรณ์ตรวจจับโฟตอนเดี่ยว',
      'E91 ทำงานได้ระยะทางอนันต์ผ่านสายเคเบิลทองแดงโคแอกเชียล',
      'E91 กำหนดให้ Alice ส่งข้อความต้นฉบับโดยไม่ต้องเข้ารหัสผ่านคลื่นวิทยุ'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Ekert\'s 1991 protocol distributes Einstein-Podolsky-Rosen (EPR) entangled pairs to Alice and Bob. Security is verified directly by checking whether Clauser-Horne-Shimony-Holt (CHSH) Bell inequality S ≤ 2 is violated (reaching up to 2√2).',
    explanationTh: 'โพรโทคอล E91 ของ Artur Ekert (1991) ส่งคู่โฟตอนที่พัวพันกันไปยัง Alice และ Bob ความปลอดภัยจะถูกตรวจสอบผ่านการละเมิดอสมการของเบลล์ (CHSH Inequality S > 2) ซึ่งพิสูจน์ได้ว่าไม่มีการแอบดักวัดค่าของบุคคลที่สาม'
  },
  {
    id: 'setC-17',
    setId: 'set-c',
    topicId: 'bb84-protocol',
    topicNameEn: 'BB84 Protocol',
    topicNameTh: 'โพรโทคอล BB84',
    difficulty: 'Intermediate',
    questionEn: 'What is a "trusted relay node" in metropolitan and cross-country QKD network architectures?',
    questionTh: 'โหนดทวนสัญญาณที่เชื่อถือได้ (Trusted Relay Node) ในสถาปัตยกรรมเครือข่าย QKD ระดับมหานครและข้ามประเทศคืออะไร?',
    optionsEn: [
      'A secure physical facility where keys from two neighboring links are decrypted and re-encrypted (XORed) to extend QKD reach beyond single-span fiber distance limits',
      'An unencrypted radio tower that repeats classical signals wirelessly',
      'A quantum computer that stores 1 million qubits in liquid helium',
      'A satellite ground station that redirects solar radiation'
    ],
    optionsTh: [
      'สถานที่มั่นคงปลอดภัยทางกายภาพที่นำกุญแจจากสองลิงก์มาถอดและเข้ารหัสใหม่ด้วย XOR เพื่อขยายระยะทางของ QKD ให้ไกลเกินกว่าขีดจำกัดของสายใยแก้วช่วงเดี่ยว',
      'เสาสัญญาณวิทยุที่ทวนสัญญาณคลาสสิกแบบไร้สายโดยไม่มีการเข้ารหัส',
      'คอมพิวเตอร์ควอนตัมที่จัดเก็บ 1 ล้านคิวบิตในฮีเลียมเหลว',
      'สถานีภาคพื้นดินดาวเทียมที่คอยเบี่ยงเบนรังสีจากดวงอาทิตย์'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Because optical amplifiers destroy single photons and true quantum repeaters remain an active research field, practical long-distance QKD networks (e.g. Tokyo QKD, SECOQC, Beijing-Shanghai) rely on physically guarded trusted nodes that link point-to-point QKD spans.',
    explanationTh: 'เนื่องจากสายใยแก้วเดี่ยวมีขีดจำกัดระยะทาง (~100-150 km) และตัวทวนสัญญาณควอนตัมแท้ยังอยู่ในการวิจัย เครือข่าย QKD ระยะไกลจึงใช้ Trusted Node ที่มีการป้องกันทางกายภาพแน่นหนาเพื่อเชื่อมต่อกุญแจแบบ Hop-by-Hop'
  },

  // Topic 6: Sifting & QBER (3)
  {
    id: 'setC-18',
    setId: 'set-c',
    topicId: 'sifting-qber',
    topicNameEn: 'Sifting & QBER',
    topicNameTh: 'การร่อนกุญแจและอัตราความผิดพลาด QBER',
    difficulty: 'Beginner',
    questionEn: 'If Alice transmits 1000 raw photons in a BB84 session, approximately how many bits will be retained in the sifted key before error testing?',
    questionTh: 'หาก Alice ส่งโฟตอนดิบ 1000 ตัวในเซสชัน BB84 โดยประมาณแล้วจะมีบิตกี่ตัวที่ถูกเก็บไว้ในกุญแจที่ร่อนแล้วก่อนขั้นตอนตรวจสอบข้อผิดพลาด?',
    optionsEn: ['Approximately 500 bits (50%)', 'Exactly 1000 bits (100%)', 'Approximately 100 bits (10%)', 'Approximately 250 bits (25%)'],
    optionsTh: ['ประมาณ 500 บิต (50%)', '1000 บิตอย่างแน่นอน (100%)', 'ประมาณ 100 บิต (10%)', 'ประมาณ 250 บิต (25%)'],
    correctAnswerIndex: 0,
    explanationEn: 'Because Bob selects Alice\'s basis at random with probability 0.5, the sifted key retains approximately half of the transmitted raw photons (~500 bits).',
    explanationTh: 'เนื่องจาก Bob สุ่มเลือกฐานตรงกับ Alice ด้วยความน่าจะเป็น 50% กุญแจที่ร่อนแล้วจึงมีขนาดประมาณครึ่งหนึ่งของโฟตอนดิบที่ส่งมา (~500 บิต)'
  },
  {
    id: 'setC-19',
    setId: 'set-c',
    topicId: 'sifting-qber',
    topicNameEn: 'Sifting & QBER',
    topicNameTh: 'การร่อนกุญแจและอัตราความผิดพลาด QBER',
    difficulty: 'Advanced',
    questionEn: 'Why is a measured QBER of 25.0% in a BB84 system a definitive cryptographic indicator of an intercept-resend attack?',
    questionTh: 'เหตุใดค่า QBER ที่วัดได้ 25.0% ในระบบ BB84 จึงเป็นตัวบ่งชี้ทางวิทยาการรหัสลับที่ชัดเจนถึงการดักฟังแบบ Intercept-resend?',
    optionsEn: [
      'It matches the exact mathematical expectation of measuring single photons in incompatible conjugate bases 50% of the time with 50% bit flip probability',
      '25% is the universal electrical frequency of single-mode optical lasers',
      'Fiber optic cable manufacturers intentionally program a 25% error warning alarm',
      'It indicates that Bob\'s detector was disconnected from electrical power'
    ],
    optionsTh: [
      'เพราะมันตรงกับค่าคาดหวังทางคณิตศาสตร์ของการดักวัดโฟตอนเดี่ยวในฐานสังยุคที่ไม่เข้ากัน 50% ของเวลา ซึ่งก่อให้เกิดการพลิกของบิต 50%',
      '25% เป็นความถี่ทางไฟฟ้าสากลของเลเซอร์โหมดเดี่ยว',
      'ผู้ผลิตสายใยแก้วตั้งโปรแกรมให้แจ้งเตือนข้อผิดพลาดที่ 25% เป็นมาตรฐาน',
      'เป็นสัญญาณบ่งบอกว่าเครื่องตรวจจับของ Bob ไม่ได้เสียบปลั๊กไฟฟ้า'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'Full intercept-resend eavesdropping causes P(Error) = P(Eve chooses wrong basis) × P(Bob detects error | wrong basis) = 0.5 × 0.5 = 0.25 (25.0%). Observing ~25% QBER proves full interception of the quantum channel.',
    explanationTh: 'การดักวัดและส่งใหม่เต็มรูปแบบจะทำให้ P(Error) = 0.5 × 0.5 = 25.0% เสมอ การที่วัดค่า QBER ได้ประมาณ 25% จึงเป็นหลักฐานทางฟิสิกส์ที่ไม่อาจปฏิเสธได้ว่ามีผู้ดักฟังดักวัดโฟตอนทุกตัวในช่องทาง'
  },
  {
    id: 'setC-20',
    setId: 'set-c',
    topicId: 'sifting-qber',
    topicNameEn: 'Sifting & QBER',
    topicNameTh: 'การร่อนกุญแจและอัตราความผิดพลาด QBER',
    difficulty: 'Intermediate',
    questionEn: 'What immediate operational action occurs in a production QKD system when the real-time QBER exceeds the critical threshold (e.g. 11%)?',
    questionTh: 'การดำเนินการทันทีในระบบ QKD ระดับปฏิบัติการจริงเมื่อค่า QBER แบบเรียลไทม์พุ่งเกินเกณฑ์วิกฤต (เช่น เกิน 11%) คืออะไร?',
    optionsEn: [
      'The current key distillation session is aborted, the sifted bits are discarded, and a security alert is triggered',
      'The system automatically switches to transmitting unencrypted plaintext',
      'The key length is doubled and sent via public email',
      'The laser diode power is increased by 1000x to overwhelm Eve'
    ],
    optionsTh: [
      'เซสชันการสกัดกุญแจปัจจุบันจะถูกยกเลิกทันที บิตที่ร่อนแล้วจะถูกทำลายทิ้ง และระบบจะส่งสัญญาณเตือนภัยความปลอดภัย',
      'ระบบจะเปลี่ยนไปส่งข้อความต้นฉบับแบบไม่เข้ารหัสโดยอัตโนมัติ',
      'เพิ่มความยาวกุญแจเป็นสองเท่าแล้วส่งผ่านอีเมลสาธารณะ',
      'เพิ่มกำลังแสงเลเซอร์ขึ้น 1,000 เท่าเพื่อยิงทะลวงเครื่องดักฟังของ Eve'
    ],
    correctAnswerIndex: 0,
    explanationEn: 'The core guarantee of QKD is that compromised keys are never used. If QBER > 11.0%, the protocol immediately aborts the session, discards the compromised bits, and raises an alarm, preventing any unsafe key usage.',
    explanationTh: 'หัวใจสำคัญของ QKD คือจะไม่ยอมให้กุญแจที่ถูกดักฟังหลุดออกไปใช้งานเด็ดขาด หาก QBER เกิน 11% ระบบจะยุติเซสชัน ทำลายบิตทิ้งทันที และแจ้งเตือนผู้ดูแลระบบ'
  },
];

// Helper to look up an entire set
export function getExamSet(setId: ExamSetId): ExamQuestion[] {
  switch (setId) {
    case 'set-a':
      return EXAM_SET_A;
    case 'set-b':
      return EXAM_SET_B;
    case 'set-c':
      return EXAM_SET_C;
    default:
      return EXAM_SET_A;
  }
}
