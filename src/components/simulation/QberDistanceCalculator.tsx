import React, { useMemo, useState } from 'react';
import { Activity, ShieldCheck, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const QberDistanceCalculator: React.FC = () => {
  const { language } = useLanguage();
  const isTh = language === 'th';

  const [distanceKm, setDistanceKm] = useState(40);
  const [eveRate, setEveRate] = useState(0); // 0 to 100%

  // Simple educational model:
  // fiber attenuation = 0.2 dB/km, dark count noise ~ 0.005 * (10^(loss/20)) capped reasonably
  const computePoint = (dKm: number, evePct: number) => {
    const transmittance = Math.pow(10, (-0.2 * dKm) / 10);
    const darkCountError = Math.min(0.45, 0.01 + (1 - transmittance) * 0.08 * (dKm / 100));
    const eveError = (evePct / 100) * 0.25;
    const qber = Math.min(0.5, darkCountError + eveError);

    // Binary entropy H2(x)
    const h2 = (x: number) => {
      if (x <= 0 || x >= 1) return 0;
      return -x * Math.log2(x) - (1 - x) * Math.log2(1 - x);
    };

    // Shor-Preskill asymptotic secret key fraction: max(0, 1 - 2*H2(QBER))
    const keyFraction = Math.max(0, 1 - 2 * h2(qber));
    const secretKeyRateKbps = +(transmittance * 500 * keyFraction).toFixed(2);
    return {
      distance: dKm,
      qberPct: +(qber * 100).toFixed(2),
      secretKeyRateKbps,
    };
  };

  const current = useMemo(() => computePoint(distanceKm, eveRate), [distanceKm, eveRate]);
  const isSecure = current.qberPct < 11.0;

  const curvePoints = useMemo(() => {
    const pts: { distance: number; qberPct: number }[] = [];
    for (let d = 0; d <= 200; d += 10) {
      pts.push(computePoint(d, eveRate));
    }
    return pts;
  }, [eveRate]);

  // SVG dimensions
  const width = 600;
  const height = 190;
  const padL = 42;
  const padR = 18;
  const padT = 16;
  const padB = 30;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;
  const maxQber = 40;

  const xOf = (d: number) => padL + (d / 200) * chartW;
  const yOf = (q: number) => padT + chartH - (Math.min(q, maxQber) / maxQber) * chartH;

  const pathD = curvePoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xOf(p.distance).toFixed(1)} ${yOf(p.qberPct).toFixed(1)}`)
    .join(' ');

  const thresholdY = yOf(11);

  return (
    <section className="rounded-2xl bg-[#12141a] border border-white/[0.08] p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-sky-400" />
          <h3 className="text-sm font-semibold text-zinc-100">
            {isTh ? 'กราฟคำนวณ QBER และอัตราสร้างกุญแจลับตามระยะทาง' : 'QBER & Secret Key Rate Calculator'}
          </h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border ${
            isSecure
              ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30'
              : 'bg-rose-950/60 text-rose-300 border-rose-500/30'
          }`}
        >
          {isSecure ? <ShieldCheck className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
          <span>{isSecure ? (isTh ? 'ปลอดภัย (< 11%)' : 'Secure (< 11%)') : (isTh ? 'ไม่ปลอดภัย (≥ 11%)' : 'Compromised (≥ 11%)')}</span>
        </span>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-zinc-400">{isTh ? 'ระยะทางสายไฟเบอร์' : 'Fiber Distance'}</span>
            <span className="text-zinc-100 font-semibold">{distanceKm} km</span>
          </div>
          <input
            type="range"
            min={0}
            max={200}
            step={5}
            value={distanceKm}
            onChange={(e) => setDistanceKm(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-zinc-400">{isTh ? 'อัตราการดักฟังของ Eve' : 'Eve Intercept Rate'}</span>
            <span className="text-zinc-100 font-semibold">{eveRate}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={eveRate}
            onChange={(e) => setEveRate(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg bg-[#0b0c0f] border border-white/[0.06] p-3">
          <div className="text-[11px] text-zinc-400 font-mono">QBER</div>
          <div className={`text-lg font-mono font-semibold ${isSecure ? 'text-emerald-400' : 'text-rose-400'}`}>
            {current.qberPct}%
          </div>
        </div>
        <div className="rounded-lg bg-[#0b0c0f] border border-white/[0.06] p-3">
          <div className="text-[11px] text-zinc-400 font-mono">Secret Key Rate</div>
          <div className="text-lg font-mono font-semibold text-zinc-100">
            {current.secretKeyRateKbps} <span className="text-xs text-zinc-400">kbps</span>
          </div>
        </div>
        <div className="rounded-lg bg-[#0b0c0f] border border-white/[0.06] p-3">
          <div className="text-[11px] text-zinc-400 font-mono">Shor-Preskill</div>
          <div className="text-lg font-mono font-semibold text-sky-400">11.0%</div>
        </div>
      </div>

      {/* SVG Curve */}
      <div className="overflow-x-auto rounded-lg bg-[#0b0c0f] border border-white/[0.06] p-3">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[420px] h-auto">
          {/* Y grid lines */}
          {[0, 10, 20, 30, 40].map((v) => (
            <g key={v}>
              <line
                x1={padL}
                y1={yOf(v)}
                x2={width - padR}
                y2={yOf(v)}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
              />
              <text x={padL - 8} y={yOf(v) + 4} textAnchor="end" fontSize="10" fill="#71717a" fontFamily="monospace">
                {v}%
              </text>
            </g>
          ))}

          {/* X labels */}
          {[0, 50, 100, 150, 200].map((d) => (
            <text
              key={d}
              x={xOf(d)}
              y={height - 8}
              textAnchor="middle"
              fontSize="10"
              fill="#71717a"
              fontFamily="monospace"
            >
              {d}km
            </text>
          ))}

          {/* Shor-Preskill 11% bound */}
          <line
            x1={padL}
            y1={thresholdY}
            x2={width - padR}
            y2={thresholdY}
            stroke="#f43f5e"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text x={width - padR} y={thresholdY - 5} textAnchor="end" fontSize="9.5" fill="#fb7185" fontFamily="monospace">
            11% Bound
          </text>

          {/* QBER Curve */}
          <path d={pathD} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />

          {/* Active point marker */}
          <circle
            cx={xOf(distanceKm)}
            cy={yOf(current.qberPct)}
            r="5"
            fill={isSecure ? '#34d399' : '#fb7185'}
            stroke="#0b0c0f"
            strokeWidth="2"
          />
        </svg>
      </div>
    </section>
  );
};
