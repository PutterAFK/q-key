export interface KnowledgeSource {
  id: string;
  category: 'curriculum' | 'paper' | 'case_study' | 'quantum_theory';
  titleEn: string;
  titleTh: string;
  authors?: string;
  year?: number;
  doi?: string;
  sourceUrl?: string;
  sourceName: string;
  verifiedStatus: 'Foundational' | 'Peer-Reviewed' | 'Official Specification' | 'Field Report';
  contentEn: string;
  contentTh: string;
  keywords: string[];
}

export const QKEY_KNOWLEDGE_BASE: KnowledgeSource[] = [
  // 1. BB84 Foundational Paper
  {
    id: 'kb-bb84-1984',
    category: 'paper',
    titleEn: 'Quantum Cryptography: Public Key Distribution and Coin Tossing',
    titleTh: 'การเข้ารหัสลับเชิงควอนตัม: การแจกจ่ายกุญแจสาธารณะและการโยนเหรียญควอนตัม',
    authors: 'Charles H. Bennett, Gilles Brassard',
    year: 1984,
    doi: '10.1016/j.tcs.2014.05.025',
    sourceUrl: 'https://doi.org/10.1016/j.tcs.2014.05.025',
    sourceName: 'Proceedings of IEEE International Conference on Computers, Systems and Signal Processing (Bangalore, India)',
    verifiedStatus: 'Foundational',
    contentEn: `The BB84 protocol was developed by Charles Bennett and Gilles Brassard in 1984. It is the first quantum cryptographic protocol for secret key distribution.
It relies on encoding binary digits into single photons using two conjugate, mutually unbiased bases (MUBs):
- Rectilinear basis (+): Bit 0 = Horizontal |H⟩ (0°), Bit 1 = Vertical |V⟩ (90°)
- Diagonal basis (×): Bit 0 = Diagonal 45° |D+⟩, Bit 1 = Diagonal 135° |D-⟩
Because |⟨0|+⟩|² = 1/2, measuring a photon in the non-matching basis yields a completely random result and irreversibly collapses the state.
During classical sifting, Alice and Bob openly announce their chosen bases (not the bit values) over an authenticated classical channel. Photons where bases matched are retained (sifted key), yielding approximately 50% key efficiency.
An eavesdropper (Eve) who intercepts photons in transit must guess the measurement basis. In an intercept-resend attack, Eve picks the wrong basis 50% of the time, causing Bob to have a 50% chance of receiving the wrong bit when measuring in Alice's basis.
Therefore, Eve introduces an expected Quantum Bit Error Rate (QBER) of:
P(Error) = P(Eve wrong basis) × P(Bob detects wrong bit) = 0.5 × 0.5 = 0.25 (25%).`,
    contentTh: `โพรโทคอล BB84 คิดค้นโดย Charles Bennett และ Gilles Brassard ในปี 1984 เป็นโพรโทคอลการแจกจ่ายกุญแจรหัสลับควอนตัมแรกของโลก
อาศัยการเข้ารหัสบิตดิจิทัลลงในโฟตอนเดี่ยวโดยใช้คู่ฐานคอนจูเกตที่ไม่เอนเอียง (Mutually Unbiased Bases - MUBs) สองฐาน:
- ฐานตั้งฉาก (+): บิต 0 = แนวนอน |H⟩ (0°), บิต 1 = แนวตั้ง |V⟩ (90°)
- ฐานทะแยง (×): บิต 0 = ทะแยง 45° |D+⟩, บิต 1 = ทะแยง 135° |D-⟩
เนื่องจาก |⟨0|+⟩|² = 1/2 การวัดโฟตอนด้วยฐานที่ไม่ตรงกับฐานส่งจะให้ผลลัพธ์แบบสุ่มสมบูรณ์และทำให้สถานะควอนตัมยุบตัวอย่างไม่อาจย้อนกลับ
ในขั้นตอนการร่อนกุญแจ (Sifting) อลิซและบ็อบจะประกาศฐานที่ใช้ (ไม่ใช่ค่าบิต) ผ่านช่องสัญญาณดั้งเดิมที่พิสูจน์ตัวตนแล้ว บิตที่ฐานตรงกันจะถูกเก็บไว้เป็นกุญแจที่ร่อนแล้ว (ผลผลิตเฉลี่ย 50%)
หากมีผู้ดักฟัง (Eve) สกัดกั้นโฟตอนด้วยการวัดแล้วส่งใหม่ (Intercept-Resend Attack) อีฟจะสุ่มเลือกฐานผิด 50% ของเวลา และเมื่อบ็อบวัดด้วยฐานของอลิซ จะมีโอกาสได้บิตผิดพลาด 50%
ดังนั้น ค่าความผิดพลาด QBER ทางทฤษฎีจากการดักฟังเต็มรูปแบบจะเท่ากับ:
P(Error) = P(อีฟเลือกฐานผิด) × P(บ็อบวัดผิด) = 0.5 × 0.5 = 0.25 (25%)`,
    keywords: ['bb84', 'bennett', 'brassard', 'conjugate bases', 'rectilinear', 'diagonal', 'intercept-resend', 'qber', '25%'],
  },

  // 2. No-Cloning Theorem
  {
    id: 'kb-no-cloning-1982',
    category: 'paper',
    titleEn: 'A Single Quantum Cannot Be Cloned',
    titleTh: 'ควอนตัมสถานะเดี่ยวไม่สามารถถูกโคลนได้',
    authors: 'William K. Wootters, Wojciech H. Zurek',
    year: 1982,
    doi: '10.1038/299802a0',
    sourceUrl: 'https://doi.org/10.1038/299802a0',
    sourceName: 'Nature, Vol. 299, pp. 802–803',
    verifiedStatus: 'Peer-Reviewed',
    contentEn: `The No-Cloning Theorem, proved by Wootters and Zurek (and independently by Dieks in 1982), proves that quantum mechanics forbids the creation of an identical copy of an arbitrary unknown quantum state.
Mathematically, if a unitary operator U could clone states |ψ⟩ and |φ⟩ into target blank states |e⟩:
U(|ψ⟩ ⊗ |e⟩) = |ψ⟩ ⊗ |ψ⟩
U(|φ⟩ ⊗ |e⟩) = |φ⟩ ⊗ |φ⟩
Taking the inner product:
⟨ψ|φ⟩ = (⟨ψ|φ⟩)²
This quadratic equality can only be satisfied if ⟨ψ|φ⟩ = 0 (orthogonal states) or ⟨ψ|φ⟩ = 1 (identical states).
Thus, an adversary cannot copy unknown flying quantum states in transit without destroying the original or leaving quantum noise. This fundamental physical invariant ensures QKD security.`,
    contentTh: `ทฤษฎีบทห้ามโคลน (No-Cloning Theorem) พิสูจน์โดย Wootters และ Zurek (รวมถึง Dieks อย่างอิสระในปี 1982) ยืนยันว่ากลศาสตร์ควอนตัมไม่อนุญาตให้สร้างสำเนาที่เหมือนกันทุกประการของสถานะควอนตัมที่ไม่รู้จัก
ในทางคณิตศาสตร์ หากมีตัวดำเนินการยูนิทารี U ที่สามารถทำสำเนาสถานะ |ψ⟩ และ |φ⟩ ไปยังสถานะว่าง |e⟩:
U(|ψ⟩ ⊗ |e⟩) = |ψ⟩ ⊗ |ψ⟩
U(|φ⟩ ⊗ |e⟩) = |φ⟩ ⊗ |φ⟩
เมื่อหาผลคูณภายใน (Inner Product):
⟨ψ|φ⟩ = (⟨ψ|φ⟩)²
สมการนี้จะเป็นจริงได้เฉพาะเมื่อ ⟨ψ|φ⟩ = 0 (สถานะตั้งฉากกัน) หรือ ⟨ψ|φ⟩ = 1 (สถานะเดียวกันทุกประการ)
ดังนั้น ผู้ดักฟังจึงไม่สามารถคัดลอกโฟตอนที่กำลังเดินทางโดยไม่รบกวนสถานะเดิมได้ กฎฟิสิกส์ข้อนี้เป็นรากฐานความปลอดภัยของ QKD`,
    keywords: ['no-cloning', 'wootters', 'zurek', 'unitary', 'quantum mechanics', 'copy', 'inner product'],
  },

  // 3. Shor-Preskill Security Proof (11% QBER Threshold)
  {
    id: 'kb-shor-preskill-2000',
    category: 'paper',
    titleEn: 'Simple Proof of Security of the BB84 Quantum Key Distribution Protocol',
    titleTh: 'ข้อพิสูจน์ความปลอดภัยแบบเรียบง่ายของโพรโทคอล BB84',
    authors: 'Peter W. Shor, John Preskill',
    year: 2000,
    doi: '10.1103/PhysRevLett.85.441',
    sourceUrl: 'https://doi.org/10.1103/PhysRevLett.85.441',
    sourceName: 'Physical Review Letters, Vol. 85, Iss. 2, pp. 441–444',
    verifiedStatus: 'Peer-Reviewed',
    contentEn: `Peter Shor and John Preskill provided the definitive proof of unconditional security for BB84 using Calderbank-Shor-Steane (CSS) quantum error-correcting codes.
They established that secret keys can be distilled as long as the Quantum Bit Error Rate (QBER) is strictly below 11.0% (specifically ~11.04% for standard one-way BB84 with infinite key size).
The secret key generation rate formula is:
R = 1 - 2 * h_2(QBER)
where h_2(p) = -p log_2(p) - (1-p) log_2(1-p) is the binary Shannon entropy.
When QBER > 11%, the mutual information between Alice and Bob I(A; B) drops below the information Eve can potentially extract I(A; E), and legitimate parties must abort the session.`,
    contentTh: `Peter Shor และ John Preskill ให้ข้อพิสูจน์ความปลอดภัยแบบไม่มีเงื่อนไข (Unconditional Security) ของ BB84 โดยใช้รหัสแก้ข้อผิดพลาดควอนตัมแบบ Calderbank-Shor-Steane (CSS)
งานวิจัยนี้กำหนดเกณฑ์ QBER สูงสุดที่ยอมรับได้ในทางทฤษฎีคือประมาณ 11.0% (11.04% สำหรับ BB84 ทางเดียวแบบมาตรฐาน)
สูตรอัตราการสกัดกุญแจลับคือ:
R = 1 - 2 * h_2(QBER)
โดย h_2(p) = -p log_2(p) - (1-p) log_2(1-p) คือเอนโทรปีของแชนนอนแบบทวิภาค
หาก QBER เกิน 11% ข้อมูลร่วมระหว่างอลิซและบ็อบจะน้อยกว่าข้อมูลที่อีฟอาจดักฟังได้ ทำให้ไม่สามารถสกัดกุญแจลับได้อย่างปลอดภัยและต้องยกเลิกเซสชันทันที`,
    keywords: ['shor-preskill', 'shor', 'preskill', '11%', 'qber threshold', 'css code', 'entropy', 'unconditional security'],
  },

  // 4. One-Time Pad & Information-Theoretic Security
  {
    id: 'kb-otp-shannon',
    category: 'quantum_theory',
    titleEn: 'Communication Theory of Secrecy Systems & One-Time Pad',
    titleTh: 'ทฤษฎีการสื่อสารของระบบความลับและ One-Time Pad',
    authors: 'Claude E. Shannon, Gilbert S. Vernam',
    year: 1949,
    doi: '10.1002/j.1538-7305.1949.tb00928.x',
    sourceUrl: 'https://doi.org/10.1002/j.1538-7305.1949.tb00928.x',
    sourceName: 'Bell System Technical Journal, Vol. 28, No. 4, pp. 656–715',
    verifiedStatus: 'Foundational',
    contentEn: `In 1949, Claude Shannon proved mathematically that the One-Time Pad (Vernam cipher) is the only encryption scheme that offers perfect secrecy (information-theoretic security).
For perfect secrecy, three conditions must be strictly satisfied:
1. The key must be truly random (generated by physical quantum processes, not pseudo-random algorithms).
2. The key length must be at least equal to the plaintext message length.
3. The key must never be reused in any circumstance.
QKD solves the fundamental key distribution problem of the One-Time Pad by enabling Alice and Bob to securely generate identical, truly random keys across distance with mathematical proof against eavesdropping.`,
    contentTh: `ในปี 1949 Claude Shannon ได้พิสูจน์ทางคณิตศาสตร์ว่า One-Time Pad (คิดค้นโดย Gilbert Vernam) เป็นระบบการเข้ารหัสเพียงระบบเดียวที่ให้ความปลอดภัยอย่างสมบูรณ์แบบ (Information-Theoretic Security)
เงื่อนไขจำเป็น 3 ประการสำหรับ One-Time Pad:
1. กุญแจต้องเป็นจำนวนสุ่มแท้ (สุ่มจากปรากฏการณ์ทางกายภาพควอนตัม ไม่ใช่ขั้นตอนวิธีคอมพิวเตอร์)
2. ความยาวกุญแจต้องเท่ากับหรือมากกว่าข้อความธรรมดา
3. ห้ามใช้กุญแจซ้ำเด็ดขาดในทุกกรณี
QKD แก้ปัญหาคอขวดที่ยิ่งใหญ่ที่สุดของ One-Time Pad คือการแจกจ่ายกุญแจลับแบบสุ่มแท้ข้ามระยะทางไกลอย่างปลอดภัย`,
    keywords: ['one-time pad', 'otp', 'shannon', 'vernam', 'perfect secrecy', 'information-theoretic', 'key distribution'],
  },

  // 5. Tokyo QKD Network Real-World Case Study
  {
    id: 'kb-case-tokyo',
    category: 'case_study',
    titleEn: 'Field Test of Quantum Key Distribution in the Tokyo QKD Network',
    titleTh: 'การทดสอบภาคสนามของระบบ QKD ในเครือข่าย Tokyo QKD Network',
    authors: 'M. Sasaki, M. Fujiwara, H. Ishizuka, W. Klaus, K. Yoshino et al. (NICT, NEC, Toshiba, AIT)',
    year: 2011,
    doi: '10.1364/OE.19.010387',
    sourceUrl: 'https://doi.org/10.1364/OE.19.010387',
    sourceName: 'Optics Express, Vol. 19, Iss. 11, pp. 10387–10409',
    verifiedStatus: 'Field Report',
    contentEn: `The Tokyo QKD Network (2010–2011) was an international multi-vendor quantum network connecting six nodes across metropolitan Tokyo over installed commercial optical fiber testbeds.
Key highlights:
- Participating vendors: NICT, NEC, Toshiba Research Europe, Mitsubishi, Austrian Institute of Technology (AIT), University of Geneva.
- Protocols tested: Decoy-state BB84, Differential Phase Shift (DPS-QKD), and Coherent One-Way (COW). Not all systems ran BB84; multiple protocols were demonstrated concurrently.
- Hardware: Superconducting Nanowire Single-Photon Detectors (SNSPDs) and InGaAs/InP Avalanche Photodiodes.
- Performance: 304 kbps sustained key rate over a 45 km link, and up to 1.1 Mbps on shorter 10 km links. QBER was maintained at 1.5% to 3.2%.
- Application: Real-time, unconditionally secure video conferencing and secure voice streaming encrypted with One-Time Pad.
- Limitation: Relied on trusted relay nodes where keys were decrypted in software memory at intermediate hops.`,
    contentTh: `เครือข่าย Tokyo QKD Network (2010–2011) เป็นเครือข่ายควอนตัมระหว่างประเทศระดับแลนด์มาร์ก เชื่อมต่อ 6 โหนดทั่วโตเกียวผ่านสายใยแก้วนำแสงเชิงพาณิชย์จริง
สาระสำคัญ:
- หน่วยงานที่ร่วมมือ: NICT, NEC, Toshiba Research Europe, Mitsubishi, สถาบันเทคโนโลยีออสเตรีย (AIT), มหาวิทยาลัยเจนีวา
- โพรโทคอลที่ใช้: Decoy-state BB84, Differential Phase Shift (DPS-QKD) และ Coherent One-Way (COW) ทั้งนี้ไม่ได้ใช้ BB84 เพียงระบบเดียว
- อุปกรณ์ตรวจวัด: ตัวตรวจจับโฟตอนเดี่ยวแบบเส้นลวดนาโนตัวนำยิ่งยวด (SNSPD) และ InGaAs/InP APD
- ประสิทธิภาพ: สร้างกุญแจต่อเนื่อง 304 kbps บนระยะ 45 กม. และสูงถึง 1.1 Mbps บนระยะ 10 กม. คุมค่า QBER ได้ระหว่าง 1.5% ถึง 3.2%
- การประยุกต์ใช้งาน: การประชุมวิดีโอคอลความปลอดภัยสมบูรณ์แบบและการสนทนาเสียงบนสมาร์ตโฟนด้วย One-Time Pad แบบสด
- ข้อจำกัดสำคัญ: ต้องใช้โหนดรีเลย์ที่เชื่อถือได้ (Trusted Nodes) ซึ่งกุญแจยังถูกถอดรหัสในหน่วยความจำของเซิร์ฟเวอร์ระหว่างทาง`,
    keywords: ['tokyo qkd', 'nict', 'nec', 'toshiba', 'video conferencing', 'snspd', 'dps', 'cow', 'trusted nodes'],
  },

  // 6. SECOQC European QKD Network
  {
    id: 'kb-case-secoqc',
    category: 'case_study',
    titleEn: 'The SECOQC Quantum Key Distribution Network in Vienna',
    titleTh: 'เครือข่ายแจกจ่ายกุญแจควอนตัม SECOQC ณ กรุงเวียนนา',
    authors: 'M. Peev et al. (SECOQC Consortium)',
    year: 2009,
    doi: '10.1088/1367-2630/11/7/075001',
    sourceUrl: 'https://doi.org/10.1088/1367-2630/11/7/075001',
    sourceName: 'New Journal of Physics, Vol. 11, 075001',
    verifiedStatus: 'Field Report',
    contentEn: `The SECOQC (Secure Communication based on Quantum Cryptography) network operated in Vienna in October 2008.
Key points:
- European Union FP6 project bringing together 41 research institutions and industrial partners.
- Connected 6 network nodes across 8 optical fiber links ranging from 6 km to 82 km.
- Integrated five distinct QKD technologies into a unified network layer: BB84 polarization coding, BB84 phase coding, Continuous-Variable QKD (CV-QKD), Entanglement-based BBM92, and Coherent One-Way (COW).
- Key routing: Developed the first multi-protocol quantum routing layer using trusted nodes and QKD Key Management Layer (KML).
- Demonstrated continuous 200-hour uninterrupted key distribution and telephone routing.`,
    contentTh: `เครือข่าย SECOQC (Secure Communication based on Quantum Cryptography) เปิดตัวการทำงานในกรุงเวียนนาเมื่อเดือนตุลาคม 2008
สาระสำคัญ:
- โครงการสหภาพยุโรป FP6 รวบรวมสถาบันวิจัยและภาคอุตสาหกรรม 41 แห่ง
- เชื่อมต่อ 6 โหนดบน 8 เส้นทางใยแก้วนำแสงระยะทาง 6 ถึง 82 กม.
- ผสานรวมเทคโนโลยี QKD 5 รูปแบบเข้าสู่โครงสร้างชั้นเครือข่ายเดียวกัน ได้แก่ BB84 โพลาไรเซชัน, BB84 เชิงเฟส, Continuous-Variable (CV-QKD), BBM92 แบบพัวพัน และ COW
- การกำหนดเส้นทางกุญแจ: พัฒนาระบบเราต์กุญแจแบบหลายโพรโทคอลผ่านโหนดรีเลย์และระบบ Key Management Layer (KML) ตัวแรกของโลก
- สาธิตการทำงานต่อเนื่องยาวนานกว่า 200 ชั่วโมงโดยไม่หยุดชะงัก`,
    keywords: ['secoqc', 'vienna', 'peev', 'fp6', 'trusted nodes', 'cv-qkd', 'bbm92', 'key routing'],
  },

  // 7. Decoy State Protocol (Lo, Ma, Chen 2005)
  {
    id: 'kb-decoy-state',
    category: 'paper',
    titleEn: 'Decoy State Quantum Key Distribution',
    titleTh: 'การแจกจ่ายกุญแจควอนตัมด้วยสถานะลวง (Decoy State QKD)',
    authors: 'Hoi-Kwong Lo, Xiongfeng Ma, Kai Chen',
    year: 2005,
    doi: '10.1103/PhysRevLett.94.230501',
    sourceUrl: 'https://doi.org/10.1103/PhysRevLett.94.230501',
    sourceName: 'Physical Review Letters, Vol. 94, Iss. 23, 230501',
    verifiedStatus: 'Peer-Reviewed',
    contentEn: `Commercial QKD systems use attenuated weak coherent laser pulses instead of ideal single-photon emitters.
A laser pulse follows Poisson statistics:
P(n) = (μ^n * e^(-μ)) / n!
where μ is the average photon number per pulse (~0.1 to 0.5).
A fraction of pulses contain multi-photons (n ≥ 2), exposing the system to Photon Number Splitting (PNS) attacks: Eve splits off one photon, stores it in quantum memory, and lets the remaining photon travel to Bob without introducing error.
The Decoy State method, pioneered by Hwang (2003) and rigorously proven by Lo, Ma, and Chen (2005), solves this by randomly interleaving signal pulses (μ) with decoy pulses of different intensities (ν and vacuum 0).
Because Eve cannot distinguish a single photon in a decoy pulse from a single photon in a signal pulse, any selective transmission or splitting alters the transmittance ratio between signal and decoy intensities, exposing the PNS attack immediately.`,
    contentTh: `ระบบ QKD ในทางปฏิบัติใช้พัลส์เลเซอร์แบบสลายทวนเข้มข้นต่ำ (Weak Coherent Pulses) แทนแหล่งกำเนิดโฟตอนเดี่ยวในอุดมคติ
พัลส์เลเซอร์มีการกระจายตัวแบบปัวซง:
P(n) = (μ^n * e^(-μ)) / n!
โดย μ คือจำนวนโฟตอนเฉลี่ยต่อพัลส์ (~0.1 ถึง 0.5)
บางพัลส์จะมีหลายโฟตอน (n ≥ 2) ทำให้เสี่ยงต่อการโจมตีแบบแยกจำนวนโฟตอน (Photon Number Splitting - PNS Attack): อีฟสามารถดึงโฟตอนไป 1 ตัวแล้วเก็บไว้ในหน่วยความจำควอนตัม ปล่อยโฟตอนที่เหลือไปให้บ็อบโดยไม่สร้างความผิดพลาด
วิธี Decoy State (สถานะลวง) คิดค้นโดย Hwang (2003) และพิสูจน์โดย Lo, Ma, Chen (2005) แก้ปัญหานี้โดยการสุ่มสลับพัลส์สัญญาณ (μ) กับพัลส์ลวงที่มีความเข้มแสงต่างกัน (ν และ พัลส์สุญญากาศ 0)
เนื่องจากอีฟไม่สามารถแยกแยะโฟตอนเดี่ยวในพัลส์ลวงออกจากพัลส์จริงได้ การเลือกดักฟังเฉพาะพัลส์จะทำให้อัตราส่วนผลผลิตระหว่างพัลส์จริงกับพัลส์ลวงเพี้ยนไป เผยให้เห็นการดักฟังทันที`,
    keywords: ['decoy state', 'pns attack', 'photon number splitting', 'weak coherent pulse', 'poisson', 'lo', 'ma', 'chen'],
  },

  // 8. Error Correction (Cascade) and Privacy Amplification
  {
    id: 'kb-post-processing',
    category: 'quantum_theory',
    titleEn: 'Information Reconciliation (Cascade) and Privacy Amplification',
    titleTh: 'การปรองดองข้อมูล (Cascade) และการขยายความเป็นส่วนตัว (Privacy Amplification)',
    authors: 'Gilles Brassard, Louis Salvail, Charles Bennett et al.',
    year: 1994,
    doi: '10.1007/3-540-48285-7_35',
    sourceUrl: 'https://doi.org/10.1007/3-540-48285-7_35',
    sourceName: 'Advances in Cryptology — EUROCRYPT \'93, LNCS 765, pp. 410–423',
    verifiedStatus: 'Foundational',
    contentEn: `Post-processing in BB84 transforms the sifted key into an error-free, completely secret key through two mandatory classical stages:
1. Information Reconciliation (Error Correction):
Alice and Bob compare parity blocks to locate and correct bit errors without revealing too much key material. The Cascade protocol (Brassard & Salvail, 1993) divides the key into blocks and recursively bisects blocks with odd parities. Alternatively, modern high-rate systems use Low-Density Parity-Check (LDPC) codes close to the Shannon limit.
2. Privacy Amplification:
Because Eve may have gained partial information during transmission or by listening to parity exchanges, Alice and Bob compress the corrected key using 2-universal hash functions.
The output key length is shrunk by:
L_final = L_sifted * (1 - h_2(QBER) - f_EC * h_2(QBER) - security_margin)
This eliminates all information Eve could possess, leaving her with exponentially negligible mutual information (< 2^(-s)).`,
    contentTh: `กระบวนการหลังการส่งควอนตัม (Post-Processing) แปลงกุญแจที่ร่อนแล้วให้กลายเป็นกุญแจลับบริสุทธิ์ผ่าน 2 ขั้นตอนสำคัญ:
1. การปรองดองข้อมูล (Information Reconciliation / การแก้ไขข้อผิดพลาด):
อลิซและบ็อบตรวจสอบพาริตีของกลุ่มบิตเพื่อค้นหาและแก้ไขบิตที่ผิดพลาดโดยเปิดเผยข้อมูลให้น้อยที่สุด โพรโทคอล Cascade (Brassard & Salvail 1993) ใช้วิธีแบ่งบล็อกและแบ่งครึ่งแบบเวียนเกิด ส่วนระบบสมัยใหม่ความเร็วสูงนิยมใช้รหัส LDPC
2. การขยายความเป็นส่วนตัว (Privacy Amplification):
เนื่องจากอีฟอาจได้ข้อมูลบางส่วนจากการดักฟังหรือจากการดักฟังพาริตี อลิซและบ็อบจะบีบอัดกุญแจโดยใช้ฟังก์ชันแฮชสากล 2 ชั้น (Universal-2 Hashing)
ความยาวกุญแจจะถูกบีบอัดให้สั้นลงตามสูตรที่หักลบข้อมูลรั่วไหลออกทั้งหมด ส่งผลให้อีฟเหลือข้อมูลร่วมเกี่ยวกับกุญแจสุดท้ายน้อยมากจนเข้าใกล้ศูนย์ในเชิงคณิตศาสตร์ (< 2^(-s))`,
    keywords: ['cascade', 'information reconciliation', 'error correction', 'privacy amplification', 'universal hash', 'ldpc', 'parity'],
  },

  // 9. Micius Satellite Quantum Communication (2017)
  {
    id: 'kb-case-micius',
    category: 'case_study',
    titleEn: 'Satellite-to-Ground Quantum Key Distribution (Micius / QUESS)',
    titleTh: 'การแจกจ่ายกุญแจควอนตัมจากดาวเทียมสู่ภาคพื้นดิน (ดาวเทียม Micius / QUESS)',
    authors: 'J.-W. Pan, C.-Y. Lu, Y. Chen et al.',
    year: 2017,
    doi: '10.1103/PhysRevLett.119.200501',
    sourceUrl: 'https://doi.org/10.1103/PhysRevLett.119.200501',
    sourceName: 'Physical Review Letters, Vol. 119, Iss. 20, 200501',
    verifiedStatus: 'Field Report',
    contentEn: `In 2017, the Chinese Academy of Sciences demonstrated satellite-to-ground quantum key distribution over 1,200 km using the quantum science satellite Micius (QUESS).
Key facts:
- Overcame the exponential attenuation of terrestrial fiber optics (where attenuation exceeds 100 dB after ~500 km). Space vacuum has near-zero absorption.
- High-precision pointing, acquisition, and tracking (PAT) system with sub-microradian accuracy between the satellite moving at 7.6 km/s in low-Earth orbit (500 km altitude) and ground stations.
- Generated secret keys across 1,200 km between Delingha and Lijiang ground stations at kilobits-per-second rates.
- In 2018, facilitated the first intercontinental quantum-encrypted video call between Beijing and Vienna (7,600 km) using Micius as a trusted relay.`,
    contentTh: `ในปี 2017 สถาบันบัณฑิตวิทยาศาสตร์จีนประสบความสำเร็จในการส่งกุญแจควอนตัมจากดาวเทียมสู่อุปกรณ์รับภาคพื้นดินข้ามระยะทางกว่า 1,200 กม. ด้วยดาวเทียมควอนตัม Micius (QUESS)
สาระสำคัญ:
- ก้าวข้ามขีดจำกัดการสูญเสียสัญญาณแบบเอกซ์โพเนนเชียลในสายใยแก้ว (ซึ่งสายใยแก้วจะสูญเสียเกิน 100 dB เมื่อเกิน 500 กม.) เนื่องจากอวกาศเป็นสุญญากาศจึงแทบไม่มีการดูดกลืนแสง
- ระบบติดตามและเล็งลำแสงความแม่นยำสูง (PAT System) ระดับไมโครเรเดียนระหว่างดาวเทียมที่โคจรด้วยความเร็ว 7.6 กม./วินาทีที่ระดับความสูง 500 กม. กับสถานีภาคพื้นดิน
- สร้างกุญแจลับระหว่างสถานี Delingha และ Lijiang ห่างกัน 1,200 กม. ด้วยอัตราหลายกิโลบิตต่อวินาที
- ในปี 2018 สนับสนุนการประชุมวิดีโอคอลเข้ารหัสควอนตัมข้ามทวีประหว่างปักกิ่งและเวียนนา (7,600 กม.) โดยใช้ดาวเทียมเป็นโหนดรีเลย์`,
    keywords: ['micius', 'quess', 'satellite qkd', 'pan jian-wei', '1200 km', 'intercontinental', 'space vacuum', 'fiber attenuation'],
  },
];

// Utility function to search the verified knowledge base
export function queryKnowledgeBase(query: string, maxResults: number = 3): KnowledgeSource[] {
  const normalized = query.toLowerCase();
  const tokens = normalized
    .replace(/[^\w\s\u0E00-\u0E7F]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2);

  const scored = QKEY_KNOWLEDGE_BASE.map((source) => {
    let score = 0;

    // Keyword match
    for (const kw of source.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += 8;
      }
    }

    // Token match in content
    for (const token of tokens) {
      if (source.titleEn.toLowerCase().includes(token) || source.titleTh.includes(token)) {
        score += 5;
      }
      if (source.contentEn.toLowerCase().includes(token) || source.contentTh.includes(token)) {
        score += 2;
      }
      if (source.authors && source.authors.toLowerCase().includes(token)) {
        score += 6;
      }
    }

    return { source, score };
  });

  return scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map((item) => item.source);
}
