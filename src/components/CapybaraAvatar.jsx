import React from 'react';
import { motion } from 'framer-motion';

/**
 * 4개 슬롯(bg, head, eyes, prop)을 레이어로 겹쳐 그리는 커스텀 SVG 카피바라
 */
export default function CapybaraAvatar({ equipped = {}, size = 180, onClick, interactive = false }) {
  const { bg = 'bg_meadow', head = null, eyes = null, prop = null } = equipped;

  return (
    <motion.div
      whileHover={interactive ? { scale: 1.05 } : undefined}
      whileTap={interactive ? { scale: 0.96 } : undefined}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center select-none ${
        interactive ? 'cursor-pointer' : ''
      }`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 220 220"
        className="w-full h-full rounded-3xl shadow-inner overflow-hidden"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 1. 배경 레이어 */}
        {bg === 'bg_meadow' && (
          <g>
            <rect width="220" height="220" fill="#d8f3dc" />
            <circle cx="178" cy="40" r="20" fill="#fde047" />
            <ellipse cx="110" cy="195" rx="130" ry="45" fill="#74c69d" />
            <circle cx="42" cy="176" r="4" fill="#fb7185" />
            <circle cx="182" cy="182" r="4" fill="#fbbf24" />
          </g>
        )}
        {bg === 'bg_onsen' && (
          <g>
            <rect width="220" height="220" fill="#fed7aa" />
            <rect y="140" width="220" height="80" fill="#38bdf8" opacity="0.75" />
            <ellipse cx="110" cy="145" rx="95" ry="14" fill="#bae6fd" opacity="0.6" />
            {/* 떠다니는 유자 */}
            <circle cx="38" cy="172" r="10" fill="#facc15" />
            <path d="M38 162 Q43 156 46 161" stroke="#16a34a" strokeWidth="2.5" fill="none" />
            <circle cx="182" cy="168" r="9" fill="#facc15" />
            {/* 온천 김 */}
            <path d="M40 95 Q32 80 42 65" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.65" />
            <path d="M180 95 Q188 80 178 65" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.65" />
          </g>
        )}
        {bg === 'bg_beach' && (
          <g>
            <rect width="220" height="220" fill="#7dd3fc" />
            <circle cx="46" cy="42" r="20" fill="#fde047" />
            <rect y="135" width="220" height="35" fill="#0284c7" />
            <rect y="165" width="220" height="55" fill="#fde68a" />
            {/* 야자수 */}
            <path d="M185 170 Q192 110 175 70" stroke="#92400e" strokeWidth="10" fill="none" />
            <ellipse cx="158" cy="70" rx="22" ry="7" transform="rotate(-20 158 70)" fill="#16a34a" />
            <ellipse cx="192" cy="72" rx="22" ry="7" transform="rotate(20 192 72)" fill="#16a34a" />
          </g>
        )}
        {bg === 'bg_space' && (
          <g>
            <rect width="220" height="220" fill="#1e1b4b" />
            <circle cx="35" cy="38" r="2.5" fill="#fef08a" />
            <circle cx="70" cy="24" r="1.8" fill="#ffffff" />
            <circle cx="165" cy="34" r="2.5" fill="#fef08a" />
            <circle cx="192" cy="70" r="1.8" fill="#ffffff" />
            <circle cx="30" cy="105" r="2" fill="#e9d5ff" />
            <circle cx="176" cy="135" r="18" fill="#a855f7" opacity="0.8" />
            <ellipse cx="176" cy="135" rx="30" ry="6" transform="rotate(-20 176 135)" stroke="#f0abfc" strokeWidth="3" fill="none" />
            <ellipse cx="110" cy="200" rx="120" ry="30" fill="#312e81" />
          </g>
        )}

        {/* 2. 카피바라 본체 (부드러운 둥실둥실 애니메이션) */}
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
        >
          {/* 귀 */}
          <ellipse cx="64" cy="78" rx="12" ry="15" transform="rotate(-15 64 78)" fill="#8d5b3a" />
          <ellipse cx="64" cy="80" rx="6" ry="8" transform="rotate(-15 64 80)" fill="#5c3a21" />
          <ellipse cx="156" cy="78" rx="12" ry="15" transform="rotate(15 156 78)" fill="#8d5b3a" />
          <ellipse cx="156" cy="80" rx="6" ry="8" transform="rotate(15 156 80)" fill="#5c3a21" />

          {/* 몸통 */}
          <ellipse cx="110" cy="162" rx="56" ry="42" fill="#a6724c" />
          {/* 발 */}
          <ellipse cx="76" cy="196" rx="14" ry="8" fill="#7c4f30" />
          <ellipse cx="144" cy="196" rx="14" ry="8" fill="#7c4f30" />

          {/* 머리 */}
          <rect x="56" y="72" width="108" height="80" rx="40" fill="#b8825a" />

          {/* 주둥이 */}
          <ellipse cx="110" cy="126" rx="34" ry="22" fill="#9c6644" />
          {/* 콧구멍 & 입 */}
          <ellipse cx="99" cy="120" rx="3.5" ry="2.5" fill="#3f2312" />
          <ellipse cx="121" cy="120" rx="3.5" ry="2.5" fill="#3f2312" />
          <path d="M110 123 L110 131" stroke="#3f2312" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M101 131 Q110 138 119 131" stroke="#3f2312" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* 볼터치 */}
          <ellipse cx="74" cy="120" rx="8" ry="5" fill="#fda4af" opacity="0.65" />
          <ellipse cx="146" cy="120" rx="8" ry="5" fill="#fda4af" opacity="0.65" />

          {/* 눈 */}
          <circle cx="82" cy="103" r="5.5" fill="#29180d" />
          <circle cx="80.5" cy="101.5" r="1.8" fill="#ffffff" />
          <circle cx="138" cy="103" r="5.5" fill="#29180d" />
          <circle cx="136.5" cy="101.5" r="1.8" fill="#ffffff" />

          {/* 3. 안경 슬롯 (eyes) */}
          {eyes === 'eyes_round' && (
            <g stroke="#334155" strokeWidth="3.2" fill="rgba(255,255,255,0.2)">
              <circle cx="82" cy="103" r="13" />
              <circle cx="138" cy="103" r="13" />
              <line x1="95" y1="103" x2="125" y2="103" />
            </g>
          )}
          {eyes === 'eyes_sunglasses' && (
            <g>
              <rect x="65" y="92" width="34" height="21" rx="6" fill="#0f172a" />
              <rect x="121" y="92" width="34" height="21" rx="6" fill="#0f172a" />
              <line x1="99" y1="100" x2="121" y2="100" stroke="#0f172a" strokeWidth="4" />
              <line x1="71" y1="97" x2="80" y2="97" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
              <line x1="127" y1="97" x2="136" y2="97" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}
          {eyes === 'eyes_star' && (
            <g fill="#facc15" stroke="#ca8a04" strokeWidth="2">
              <polygon points="82,88 86,97 96,97 88,103 91,113 82,107 73,113 76,103 68,97 78,97" />
              <polygon points="138,88 142,97 152,97 144,103 147,113 138,107 129,113 132,103 124,97 134,97" />
              <line x1="94" y1="100" x2="126" y2="100" stroke="#ca8a04" strokeWidth="3" />
            </g>
          )}
          {eyes === 'eyes_monocle' && (
            <g>
              <circle cx="138" cy="103" r="13" stroke="#eab308" strokeWidth="3.5" fill="rgba(254,249,195,0.25)" />
              <path d="M150 108 Q158 130 148 152" stroke="#eab308" strokeWidth="2" fill="none" strokeDasharray="3 2" />
            </g>
          )}

          {/* 4. 머리 슬롯 (head) */}
          {head === 'head_tangerine' && (
            <g>
              <circle cx="110" cy="60" r="16" fill="#fb923c" />
              <ellipse cx="110" cy="54" rx="5" ry="2.5" fill="#fdba74" opacity="0.6" />
              <path d="M110 44 Q118 34 126 40 Q117 47 110 44 Z" fill="#22c55e" />
            </g>
          )}
          {head === 'head_cap' && (
            <g>
              <path d="M68 76 Q110 34 152 76 Z" fill="#2563eb" />
              <path d="M64 76 Q118 68 172 78 Q120 84 64 76 Z" fill="#1d4ed8" />
              <circle cx="110" cy="52" r="4" fill="#93c5fd" />
            </g>
          )}
          {head === 'head_strawhat' && (
            <g>
              <ellipse cx="110" cy="72" rx="64" ry="12" fill="#fde047" stroke="#eab308" strokeWidth="2" />
              <path d="M74 70 Q110 35 146 70 Z" fill="#facc15" stroke="#eab308" strokeWidth="2" />
              <rect x="74" y="61" width="72" height="7" rx="3" fill="#ef4444" />
            </g>
          )}
          {head === 'head_gradcap' && (
            <g>
              <rect x="80" y="58" width="60" height="16" rx="4" fill="#1e293b" />
              <polygon points="110,36 164,54 110,70 56,54" fill="#0f172a" />
              <line x1="150" y1="58" x2="156" y2="82" stroke="#facc15" strokeWidth="3" />
              <circle cx="156" cy="84" r="4" fill="#facc15" />
            </g>
          )}
          {head === 'head_crown' && (
            <g>
              <polygon points="74,72 78,42 96,58 110,34 124,58 142,42 146,72" fill="#facc15" stroke="#ca8a04" strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="110" cy="56" r="4.5" fill="#ef4444" />
              <circle cx="88" cy="61" r="3.5" fill="#3b82f6" />
              <circle cx="132" cy="61" r="3.5" fill="#22c55e" />
            </g>
          )}

          {/* 5. 소품·옷 슬롯 (prop) */}
          {prop === 'prop_ribbon' && (
            <g>
              <polygon points="110,154 90,144 90,164" fill="#ef4444" />
              <polygon points="110,154 130,144 130,164" fill="#ef4444" />
              <circle cx="110" cy="154" r="6" fill="#b91c1c" />
            </g>
          )}
          {prop === 'prop_scarf' && (
            <g>
              <rect x="66" y="144" width="88" height="16" rx="8" fill="#e11d48" />
              <rect x="122" y="152" width="18" height="34" rx="5" fill="#be123c" />
              <line x1="74" y1="152" x2="146" y2="152" stroke="#fda4af" strokeWidth="2" strokeDasharray="6 6" />
            </g>
          )}
          {prop === 'prop_wand' && (
            <g>
              <line x1="164" y1="186" x2="184" y2="128" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
              <polygon
                points="186,112 190,122 200,122 192,128 195,138 186,132 177,138 180,128 172,122 182,122"
                fill="#facc15"
                stroke="#eab308"
                strokeWidth="1.5"
              />
            </g>
          )}
          {prop === 'prop_guitar' && (
            <g transform="rotate(-18 145 170)">
              <ellipse cx="145" cy="176" rx="18" ry="22" fill="#d97706" stroke="#92400e" strokeWidth="2" />
              <circle cx="145" cy="172" r="6" fill="#451a03" />
              <rect x="142" y="128" width="6" height="32" fill="#78350f" />
            </g>
          )}
        </motion.g>
      </svg>
    </motion.div>
  );
}
