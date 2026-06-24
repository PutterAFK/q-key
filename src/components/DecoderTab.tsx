import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, Language } from '../types';
import { sound } from './SoundManager';
import { 
  Lock, 
  Unlock, 
  Copy, 
  Check, 
  RotateCcw, 
  ArrowRight, 
  ArrowDown, 
  HelpCircle, 
  ShieldAlert, 
  ShieldCheck, 
  Zap, 
  Bot, 
  MessageSquare, 
  Sparkles, 
  RefreshCw, 
  Activity 
} from 'lucide-react';

interface DecoderTabProps {
  lang: Language;
  simulatorKey: string; // Secret key string from simulator tab (e.g. "11010")
}

type StepType = 'message' | 'binary' | 'xor' | 'cipher' | 'decoded';

export default function DecoderTab({ lang, simulatorKey }: DecoderTabProps) {
  const t = translations[lang];

  const [inputText, setInputText] = useState('HELLO');
  const [encryptionKey, setEncryptionKey] = useState('11010');
  const [ciphertextHex, setCiphertextHex] = useState('');
  const [decryptedOutput, setDecryptedOutput] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<'cipher' | 'plain' | null>(null);
  const [binaryLog, setBinaryLog] = useState<{ char: string; bin: string; keyBin: string; xorBin: string; decChar: string }[]>([]);
  
  // Interactive selected explanation step for the Quantum Assistant
  const [activeExplainStep, setActiveExplainStep] = useState<StepType>('xor');
  const [isAssistantExpanded, setIsAssistantExpanded] = useState(true);

  // Pre-load simulator key if available on component load
  useEffect(() => {
    if (simulatorKey) {
      setEncryptionKey(simulatorKey);
    }
  }, [simulatorKey]);

  // Synchronous calculation of binary OTP XOR encryption & decryption
  const handleXorProcess = () => {
    if (!inputText.trim()) {
      setCiphertextHex('');
      setDecryptedOutput('');
      setBinaryLog([]);
      return;
    }

    // Use fallback key if empty
    const cleanKey = encryptionKey.replace(/[^01]/g, '') || '1';
    const logs: typeof binaryLog = [];
    let hexResult = '';
    let decryptedStr = '';

    for (let i = 0; i < inputText.length; i++) {
      const char = inputText[i];
      const ascii = char.charCodeAt(0);
      
      // Convert ascii to 8-bit binary string
      const charBin = ascii.toString(2).padStart(8, '0');

      // Cycle key to fit 8-bit streams
      let keySegment = '';
      for (let j = 0; j < 8; j++) {
        const keyOffset = (i * 8 + j) % cleanKey.length;
        keySegment += cleanKey[keyOffset];
      }

      // Perform XOR bit-by-bit
      let xorBin = '';
      for (let b = 0; b < 8; b++) {
        const xorBit = charBin[b] === keySegment[b] ? '0' : '1';
        xorBin += xorBit;
      }

      // Convert XOR binary results to Hex
      const xorDecimal = parseInt(xorBin, 2);
      const xorHex = xorDecimal.toString(16).padStart(2, '0').toUpperCase();
      hexResult += xorHex + ' ';

      // Decode back from XOR bin (using matching key segment)
      let reverseBin = '';
      for (let b = 0; b < 8; b++) {
        const revBit = xorBin[b] === keySegment[b] ? '0' : '1';
        reverseBin += revBit;
      }
      const revDecimal = parseInt(reverseBin, 2);
      const revChar = String.fromCharCode(revDecimal);
      decryptedStr += revChar;

      logs.push({
        char,
        bin: charBin,
        keyBin: keySegment,
        xorBin: xorBin,
        decChar: revChar,
      });
    }

    setCiphertextHex(hexResult.trim());
    setDecryptedOutput(decryptedStr);
    setBinaryLog(logs);
  };

  // Run on input changes
  useEffect(() => {
    handleXorProcess();
  }, [inputText, encryptionKey]);

  const handleCopy = (text: string, type: 'cipher' | 'plain') => {
    sound.playClick();
    navigator.clipboard.writeText(text);
    setCopiedIndex(type);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const handlePullSimKey = () => {
    sound.playClick();
    if (simulatorKey) {
      setEncryptionKey(simulatorKey);
    } else {
      setEncryptionKey('11010110');
    }
  };

  // Interactive step explainer texts tailored specifically for high schoolers (Thai / English)
  const stepExplanations: Record<StepType, { title: string; subtitle: string; body: string; bullet: string }> = {
    message: {
      title: lang === 'th' ? 'ข้อความต้นทาง (Pristine Message)' : 'Pristine Source Message',
      subtitle: lang === 'th' ? 'ระดับที่ 1: ขั้นใส่ข้อมูลตัวอักษรของมนุษย์' : 'Stage 1: Raw Human Text Input',
      body: lang === 'th' 
        ? `คุณป้อนคำว่า "${inputText || 'HELLO'}" ทุกตัวอักษรจะถูกมองเป็นหน่วยข้อมูลตามตรรกะคอมพิวเตอร์ ระบบจะส่งอักขระเหล่านี้ไปยังตัวดักแปลงสัญญาณเพื่อทำการแปลงให้อยู่ในรูปที่เครื่องจักรสามารถอ่านได้!`
        : `You typed "${inputText || 'HELLO'}". Computers do not understand human letters natively; every character must be separated and fed into converters to produce standard machine-readable data.`,
      bullet: lang === 'th' ? '💡 แนะนำ: ใส่ข้อความเป็นตัวอักษรภาษาอังกฤษพิมพ์ใหญ่ (A-Z)' : '💡 Tip: Type standard uppercase letters (A-Z) to inspect byte divisions easily.'
    },
    binary: {
      title: lang === 'th' ? 'การแปลงเป็นข้อมูลฐานสอง (ASCII Character Byte)' : 'ASCII Binary Conversion',
      subtitle: lang === 'th' ? 'ระดับที่ 2: แปลงอักขระเป็นบิต 8 หลักเพื่อใช้อิเล็กทรอนิกส์' : 'Stage 2: Translating text into 8-bit bytes',
      body: lang === 'th'
        ? `ตัวอักษรแต่ละตัวจะถูกแปลงเป็น "รหัส ASCII" เลขฐานสอง 8 บิต (เช่นอักษร H แปลงได้เลข 01001000) ร่องรอยบิตเหล่านี้เองคือจุดเริ่มต้นของข้อมูลที่จะใช้ในช่องรับส่งใยแก้ว!`
        : `Each letter maps to an "ASCII code" represented by 8 bits of 1s and 0s. For example, 'H' turns into "${binaryLog[0]?.bin || '01001000'}". This binary packet is what travels through networks!`,
      bullet: lang === 'th' ? '📊 ตรวจสอบด้านล่างเพื่อดูรหัสบิตจริงของทุกๆ อักษรที่คุณกรอกเข้ามา!' : '📊 Scroll down to see the exact 8-bit breakdown for each of your characters!'
    },
    xor: {
      title: lang === 'th' ? 'การเข้าเลขอาร์กอนสลับ (OTP XOR Encryption)' : 'One-Time Pad (XOR) Operation',
      subtitle: lang === 'th' ? 'ระดับที่ 3: รวมพลังระหว่างกุญแจ BB84 และข้อความปกติ' : 'Stage 3: Combining message bits with QKD secret pad',
      body: lang === 'th'
        ? `วิชาคณิตศาสตร์ตรรกศาสตร์ขั้นสูง! ตัวกรอกสูตร XOR จะนำบิตข้อความมารวมกับบิตคีย์กุญแจลับร่วม หากบิตข้อความเป็น '1' คีย์เป็น '1' ผลลัพธ์จะเป็น '0' (บิตต่างกันได้ 1, บิตเหมือนกันได้ 0) วิธีนี้ทำให้ข้อมูลปลอดภัยขั้นสูงสุดไม่มีวันสั่นคลอน!`
        : `Pure math magic! The XOR operator compares binary message bits with your custom security key. If the bits are different, it yields '1'; if identical, it yields '0'. An eavesdropper cannot deduce the original message without having the exact same key!`,
      bullet: lang === 'th' ? '🔑 กุญแจ OTP ของคุณคือความปลอดภัยชั้นนำที่กู้คืนมาได้ด้วยโฟตอน!' : '🔑 The security of this method is absolute when the quantum key is completely random!'
    },
    cipher: {
      title: lang === 'th' ? 'ข้อความที่ถูกเข้ารหัสลับเสร็จสมบูรณ์ (Cipher Hex Output)' : 'Encrypted Cipher Output',
      subtitle: lang === 'th' ? 'ระดับที่ 4: ข้อมูลกลายเป็นตัวเลขปริศนาที่ไม่มีใครแกะได้' : 'Stage 4: Randomized gibberish ready for public transmission',
      body: lang === 'th'
        ? `ข้อมูลบิตที่ผสม XOR จะถูกแปลงให้อยู่ในรูป "เลขฐานสิบหก (Hexadecimal)" ปรากฏเป็นคำว่า "${ciphertextHex || 'N/A'}" ใครส่องดูแผนภูมิระหว่างทางก็จะเห็นแต่ขยะข้อมูลที่ไม่มีความหมายเลย!`
        : `The computed bits are packed into standard "Hexadecimal" codes, printing "${ciphertextHex || 'N/A'}". To any potential spy (Eve), this stream looks like totally random mathematical noise blocks and cannot be cracked!`,
      bullet: lang === 'th' ? '🔒 นี่คือสิ่งที่เราส่งผ่านเครือข่ายความปลอดภัยปกติ โดยไม่กลัวโดนแฮก!' : '🔒 This encrypted payload is completely safe to transmit over wide unsecured networks.'
    },
    decoded: {
      title: lang === 'th' ? 'การถอดรหัสฝั่งผู้รับ (Receiver Decryption)' : 'Target Decoded Message',
      subtitle: lang === 'th' ? 'ระดับที่ 5: คืนรูปร่างสัญญาณเป็นข้อความเป็นระเบียบ' : 'Stage 5: Revealing pristine original human letters',
      body: lang === 'th'
        ? `ผู้รับปลายทาง (Bob) ได้รับและใช้คีย์ลับชุดโมฆะเดิมที่เพิ่งตกลงกับอลิซมารันสูตร XOR ซ้อนอีกครั้ง ส่งผลให้กุญแจและไซเฟอร์ยกเลิกกันเอง ออกมาเป็นคุณคำเดิมร้อยเปอร์เซ็นต์: "${decryptedOutput || 'N/A'}"!`
        : `Bob receives the cipher code. By using the identical secret key and running the XOR function again, the key undoes the offset, unlocking the exact text originally sent: "${decryptedOutput || 'N/A'}"!`,
      bullet: lang === 'th' ? '🎉 ยินดีด้วยการถอดรหัสควอนตัมเสร็จสมบูรณ์ด้วยระดับ 98%!' : '🎉 Success! Bob successfully read Alice\'s message with absolute quantum protection!'
    }
  };

  const activeExp = stepExplanations[activeExplainStep];

  return (
    <div className="min-h-[calc(100vh-65px)] text-[#E1E1E6] p-4 lg:p-6 font-sans relative">
      
      {/* 1. Animated Quantum particle effects section container */}
      <div className="absolute inset-0 bg-[#0A0B0E]/70 pointer-events-none z-0"></div>

      <div className="max-w-[1350px] mx-auto space-y-6 relative z-10">
        
        {/* Title Intro Box with Glassmorphic styling */}
        <div className="backdrop-blur-md bg-[#14161A]/80 border border-[#2D3139]/70 p-5 rounded-none shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1 px-2 text-[9px] font-mono tracking-widest bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30 font-black">
                SECTION_02
              </span>
              <h2 className="text-lg md:text-xl font-extrabold text-[#00F0FF] tracking-wider uppercase font-mono flex items-center gap-2">
                🔤 {t.decoderTitle}
              </h2>
            </div>
            <p className="text-[11px] text-[#8E9299] max-w-4xl leading-relaxed">
              {t.decoderDesc}
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-[#0A0B0E] px-3.5 py-1.5 border border-[#2D3139] self-start md:self-auto font-mono text-[10px] text-slate-400">
            <Activity className="w-3.5 h-3.5 text-[#FF00E5] animate-pulse" />
            <span>XOR_MATRIX_ACTIVE: OK</span>
          </div>
        </div>

        {/* Real-time Binary Stream animation channel Section (Requirement 4) */}
        <div className="backdrop-blur-md bg-[#14161A]/80 border border-[#2D3139]/70 rounded-none p-4 shadow-md space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-[#2D3139]">
            <h4 className="text-xs font-black text-white uppercase tracking-widest font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              ⚡ LIVE QUANTUM TRANSMISSION CONVEYOR CHANNEL
            </h4>
            <span className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-wider">
              BIT_FLOW_RATE: 128_B/S
            </span>
          </div>
          
          {/* Moving conveyor channel stream slider */}
          <div className="relative bg-[#0A0B0E] border border-[#2D3139]/80 py-4 px-6 overflow-hidden min-h-[50px] flex items-center justify-between">
            <div className="absolute left-3 text-[10px] font-mono text-[#8E9299] uppercase select-none font-bold">ALICE [SND] ➔</div>
            
            <div className="flex-1 mx-20 relative h-6 overflow-hidden">
              <div className="absolute flex gap-8 items-center animate-[conveyor_15s_linear_infinite] whitespace-nowrap">
                {/* Looping Binary Bits Packet blocks */}
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30 px-2 py-0.5 font-mono text-[10px] rounded-none font-black tracking-widest">
                      {i % 2 === 0 ? '01001000' : '01001111'}
                    </span>
                    <span className="text-slate-600 text-xs text-mono font-black">➔</span>
                    <span className="bg-[#FF00E5]/15 text-[#FF00E5] border border-[#FF00E5]/20 px-2 py-0.5 font-mono text-[10px] rounded-none">
                      XOR_PACKET_0{i}
                    </span>
                    <span className="text-slate-600 text-[10px]">●</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute right-3 text-[10px] font-mono text-[#00F0FF] uppercase select-none font-bold">➔ BOB [REC]</div>
          </div>
        </div>

        {/* CSS KEYFRAMES INLINE declaration for high-fidelity animations */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes conveyor {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}} />

        {/* Workspace Layout Grid - Left parameters column & Right visual layout workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN: System Config, Security Shield & Origin source cards */}
          <div className="space-y-6 lg:col-span-1">
            
            {/* System Configuration Controls Card */}
            <div className="backdrop-blur-md bg-[#14161A]/85 border border-[#2D3139] p-5 rounded-none shadow-lg space-y-4 hover:border-slate-700 transition-all duration-300">
              <h3 className="font-extrabold text-xs text-[#00F0FF] uppercase tracking-widest pb-2 border-b border-[#2D3139] font-mono flex items-center justify-between">
                <span>⚙️ TRANSMISSION CONTROLS</span>
                <span className="text-[9px] text-[#8E9299]">INPUT_SYS</span>
              </h3>

              {/* Message Input text */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono font-bold text-[#8E9299] uppercase tracking-wider block">
                  {t.inputTextLabel}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    maxLength={15}
                    value={inputText}
                    onChange={(e) => {
                      setInputText(e.target.value.toUpperCase());
                      sound.playClick();
                    }}
                    className="w-full bg-[#0A0B0E] border border-[#2D3139] rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F0FF] uppercase font-mono font-black tracking-widest shadow-inner hover:bg-[#14161A]/40 transition-colors"
                    placeholder="HELLO"
                  />
                  <span className="absolute right-3.5 top-3 text-[9px] font-mono text-slate-500 font-bold">
                    {inputText.length}/15 CHARS
                  </span>
                </div>
              </div>

              {/* Security OTP keys with manual toggle and pull from sim button */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono font-bold text-[#8E9299] uppercase tracking-wider block">
                    {t.binaryInputLabel}
                  </label>
                  <button
                    onClick={handlePullSimKey}
                    className="text-[10px] text-[#FF00E5] hover:text-[#FF33EB] font-mono uppercase tracking-wider font-extrabold underline cursor-pointer bg-transparent border-none flex items-center gap-1 group active:scale-95 transition-transform"
                  >
                    <RefreshCw className="w-3 h-3 group-hover:rotate-180 transition-transform duration-500" />
                    <span>{t.useKeyFromSim}</span>
                  </button>
                </div>
                
                <input
                  type="text"
                  maxLength={24}
                  value={encryptionKey}
                  onChange={(e) => {
                    setEncryptionKey(e.target.value.replace(/[^0-1]/g, ''));
                    sound.playClick();
                  }}
                  className="w-full bg-[#0A0B0E] border border-orange-500/20 text-[#00F0FF] px-4 py-3 text-sm font-mono tracking-widest focus:outline-none focus:border-[#00F0FF] font-black hover:bg-[#14161A]/40 transition-colors"
                  placeholder="e.g. 11010"
                />
                
                <div className="text-[9px] text-[#8E9299] font-mono uppercase leading-tight">
                  * Key bits auto-cycle periodically to encrypt unlimited lengths.
                </div>
              </div>

              {/* Reset to Default values button */}
              <button
                onClick={() => {
                  sound.playClick();
                  setInputText('QUEST');
                  setEncryptionKey('110010');
                }}
                className="w-full py-2 bg-[#0A0B0E] hover:bg-[#1C1F26] text-slate-400 hover:text-white border border-[#2D3139] text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>LOAD DEMO PARAMS</span>
              </button>
            </div>

            {/* BB84 Generated Key Source Card (Requirement 6) */}
            <div className="backdrop-blur-md bg-gradient-to-br from-[#14161A] to-[#12242B] border border-cyan-500/30 p-5 rounded-none shadow-lg space-y-4 hover:border-cyan-400/50 transition-all duration-300">
              <div className="flex items-center gap-2 text-cyan-400">
                <span className="text-lg">🔑</span>
                <h4 className="font-extrabold text-xs uppercase tracking-widest font-mono">
                  BB84 GENERATED KEY
                </h4>
              </div>

              {/* Dynamic secret bits render from active configuration */}
              <div className="bg-[#0A0B0E] border border-cyan-500/20 py-2.5 px-3 text-center rounded-none relative">
                <span className="font-mono text-sm tracking-widest font-black text-[#00F0FF] select-all">
                  {encryptionKey || 'N/A'}
                </span>
                <span className="absolute -top-2 right-2 bg-cyan-900 border border-cyan-500/30 text-cyan-400 text-[7px] font-mono font-bold uppercase px-1 rounded-none scale-90">
                  SECURE_PAD
                </span>
              </div>

              <div className="space-y-1.5 text-[10px] font-mono text-slate-300">
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-500 font-extrabold">✓</span>
                  <span>Generated Successfully</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-500 font-extrabold">✓</span>
                  <span>Secure Quantum Key</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-500 font-extrabold">✓</span>
                  <span className="text-cyan-400 font-semibold">Ready for Encryption</span>
                </div>
              </div>

              <p className="text-[9px] text-[#8E9299] leading-relaxed font-mono">
                This secret key is physically formulated via fiber optic photon polarization states and safely stored inside Alice and Bob's terminals, rendering interception risks theoretical at best!
              </p>
            </div>

            {/* Security Status Panel (Requirement 7) */}
            <div className="backdrop-blur-md bg-[#14161A]/85 border border-[#2D3139] p-5 rounded-none shadow-lg text-center space-y-4 hover:border-emerald-500/30 transition-all duration-300">
              <div className="flex items-center justify-between pb-2 border-b border-[#2D3139]">
                <span className="font-extrabold text-xs text-[#8E9299] font-mono uppercase tracking-wider">
                  🔒 SECURITY STATUS
                </span>
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-500/30 px-1 text-[7px] font-mono font-bold rounded-none uppercase animate-pulse">
                  ACTIVE
                </span>
              </div>

              {/* Rotating glowing security shield indicator */}
              <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 border-2 border-dashed border-cyan-500/20 rounded-full animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-2 border border-emerald-500/40 rounded-full animate-[spin_6s_linear_infinite_reverse]" />
                <div className="absolute inset-4 bg-emerald-500/5 rounded-full flex flex-col items-center justify-center shadow-[inset_0_0_15px_rgba(16,185,129,0.1)]">
                  <span className="text-xl font-bold font-mono text-emerald-400 leading-none">98%</span>
                  <span className="text-[7px] font-mono text-emerald-400 tracking-wider uppercase font-bold mt-1">SECURE</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="font-mono text-xs text-white font-black uppercase tracking-wider">
                  Quantum Protected
                </div>
                <p className="text-[9px] text-[#8E9299] max-w-xs mx-auto leading-normal">
                  OTP guarantees theoretical infinity against standard decoders. The channel cannot be copied or deciphered!
                </p>
              </div>
            </div>

          </div>

          {/* MIDDLE COLUMN: Conversion steps diagram & Bit interactive cards block workspace */}
          <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
            
            {/* Visual Conversion Roadmap Pipeline Diagram (Requirement 3 & 12) */}
            <div className="backdrop-blur-md bg-[#14161A]/85 border border-[#2D3139] p-5 rounded-none shadow-lg space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-[#2D3139]">
                <h3 className="font-extrabold text-xs text-white uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <Activity className="w-4.5 h-4.5 text-[#00F0FF] animate-pulse" />
                  <span>OTP XOR PIPELINE CONVERSION FLOW</span>
                </h3>
                <span className="text-[9px] text-[#8E9299] font-mono uppercase tracking-wider">
                  CLICK NODES TO EXPLAIN
                </span>
              </div>

              <p className="text-[10px] text-slate-400 leading-normal font-sans">
                Below shows the exact flow format of the communication pipeline. <strong>Click on any stage</strong> to read the simplified, high-school-friendly tutorial from the Quantum Assistant!
              </p>

              {/* Responsive flow line container and nodes */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2 relative z-10">
                {[
                  { id: 'message', label: '1. MESSAGE', glyph: '🔤', color: 'border-slate-500 text-slate-300' },
                  { id: 'binary', label: '2. BINARY', glyph: '0️⃣1️⃣', color: 'border-cyan-500/40 text-cyan-300' },
                  { id: 'xor', label: '3. OTP XOR', glyph: '⊕', color: 'border-[#FF00E5]/40 text-[#FF00E5]' },
                  { id: 'cipher', label: '4. CIPHER HEX', glyph: '🔒', color: 'border-[#00F0FF]/40 text-[#00F0FF]' },
                  { id: 'decoded', label: '5. DECODED', glyph: '🔓', color: 'border-emerald-500/40 text-emerald-300' },
                ].map((node) => {
                  const isActive = activeExplainStep === node.id;
                  return (
                    <button
                      key={node.id}
                      onClick={() => {
                        sound.playClick();
                        setActiveExplainStep(node.id as StepType);
                      }}
                      className={`relative flex flex-col items-center justify-center p-3 text-center border transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-[#0A0B0E] border-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.25)] scale-[1.05] z-20'
                          : 'bg-[#14161A] border-[#2D3139]/60 hover:border-slate-400 scale-100'
                      }`}
                    >
                      {/* Active green spot light */}
                      {isActive && (
                        <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#00F0FF] rounded-full animate-ping" />
                      )}

                      <span className="text-lg mb-1 drop-shadow-md">{node.glyph}</span>
                      <span className="font-mono text-[9px] font-black tracking-wider uppercase">
                        {node.label}
                      </span>
                      <span className="text-[8px] opacity-70 mt-0.5 uppercase font-mono">
                        {isActive ? '● VIEWING' : '[INFO]'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic explanations cards (Requirement 12) */}
              <div className="bg-[#0A0B0E] border border-[#2D3139] p-4 text-left relative overflow-hidden">
                <div className="absolute top-1.5 right-1.5 font-mono text-[7px] text-slate-600 uppercase tracking-widest leading-none">
                  SYS_PIPELINE_EXPLAIN_NODE_V1
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00F0FF]" />
                    <h5 className="font-extrabold text-xs font-mono uppercase tracking-widest text-[#00F0FF]">
                      {activeExp.title}
                    </h5>
                    <span className="text-[9px] font-mono text-[#8E9299]">
                      ({activeExp.subtitle})
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {activeExp.body}
                  </p>

                  <div className="p-2 border border-[#2D3139]/50 bg-[#14161A]/40 text-[10px] font-mono text-emerald-400 uppercase tracking-wide">
                    {activeExp.bullet}
                  </div>
                </div>
              </div>
            </div>

            {/* OTP Key Visualizer with dynamic visual blocks (Requirement 5) */}
            <div className="backdrop-blur-md bg-[#14161A]/85 border border-[#2D3139] p-5 rounded-none shadow-lg space-y-4">
              <h3 className="font-extrabold text-xs text-white tracking-widest uppercase font-mono flex justify-between items-center pb-2 border-b border-[#2D3139]">
                <span>🔑 ONE-TIME PAD KEY EXPANSION VISUALIZER</span>
                <span className="text-[9px] bg-[#FF00E5]/15 text-[#FF00E5] px-1 border border-[#FF00E5]/30">
                  GLOW_ANIM : OK
                </span>
              </h3>

              <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                Computers take key segments bit-by-bit to overlay ASCII bytes. Below is your current OTP bit block register. Each bit of the active key glows and scales to reflect encryption cycles:
              </p>

              {/* Interactive Bit block cells */}
              <div className="flex flex-wrap items-center justify-center gap-3.5 py-2">
                {(encryptionKey.replace(/[^01]/g, '') || '1').split('').map((bit, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.15, rotate: 1 }}
                    className={`w-11 h-11 flex flex-col items-center justify-center border transition-all relative group select-none cursor-pointer ${
                      bit === '1' 
                        ? 'bg-cyan-950/40 border-[#00F0FF] text-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.18)]' 
                        : 'bg-slate-950/40 border-slate-700 text-slate-500'
                    }`}
                  >
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-widest absolute top-0.5 left-1 select-none text-[7px]">
                      BIT_0{idx}
                    </span>
                    <span className="text-base font-mono font-black mt-1">
                      {bit}
                    </span>
                    
                    {/* Glowing active halo for 1-states */}
                    {bit === '1' && (
                      <span className="absolute inset-0 bg-[#00F0FF]/5 rounded-none pointer-events-none group-hover:bg-[#00F0FF]/15 transition-all" />
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="text-[9.5px] font-mono block text-center text-[#8E9299]">
                💡 Hover on a bit block cell to see state registers. Toggle values in the "Transmission Controls" panel above!
              </div>
            </div>

            {/* Cipher Results Output Outpost Panel */}
            <div className="backdrop-blur-md bg-[#14161A]/85 border border-[#2D3139] p-5 rounded-none shadow-lg space-y-5">
              <h3 className="font-extrabold text-xs text-[#FF00E5] uppercase tracking-widest pb-2 border-b border-[#2D3139] font-mono flex justify-between items-center">
                <span>🔐 ENCRYPTED CIPHER OUTPOST</span>
                <span className="text-[9px] text-[#8E9299]">DECODER_NODE_ACTIVE</span>
              </h3>

              <div className="space-y-4">
                
                {/* Ciphertext results display boxes */}
                <div className="space-y-1.5 relative">
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#8E9299] uppercase tracking-wider">
                    <span>{t.encryptedHex} (FIBER_SIDE)</span>
                    <button
                      onClick={() => handleCopy(ciphertextHex, 'cipher')}
                      className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer bg-transparent border-none uppercase text-[10px] font-mono tracking-wide font-extrabold"
                    >
                      {copiedIndex === 'cipher' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">{t.copiedAlert}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#00F0FF]" />
                          <span>{t.copyResult}</span>
                        </>
                      )}
                    </button>
                  </div>
                  
                  <div className="w-full bg-[#0A0B0E] border border-red-500/30 rounded-none p-4 select-all font-mono font-black text-xl tracking-widest text-[#FF00E5] shadow-inner flex items-center min-h-[58px] hover:border-[#FF00E5] transition-colors">
                    {ciphertextHex || 'N/A_AWAITING_INPUT'}
                  </div>
                </div>

                {/* Decrypted plain text results display boxes */}
                <div className="space-y-1.5 relative">
                  <div className="flex justify-between items-center text-[10px] font-mono text-[#8E9299] uppercase tracking-wider">
                    <span>{t.decryptedText} (BOB_RECEIVE_DECRYPT)</span>
                    <button
                      onClick={() => handleCopy(decryptedOutput, 'plain')}
                      className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer bg-transparent border-none uppercase text-[10px] font-mono tracking-wide font-extrabold"
                    >
                      {copiedIndex === 'plain' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">{t.copiedAlert}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#00F0FF]" />
                          <span>{t.copyResult}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="w-full bg-[#0A0B0E] border border-cyan-500/30 rounded-none p-4 select-all font-mono font-black text-xl tracking-widest text-[#00F0FF] shadow-inner flex items-center min-h-[58px] hover:border-[#00F0FF] transition-colors">
                    {decryptedOutput || 'N/A_AWAITING_INPUT'}
                  </div>
                </div>

              </div>

              <div className="text-[10px] text-[#8E9299] font-mono uppercase tracking-wider bg-[#0a0b0e] p-3.5 rounded-none border border-[#2D3139] text-center">
                💡 {lang === 'th' ? 'การประเมิน XOR จะนำรหัส ASCII บิตข้อความและบิตคีย์กุญแจมาคำนวณแบบสลับบิตเพื่อรักษาความปลอดภัยขั้นสัมบูรณ์' : 'The XOR calculations map raw text character ASCII positions with sequential key segments protecting standard data.'}
              </div>
            </div>

          </div>

        </div>

        {/* Detailed Stream Logs layout representation */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Detailed Bit Stream logs visualization */}
          <div className="backdrop-blur-md bg-[#14161A]/85 border border-[#2D3139] p-5 rounded-none shadow-lg lg:col-span-2 space-y-4">
            <h3 className="font-extrabold text-xs text-white tracking-widest uppercase font-mono flex justify-between items-center">
              <span>📊 {t.binaryStreamViewer}</span>
              <span className="text-[9px] text-slate-500 uppercase tracking-widest">ASCII_REGISTERS</span>
            </h3>

            <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-2 divide-y divide-[#2D3139]/80 scrollbar-thin">
              {binaryLog.length > 0 ? (
                binaryLog.map((log, index) => (
                  <div key={index} className="pt-3.5 first:pt-0 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-white font-extrabold">
                        {lang === 'th' ? `ตัวอักษร: ${log.char}` : `Character Unit: ${log.char}`}
                      </span>
                      <span className="text-[#00F0FF] uppercase text-[11px] font-black">
                        ➡️ Bob Decoded: <strong className="text-[#FF00E5] font-black">{log.decChar}</strong>
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono font-medium">
                      <div className="bg-[#0A0B0E] p-2 border border-[#2D3139]/50 flex justify-between">
                        <span className="text-[#8E9299] uppercase text-[9px]">ASCII PLAIN:</span>
                        <span className="text-white font-black">{log.bin}</span>
                      </div>
                      <div className="bg-[#0A0B0E] p-2 border border-[#2D3139]/50 flex justify-between">
                        <span className="text-orange-400 uppercase text-[9px]">SECRET PAD:</span>
                        <span className="text-orange-400 font-extrabold">⊕ {log.keyBin}</span>
                      </div>
                      <div className="bg-[#0A0B0E] p-2 border border-[#FF00E5]/20 flex justify-between">
                        <span className="text-[#FF00E5] uppercase text-[9px]">CIPHER XOR:</span>
                        <span className="text-[#FF00E5] font-black">{log.xorBin}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#8E9299] text-center py-16">
                  Awaiting characters input sequence to compute registers stream...
                </div>
              )}
            </div>
          </div>

          {/* ASCII reference table sidecard */}
          <div className="backdrop-blur-md bg-[#14161A]/85 border border-[#2D3139] p-5 rounded-none shadow-lg lg:col-span-1 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-extrabold text-xs text-white tracking-widest flex items-center gap-1.5 uppercase font-mono">
                <HelpCircle className="w-4 h-4 text-[#00F0FF]" />
                {t.asciiChartTitle}
              </h3>

              <p className="text-[10px] text-[#8E9299] leading-relaxed font-sans">
                Below are the computer standards representation bytes for standard characters format:
              </p>

              <div className="grid grid-cols-2 gap-2.5 font-mono text-[10.5px]">
                {[
                  { char: 'H', dec: 72, bin: '01001000' },
                  { char: 'E', dec: 69, bin: '01000101' },
                  { char: 'L', dec: 76, bin: '01001100' },
                  { char: 'O', dec: 79, bin: '01001111' },
                ].map((sample) => (
                  <div
                    key={sample.char}
                    className="bg-[#0A0B0E] border border-[#2D3139] rounded-none p-2.5 text-center space-y-0.5 hover:border-[#8E9299]/50 transition-colors"
                  >
                    <div className="text-white font-extrabold text-xs">{sample.char}</div>
                    <div className="text-[#8E9299] text-[9px]">DEC: {sample.dec}</div>
                    <div className="text-[#00F0FF] font-black text-[9px] tracking-tight">{sample.bin}</div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[9px] text-[#8E9299] font-mono uppercase tracking-wide leading-tight mt-4 pt-4 border-t border-[#2D3139]">
              * ASCII (American Standard Code for Information Interchange) bridges characters with standard 8-bit digital bytes.
            </p>
          </div>

        </div>

      </div>

      {/* Floating Quantum Tutorial Assistant - Bottom Right (Requirement 9) */}
      <div className="fixed bottom-4 right-4 z-40 max-w-sm w-[340px] md:w-[380px]">
        <AnimatePresence>
          {isAssistantExpanded ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="bg-[#14161A]/95 backdrop-blur-md border border-[#00F0FF]/40 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.6)] flex gap-3 relative rounded-none text-left"
            >
              {/* Hot neon teal vertical decoration */}
              <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-[#00F0FF]" />

              <button
                onClick={() => {
                  sound.playClick();
                  setIsAssistantExpanded(false);
                }}
                className="absolute top-2 right-2.5 text-[9px] font-mono text-slate-500 hover:text-white cursor-pointer"
              >
                [X]
              </button>

              {/* Bot Avatar */}
              <div className="w-10 h-10 rounded-sm bg-[#0A0B0E] border border-[#00F0FF]/30 flex items-center justify-center shrink-0">
                <span className="text-xl">🤖</span>
              </div>

              {/* Speech box wrapper */}
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-1.5 justify-start">
                  <span className="text-[10px] font-mono font-black text-[#00F0FF] uppercase tracking-wider">
                    QUANTUM_ASSISTANT
                  </span>
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                </div>

                <div className="text-[11px] text-slate-300 leading-relaxed font-sans">
                  {lang === 'th' ? (
                    <>
                      สวัสดียอดฝีมือควอนตัม! ข้อความคำว่า <strong className="text-white">"{inputText || 'HELLO'}"</strong> ของคุณได้รับการเปลี่ยนสภาพเป็นบิตฐานสอง และทำงานสอดประสานกับรหัส <strong className="text-[#00F0FF]">{encryptionKey}</strong> (BB84 OTP Key) และปลายทองปลายทางผู้รับสามารถถอดและวิเคราะห์กลับมาได้อย่างเที่ยงตรงด้วยกระบวนการ XOR!
                    </>
                  ) : (
                    <>
                      Greetings student! Your message <strong className="text-white">"{inputText || 'HELLO'}"</strong> was securely converted into standard 8-bit ASCII binary representation. Then, it was instantly XOR-encrypted using the BB84-generated OTP key <strong className="text-[#00F0FF]">{encryptionKey}</strong>. The receiver successfully mapped it back with zero leaks!
                    </>
                  )}
                </div>

                <div className="text-[9.5px] text-[#FF00E5] font-mono font-bold uppercase tracking-wide">
                  ✦ Click stage nodes on the pipeline diagram to learn more!
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.button
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={() => {
                sound.playClick();
                setIsAssistantExpanded(true);
              }}
              className="bg-[#0A0B0E] border border-[#00F0FF] p-3 shadow-[0_0_15px_rgba(0,240,255,0.35)] hover:bg-[#14161A] text-white flex items-center gap-2 rounded-none font-mono text-xs uppercase tracking-wider font-extrabold cursor-pointer"
            >
              <Bot className="w-4 h-4 text-[#00F0FF]" />
              <span>ASK QUANTUM AI</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
