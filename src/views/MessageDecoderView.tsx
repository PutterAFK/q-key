import React, { useState } from 'react';
import { 
  Lock, 
  Unlock, 
  Key, 
  FileText, 
  AlertTriangle, 
  Copy, 
  Check, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { textToBinary, binaryToText, xorBinary, binaryToHex, generateRandomKey } from '../services/cryptoEngine';
import { useLanguage } from '../context/LanguageContext';

interface MessageDecoderViewProps {
  initialKey?: string;
  onOpenAi: () => void;
}

export const MessageDecoderView: React.FC<MessageDecoderViewProps> = ({
  initialKey = '',
  onOpenAi,
}) => {
  const { t } = useLanguage();
  const [inputText, setInputText] = useState('QUANTUM KEY DISTRIBUTION');
  const [secretKey, setSecretKey] = useState(
    initialKey || generateRandomKey(textToBinary('QUANTUM KEY DISTRIBUTION').length)
  );
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const messageBinary = textToBinary(inputText);

  // If secret key is shorter than binary text, pad or warn
  const isKeyShort = secretKey.length < messageBinary.length;
  const effectiveKey = isKeyShort
    ? secretKey.padEnd(messageBinary.length, '0')
    : secretKey.slice(0, messageBinary.length);

  const ciphertextBinary = xorBinary(messageBinary, effectiveKey);
  const ciphertextHex = binaryToHex(ciphertextBinary);
  const decryptedBinary = xorBinary(ciphertextBinary, effectiveKey);
  const decryptedText = binaryToText(decryptedBinary);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleGenerateFreshKey = () => {
    setSecretKey(generateRandomKey(messageBinary.length));
  };

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400 mb-1">
            {t('dec.kicker')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('dec.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t('dec.desc')}
          </p>
        </div>

        <button
          onClick={onOpenAi}
          className="px-3.5 py-2 rounded-lg bg-purple-950/70 hover:bg-purple-900 text-purple-200 border border-purple-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>{t('dec.ask_crypto_ai')}</span>
        </button>
      </div>

      {/* Educational Demonstration Notice */}
      <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold">{t('dec.demo_badge')}</div>
          <p className="text-amber-200/90 leading-relaxed">
            {t('dec.demo_desc')}
          </p>
        </div>
      </div>

      {/* Main Grid: Input, Key, Ciphertext, Decryption */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Card 1: Plaintext Message Input */}
        <div className="p-6 rounded-xl bg-[#111A2E] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-400 font-semibold flex items-center gap-1.5">
              <FileText className="w-4 h-4" /> {t('dec.card1_title')}
            </span>
            <span className="text-slate-400">
              {inputText.length} {t('dec.chars')} · {messageBinary.length} {t('dec.bits')}
            </span>
          </div>

          <textarea
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              if (secretKey.length < textToBinary(e.target.value).length) {
                setSecretKey(generateRandomKey(textToBinary(e.target.value).length));
              }
            }}
            rows={3}
            className="w-full bg-[#0A0F1F] border border-slate-700 rounded-lg p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono transition-colors"
            placeholder={t('dec.placeholder')}
          />

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>{t('dec.ascii_binary')}</span>
              <button
                onClick={() => handleCopy(messageBinary, 'msgBin')}
                className="hover:text-cyan-300 flex items-center gap-1"
              >
                {copiedField === 'msgBin' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedField === 'msgBin' ? t('dec.copied') : t('dec.copy')}</span>
              </button>
            </div>
            <div className="p-2.5 rounded bg-[#0A0F1F] border border-slate-800 font-mono text-[11px] text-cyan-300 break-all max-h-24 overflow-y-auto">
              {messageBinary || 'Empty string'}
            </div>
          </div>
        </div>

        {/* Card 2: Shared Secret Key (K) */}
        <div className="p-6 rounded-xl bg-[#111A2E] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-purple-400 font-semibold flex items-center gap-1.5">
              <Key className="w-4 h-4" /> {t('dec.card2_title')}
            </span>
            <button
              onClick={handleGenerateFreshKey}
              className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t('dec.gen_quantum_key')}</span>
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>{t('dec.key_len')} {secretKey.length} {t('dec.bits')} {isKeyShort && <span className="text-amber-400">{t('dec.padded_match')}</span>}</span>
              <button
                onClick={() => handleCopy(effectiveKey, 'keyBin')}
                className="hover:text-cyan-300 flex items-center gap-1"
              >
                {copiedField === 'keyBin' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedField === 'keyBin' ? t('dec.copied') : t('dec.copy')}</span>
              </button>
            </div>
            <div className="p-2.5 rounded bg-[#0A0F1F] border border-slate-800 font-mono text-[11px] text-purple-300 break-all max-h-24 overflow-y-auto">
              {effectiveKey}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#0A0F1F] border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>{t('dec.key_entropy')}</span>
            <span className="text-emerald-400 font-mono font-medium">{t('dec.shannon_met')}</span>
          </div>
        </div>

        {/* Card 3: XOR Encryption -> Ciphertext (C) */}
        <div className="p-6 rounded-xl bg-[#111A2E] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-sky-400 font-semibold flex items-center gap-1.5">
              <Lock className="w-4 h-4" /> {t('dec.card3_title')}
            </span>
            <button
              onClick={() => handleCopy(ciphertextHex, 'hex')}
              className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              {copiedField === 'hex' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{t('dec.copy_hex')}</span>
            </button>
          </div>

          <div className="space-y-2 text-xs font-mono">
            <div>
              <div className="text-[10px] text-slate-400 mb-1">{t('dec.hex_repr')}</div>
              <div className="p-2.5 rounded bg-[#0A0F1F] border border-slate-800 text-sky-300 break-all">
                {ciphertextHex || 'N/A'}
              </div>
            </div>

            <div>
              <div className="text-[10px] text-slate-400 mb-1">{t('dec.raw_bin')}</div>
              <div className="p-2.5 rounded bg-[#0A0F1F] border border-slate-800 text-slate-400 break-all max-h-24 overflow-y-auto text-[11px]">
                {ciphertextBinary || 'N/A'}
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-400">
            {t('dec.zero_info_note')}
          </p>
        </div>

        {/* Card 4: XOR Decryption Verification (M' = C ⊕ K) */}
        <div className="p-6 rounded-xl bg-[#111A2E] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
              <Unlock className="w-4 h-4" /> {t('dec.card4_title')}
            </span>
            <span className="text-emerald-400 font-mono text-[11px]">
              {t('dec.exact_inversion')}
            </span>
          </div>

          <div className="space-y-2 text-xs font-mono">
            <div>
              <div className="text-[10px] text-slate-400 mb-1">{t('dec.recovered_string')}</div>
              <div className="p-2.5 rounded bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 font-bold text-sm">
                {decryptedText || '—'}
              </div>
            </div>

            <div>
              <div className="text-[10px] text-slate-400 mb-1">{t('dec.decrypted_binary')}</div>
              <div className="p-2.5 rounded bg-[#0A0F1F] border border-slate-800 text-slate-400 break-all max-h-24 overflow-y-auto text-[11px]">
                {decryptedBinary}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#0A0F1F] border border-slate-800 text-[11px] text-slate-400">
            {t('dec.xor_math')}
          </div>
        </div>

      </div>

    </div>
  );
};
