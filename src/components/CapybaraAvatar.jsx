import React from 'react';
import { motion } from 'framer-motion';

const OUTLINE = '#3d2314';

/**
 * 굵은 외곽선과 통통한 실루엣으로 그린 커스텀 SVG 카피바라 아바타.
 * 4개 슬롯(bg, head, eyes, prop)을 체형 곡선에 맞춰 자연스럽게 레이어링한다.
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
        <defs>
          <linearGradient id="meadowSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>
          <linearGradient id="onsenWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="100%" stopColor="#fed7aa" />
          </linearGradient>
          <linearGradient id="spaceSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
        </defs>

        {/* 1. 배경 레이어 */}
        {bg === 'bg_meadow' && (
          <g>
            <rect width="220" height="220" fill="url(#meadowSky)" />
            <circle cx="178" cy="40" r="18" fill="#fde047" stroke="#facc15" strokeWidth="3" />
            <ellipse cx="48" cy="42" rx="18" ry="10" fill="#ffffff" opacity="0.85" />
            <ellipse cx="62" cy="44" rx="14" ry="8" fill="#ffffff" opacity="0.85" />
            <ellipse cx="110" cy="198" rx="135" ry="48" fill="#86efac" stroke="#22c55e" strokeWidth="2.5" />
            <circle cx="38" cy="176" r="4" fill="#fb7185" />
            <circle cx="182" cy="180" r="4" fill="#fbbf24" />
            <circle cx="168" cy="190" r="3" fill="#ffffff" />
          </g>
        )}

        {bg === 'bg_onsen' && (
          <g>
            <rect width="220" height="220" fill="url(#onsenWall)" />
            {/* 나무 벽 가로선 */}
            <line x1="0" y1="55" x2="220" y2="55" stroke="#fdba74" strokeWidth="2" opacity="0.6" />
            <line x1="0" y1="110" x2="220" y2="110" stroke="#fdba74" strokeWidth="2" opacity="0.6" />
            {/* 모락모락 김 */}
            <path d="M36 92 Q26 76 38 60 Q48 45 36 32" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
            <path d="M184 96 Q194 80 182 64 Q172 48 184 34" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
            {/* 뒤쪽 온천 물 */}
            <rect y="142" width="220" height="78" fill="#38bdf8" />
          </g>
        )}

        {bg === 'bg_beach' && (
          <g>
            <rect width="220" height="220" fill="#7dd3fc" />
            <circle cx="44" cy="40" r="18" fill="#fde047" stroke="#facc15" strokeWidth="3" />
            <rect y="132" width="220" height="32" fill="#0284c7" />
            <path d="M0 164 Q55 156 110 164 T220 164 L220 220 L0 220 Z" fill="#fde68a" />
            {/* 야자수 */}
            <path d="M188 172 Q194 114 176 70" stroke="#92400e" strokeWidth="10" strokeLinecap="round" fill="none" />
            <ellipse cx="156" cy="68" rx="22" ry="7" transform="rotate(-22 156 68)" fill="#16a34a" stroke={OUTLINE} strokeWidth="2" />
            <ellipse cx="194" cy="70" rx="22" ry="7" transform="rotate(20 194 70)" fill="#16a34a" stroke={OUTLINE} strokeWidth="2" />
          </g>
        )}

        {bg === 'bg_space' && (
          <g>
            <rect width="220" height="220" fill="url(#spaceSky)" />
            <circle cx="34" cy="36" r="2.5" fill="#fef08a" />
            <circle cx="72" cy="24" r="1.8" fill="#ffffff" />
            <circle cx="164" cy="34" r="2.8" fill="#fef08a" />
            <circle cx="192" cy="68" r="2" fill="#ffffff" />
            <circle cx="28" cy="108" r="2.2" fill="#e9d5ff" />
            {/* 토성 */}
            <circle cx="176" cy="126" r="16" fill="#c084fc" stroke="#e9d5ff" strokeWidth="2" />
            <ellipse cx="176" cy="126" rx="28" ry="6" transform="rotate(-18 176 126)" stroke="#f5d0fe" strokeWidth="3" fill="none" />
            <ellipse cx="110" cy="202" rx="125" ry="32" fill="#4338ca" />
          </g>
        )}

        {/* 2. 카피바라 본체 (통통하고 둥근 스티커 스타일) */}
        <motion.g
          animate={{ y: [0, -3.5, 0] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
        >
          {/* 바닥 그림자 (온천 제외) */}
          {bg !== 'bg_onsen' && (
            <ellipse cx="110" cy="197" rx="54" ry="10" fill="#000000" opacity="0.12" />
          )}

          {/* 귀 (뒤쪽 배치) */}
          <ellipse cx="72" cy="73" rx="11" ry="13" transform="rotate(-22 72 73)" fill="#c68b59" stroke={OUTLINE} strokeWidth="3.5" />
          <ellipse cx="72" cy="74" rx="5" ry="7" transform="rotate(-22 72 74)" fill="#7f4f24" />
          <ellipse cx="148" cy="73" rx="11" ry="13" transform="rotate(22 148 73)" fill="#c68b59" stroke={OUTLINE} strokeWidth="3.5" />
          <ellipse cx="148" cy="74" rx="5" ry="7" transform="rotate(22 148 74)" fill="#7f4f24" />

          {/* 통통한 몸통 + 머리 일체형 실루엣 */}
          <path
            d="M66 105 C64 72, 84 62, 110 62 C136 62, 156 72, 154 105 C168 128, 170 176, 150 190 C138 197, 82 197, 70 190 C50 176, 52 128, 66 105 Z"
            fill="#d49a6a"
            stroke={OUTLINE}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />

          {/* 배 하이라이트 */}
          <ellipse cx="110" cy="162" rx="34" ry="26" fill="#e6b88a" opacity="0.65" />

          {/* 발 (온천이 아닐 때) */}
          {bg !== 'bg_onsen' && (
            <g>
              <ellipse cx="78" cy="190" rx="13" ry="8" fill="#9c6644" stroke={OUTLINE} strokeWidth="3.2" />
              <ellipse cx="142" cy="190" rx="13" ry="8" fill="#9c6644" stroke={OUTLINE} strokeWidth="3.2" />
            </g>
          )}

          {/* 귀여운 짧은 앞발 2개 */}
          <path
            d="M78 144 C73 156, 82 166, 92 162 C98 159, 97 148, 92 142"
            fill="#c68b59"
            stroke={OUTLINE}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M142 144 C147 156, 138 166, 128 162 C122 159, 123 148, 128 142"
            fill="#c68b59"
            stroke={OUTLINE}
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* 볼터치 */}
          <ellipse cx="77" cy="112" rx="9" ry="5.5" fill="#fda4af" opacity="0.75" />
          <ellipse cx="143" cy="112" rx="9" ry="5.5" fill="#fda4af" opacity="0.75" />

          {/* 납작하고 둥근 주둥이 */}
          <ellipse cx="110" cy="117" rx="28" ry="19" fill="#a6724c" stroke={OUTLINE} strokeWidth="3.2" />
          {/* 콧구멍 & 미소 입선 */}
          <ellipse cx="101" cy="111" rx="3" ry="2.2" fill={OUTLINE} />
          <ellipse cx="119" cy="111" rx="3" ry="2.2" fill={OUTLINE} />
          <path d="M110 113 L110 121" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M101 122 Q106 126 110 121 Q114 126 119 122" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" fill="none" />

          {/* 온화한 반달 눈 (카피바라 특유의 느긋한 표정) */}
          <path d="M77 97 Q85 91 93 97" stroke={OUTLINE} strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <path d="M127 97 Q135 91 143 97" stroke={OUTLINE} strokeWidth="3.4" strokeLinecap="round" fill="none" />

          {/* 3. 안경 슬롯 (eyes) — 반달 눈 위치(85, 96 / 135, 96)에 정밀 배치 */}
          {eyes === 'eyes_round' && (
            <g stroke="#334155" strokeWidth="3.2" fill="rgba(255,255,255,0.28)">
              <circle cx="85" cy="96" r="13" />
              <circle cx="135" cy="96" r="13" />
              <path d="M98 95 Q110 91 122 95" fill="none" />
              <line x1="66" y1="95" x2="72" y2="95" />
              <line x1="148" y1="95" x2="154" y2="95" />
            </g>
          )}
          {eyes === 'eyes_sunglasses' && (
            <g>
              <rect x="68" y="85" width="34" height="21" rx="7" fill="#0f172a" stroke={OUTLINE} strokeWidth="2.5" />
              <rect x="118" y="85" width="34" height="21" rx="7" fill="#0f172a" stroke={OUTLINE} strokeWidth="2.5" />
              <line x1="102" y1="94" x2="118" y2="94" stroke={OUTLINE} strokeWidth="4" />
              <line x1="74" y1="91" x2="84" y2="91" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="124" y1="91" x2="134" y2="91" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
          {eyes === 'eyes_star' && (
            <g fill="#facc15" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round">
              <polygon points="85,81 89,90 99,90 91,96 94,106 85,100 76,106 79,96 71,90 81,90" />
              <polygon points="135,81 139,90 149,90 141,96 144,106 135,100 126,106 129,96 121,90 131,90" />
              <line x1="97" y1="93" x2="123" y2="93" stroke={OUTLINE} strokeWidth="3" />
            </g>
          )}
          {eyes === 'eyes_monocle' && (
            <g>
              <circle cx="135" cy="96" r="13" stroke="#eab308" strokeWidth="3.5" fill="rgba(254,249,195,0.28)" />
              <path d="M148 102 Q156 125 145 148" stroke="#ca8a04" strokeWidth="2.2" fill="none" strokeDasharray="3 2" />
            </g>
          )}

          {/* 4. 머리 슬롯 (head) — 정수리(y=62)에 밀착 */}
          {head === 'head_tangerine' && (
            <g>
              <circle cx="110" cy="50" r="15" fill="#fb923c" stroke={OUTLINE} strokeWidth="3.2" />
              <ellipse cx="105" cy="45" rx="4" ry="2" transform="rotate(-20 105 45)" fill="#fed7aa" />
              <path d="M110 35 Q119 25 127 32 Q118 39 110 35 Z" fill="#22c55e" stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="round" />
            </g>
          )}
          {head === 'head_cap' && (
            <g>
              <path d="M72 68 Q110 30 148 68 Z" fill="#3b82f6" stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="round" />
              <path d="M68 68 Q120 60 168 70 Q118 76 68 68 Z" fill="#1d4ed8" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
              <circle cx="110" cy="45" r="3.5" fill="#fef08a" stroke={OUTLINE} strokeWidth="2" />
            </g>
          )}
          {head === 'head_strawhat' && (
            <g>
              <ellipse cx="110" cy="64" rx="58" ry="11" fill="#fde047" stroke={OUTLINE} strokeWidth="3.2" />
              <path d="M78 62 Q110 30 142 62 Z" fill="#facc15" stroke={OUTLINE} strokeWidth="3.2" strokeLinejoin="round" />
              <path d="M79 56 Q110 61 141 56" stroke="#ef4444" strokeWidth="6" fill="none" />
            </g>
          )}
          {head === 'head_gradcap' && (
            <g>
              <rect x="83" y="50" width="54" height="14" rx="4" fill="#1e293b" stroke={OUTLINE} strokeWidth="3" />
              <polygon points="110,28 160,46 110,62 60,46" fill="#0f172a" stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round" />
              <line x1="148" y1="50" x2="154" y2="76" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
              <circle cx="154" cy="78" r="4.5" fill="#facc15" stroke={OUTLINE} strokeWidth="2" />
            </g>
          )}
          {head === 'head_crown' && (
            <g>
              <polygon
                points="78,64 81,36 97,50 110,28 123,50 139,36 142,64"
                fill="#facc15"
                stroke={OUTLINE}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <circle cx="110" cy="49" r="4" fill="#ef4444" stroke={OUTLINE} strokeWidth="1.5" />
              <circle cx="91" cy="53" r="3" fill="#3b82f6" stroke={OUTLINE} strokeWidth="1.5" />
              <circle cx="129" cy="53" r="3" fill="#22c55e" stroke={OUTLINE} strokeWidth="1.5" />
            </g>
          )}

          {/* 5. 소품·옷 슬롯 (prop) */}
          {prop === 'prop_ribbon' && (
            <g stroke={OUTLINE} strokeWidth="2.8" strokeLinejoin="round">
              <polygon points="110,141 90,132 90,150" fill="#fb7185" />
              <polygon points="110,141 130,132 130,150" fill="#fb7185" />
              <circle cx="110" cy="141" r="5.5" fill="#e11d48" />
            </g>
          )}
          {prop === 'prop_scarf' && (
            <g stroke={OUTLINE} strokeWidth="3" strokeLinejoin="round">
              <rect x="70" y="132" width="80" height="15" rx="7.5" fill="#ef4444" />
              <rect x="120" y="140" width="16" height="32" rx="5" fill="#dc2626" />
              <line x1="78" y1="139.5" x2="142" y2="139.5" stroke="#fecdd3" strokeWidth="2.2" strokeDasharray="6 6" />
            </g>
          )}
          {prop === 'prop_wand' && (
            <g>
              <line x1="144" y1="168" x2="180" y2="118" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" />
              <polygon
                points="183,100 187,111 198,111 189,117 192,128 183,121 174,128 177,117 168,111 179,111"
                fill="#facc15"
                stroke={OUTLINE}
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>
          )}
          {prop === 'prop_guitar' && (
            <g transform="rotate(-18 144 162)" stroke={OUTLINE} strokeWidth="2.8">
              <ellipse cx="144" cy="168" rx="17" ry="21" fill="#d97706" />
              <circle cx="144" cy="164" r="5.5" fill="#451a03" />
              <rect x="141" y="122" width="6" height="30" rx="2" fill="#78350f" />
            </g>
          )}
        </motion.g>

        {/* 6. 유자 온천 앞쪽 물결 + 떠다니는 유자 & 오리 (카피바라 하체를 자연스럽게 덮음) */}
        {bg === 'bg_onsen' && (
          <g>
            <path
              d="M0 156 Q27 148 55 156 T110 156 T165 156 T220 156 L220 220 L0 220 Z"
              fill="#38bdf8"
              opacity="0.92"
            />
            <path
              d="M0 156 Q27 148 55 156 T110 156 T165 156 T220 156"
              stroke="#e0f2fe"
              strokeWidth="3"
              fill="none"
            />
            {/* 떠다니는 유자 2개 */}
            <circle cx="40" cy="184" r="9.5" fill="#facc15" stroke={OUTLINE} strokeWidth="2.4" />
            <path d="M40 174 Q45 168 48 173" stroke="#16a34a" strokeWidth="2.2" fill="none" />
            <circle cx="182" cy="180" r="8.5" fill="#facc15" stroke={OUTLINE} strokeWidth="2.4" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
