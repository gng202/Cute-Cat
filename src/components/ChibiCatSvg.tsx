import React from 'react';
import { CAT_MAP } from '../data/cafeData';
import type { CatExpression, CatId, CatOutfit } from '../types';

interface ChibiCatSvgProps {
  catId: CatId;
  outfit: CatOutfit;
  expression?: CatExpression;
  animated?: boolean;
  className?: string;
  size?: number | string;
  svgRef?: React.Ref<SVGSVGElement>;
}

const INK = '#664652';

export const ChibiCatSvg: React.FC<ChibiCatSvgProps> = ({
  catId,
  outfit,
  expression = 'happy',
  animated = true,
  className = '',
  size,
  svgRef,
}) => {
  const cat = CAT_MAP[catId];
  const isFold = cat.pattern === 'fold';

  const renderAura = () => {
    switch (outfit.aura) {
      case 'snow':
        return (
          <g opacity="0.9">
            <g className={animated ? 'animate-sparkle' : ''} style={{ animationDelay: '0s' }}>
              <circle cx="42" cy="68" r="5" fill="#ffffff" stroke="#c8d8ff" strokeWidth="1.5" />
              <path d="M42 61 V75 M35 68 H49" stroke="#d0e1ff" strokeWidth="1.4" strokeLinecap="round" />
            </g>
            <g className={animated ? 'animate-sparkle' : ''} style={{ animationDelay: '0.8s' }}>
              <circle cx="204" cy="76" r="4.5" fill="#ffffff" stroke="#d7c9ff" strokeWidth="1.5" />
              <path d="M204 70 V82 M198 76 H210" stroke="#d7c9ff" strokeWidth="1.3" strokeLinecap="round" />
            </g>
            <circle cx="52" cy="172" r="4" fill="#e9f6ff" />
            <circle cx="195" cy="158" r="3.5" fill="#fff0f7" />
            <circle cx="182" cy="44" r="3" fill="#ffffff" stroke="#cde7ff" strokeWidth="1.2" />
          </g>
        );
      case 'hearts':
        return (
          <g>
            <path
              d="M42 84 C42 78 34 76 34 83 C34 89 42 93 42 96 C42 93 50 89 50 83 C50 76 42 78 42 84 Z"
              fill="#ff9ec8"
              className={animated ? 'animate-float-slow' : ''}
            />
            <path
              d="M202 74 C202 69 195 68 195 73 C195 78 202 82 202 84 C202 82 209 78 209 73 C209 68 202 69 202 74 Z"
              fill="#ffb7d5"
              className={animated ? 'animate-float-slow' : ''}
              style={{ animationDelay: '0.6s' }}
            />
            <path
              d="M192 154 C192 150 187 149 187 153 C187 157 192 160 192 162 C192 160 197 157 197 153 C197 149 192 150 192 154 Z"
              fill="#f792bf"
            />
          </g>
        );
      case 'sparkles':
        return (
          <g>
            <path
              d="M44 68 L47 77 L56 80 L47 83 L44 92 L41 83 L32 80 L41 77 Z"
              fill="#ffd977"
              stroke="#e9b24c"
              strokeWidth="1.2"
              className={animated ? 'animate-sparkle' : ''}
            />
            <path
              d="M198 64 L200 71 L207 73 L200 75 L198 82 L196 75 L189 73 L196 71 Z"
              fill="#ffe48f"
              stroke="#e9b24c"
              strokeWidth="1.1"
              className={animated ? 'animate-sparkle' : ''}
              style={{ animationDelay: '0.7s' }}
            />
            <path
              d="M52 166 L54 171 L59 173 L54 175 L52 180 L50 175 L45 173 L50 171 Z"
              fill="#ffb7d5"
            />
            <path
              d="M196 150 L198 156 L204 158 L198 160 L196 166 L194 160 L188 158 L194 156 Z"
              fill="#b8f2e6"
            />
          </g>
        );
      case 'fairy':
        return (
          <g>
            <path
              d="M28 54 Q120 22 212 54"
              fill="none"
              stroke="#b898a8"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {[
              { x: 46, y: 47, c: '#ffb7d5' },
              { x: 82, y: 39, c: '#ffe082' },
              { x: 120, y: 36, c: '#b8f2e6' },
              { x: 158, y: 39, c: '#d8c7ff' },
              { x: 194, y: 47, c: '#ffcf96' },
            ].map((b, i) => (
              <g key={i} className={animated ? 'animate-fairy' : ''} style={{ animationDelay: `${i * 0.35}s` }}>
                <circle cx={b.x} cy={b.y + 5} r="8" fill={b.c} opacity="0.35" />
                <circle cx={b.x} cy={b.y + 5} r="4.8" fill={b.c} stroke={INK} strokeWidth="1.4" />
              </g>
            ))}
          </g>
        );
      case 'aurora':
        return (
          <g opacity="0.72">
            <ellipse cx="120" cy="126" rx="96" ry="86" fill="url(#auroraGrad)" />
            <path
              d="M42 62 L44.5 69 L52 71.5 L44.5 74 L42 81 L39.5 74 L32 71.5 L39.5 69 Z"
              fill="#fff7c2"
            />
            <path
              d="M198 66 L200 72 L206 74 L200 76 L198 82 L196 76 L190 74 L196 72 Z"
              fill="#fff7c2"
            />
          </g>
        );
      case 'santa-stars':
        return (
          <g>
            <circle cx="120" cy="128" r="92" fill="none" stroke="#ffd97d" strokeWidth="2.4" strokeDasharray="6 7" opacity="0.85" />
            <circle cx="120" cy="128" r="82" fill="url(#goldHaloGrad)" opacity="0.45" />
            {[
              [44, 72],
              [196, 72],
              [36, 148],
              [204, 148],
              [120, 34],
            ].map(([cx, cy], idx) => (
              <path
                key={idx}
                d={`M${cx} ${cy - 7} L${cx + 2.2} ${cy - 2.2} L${cx + 7} ${cy} L${cx + 2.2} ${cy + 2.2} L${cx} ${cy + 7} L${cx - 2.2} ${cy + 2.2} L${cx - 7} ${cy} L${cx - 2.2} ${cy - 2.2} Z`}
                fill="#ffe07a"
                stroke="#e0a93d"
                strokeWidth="1"
              />
            ))}
          </g>
        );
      default:
        return null;
    }
  };

  const renderCapeBehind = () => {
    if (outfit.scarf !== 'royal-cape') return null;
    return (
      <g>
        <path
          d="M72 152 Q52 184 56 210 Q120 222 184 210 Q188 184 168 152 Z"
          fill="#ff8db8"
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M57 205 Q120 218 183 205"
          fill="none"
          stroke="#fff9f5"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>
    );
  };

  const renderEars = () => {
    if (isFold) {
      return (
        <g className={animated ? 'animate-ear-twitch' : ''}>
          {/* Folded left ear */}
          <path
            d="M66 90 Q54 68 82 71 Q90 73 91 84 Q78 88 66 90 Z"
            fill={cat.coatColor}
            stroke={INK}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M72 84 Q69 77 83 78" fill="none" stroke={cat.earInnerColor} strokeWidth="3.5" strokeLinecap="round" />
          {/* Folded right ear */}
          <path
            d="M174 90 Q186 68 158 71 Q150 73 149 84 Q162 88 174 90 Z"
            fill={cat.coatColor}
            stroke={INK}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M168 84 Q171 77 157 78" fill="none" stroke={cat.earInnerColor} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    }

    const leftEarFill =
      cat.pattern === 'siamese' || cat.pattern === 'ragdoll' || cat.pattern === 'cloud'
        ? cat.accentColor
        : cat.pattern === 'calico'
          ? cat.accentColor
          : cat.coatColor;
    const rightEarFill =
      cat.pattern === 'siamese' || cat.pattern === 'ragdoll' || cat.pattern === 'cloud'
        ? cat.accentColor
        : cat.pattern === 'calico'
          ? '#d6c6eb'
          : cat.coatColor;

    return (
      <g className={animated ? 'animate-ear-twitch' : ''}>
        {/* Left ear */}
        <path
          d="M68 96 L63 58 Q63 50 72 54 L99 73 Z"
          fill={leftEarFill}
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {cat.pattern === 'cloud' && (
          <path d="M68 96 L65 74 Q80 78 94 78 Z" fill={cat.coatColor} />
        )}
        <path d="M72 87 L70 64 L90 77 Z" fill={cat.earInnerColor} />
        {/* Right ear */}
        <path
          d="M172 96 L177 58 Q177 50 168 54 L141 73 Z"
          fill={rightEarFill}
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {cat.pattern === 'cloud' && (
          <path d="M172 96 L175 74 Q160 78 146 78 Z" fill={cat.coatColor} />
        )}
        <path d="M168 87 L170 64 L150 77 Z" fill={cat.earInnerColor} />
      </g>
    );
  };

  const renderCoatMarkings = () => {
    switch (cat.pattern) {
      case 'cloud':
        return (
          <g>
            {/* Fluffy cotton-candy forehead swirl & rosy cream belly cloud */}
            <path
              d="M107 74 Q114 66 121 73 Q127 67 133 75 Q125 81 119 78 Q112 81 107 74 Z"
              fill="#ffd6ea"
              opacity="0.88"
            />
            <ellipse cx="86" cy="113" rx="14" ry="9" fill="#ffd9eb" opacity="0.55" />
            <ellipse cx="154" cy="113" rx="14" ry="9" fill="#ffd9eb" opacity="0.55" />
            {/* Soft heart-cream belly patch */}
            <ellipse cx="120" cy="184" rx="27" ry="20" fill="#ffffff" opacity="0.9" />
            <path
              d="M120 176 C120 172.5 115 172 115 176 C115 179.5 120 182.5 120 184 C120 182.5 125 179.5 125 176 C125 172 120 172.5 120 176 Z"
              fill="#ffb7d5"
              opacity="0.7"
            />
          </g>
        );
      case 'ragdoll':
        return (
          <g>
            {/* Soft toasted cocoa mask smudge around cheeks/ears */}
            <ellipse cx="90" cy="112" rx="18" ry="12" fill={cat.accentColor} opacity="0.28" />
            <ellipse cx="150" cy="112" rx="18" ry="12" fill={cat.accentColor} opacity="0.28" />
            <ellipse cx="120" cy="184" rx="26" ry="20" fill="#ffffff" opacity="0.85" />
          </g>
        );
      case 'calico':
        return (
          <g>
            <path d="M74 88 Q96 74 108 94 Q92 106 72 104 Z" fill={cat.accentColor} opacity="0.85" />
            <path d="M142 80 Q168 82 172 105 Q150 108 140 94 Z" fill="#cbb9e8" opacity="0.8" />
            <ellipse cx="148" cy="184" rx="14" ry="11" fill={cat.accentColor} opacity="0.7" />
            <ellipse cx="92" cy="190" rx="11" ry="9" fill="#cbb9e8" opacity="0.7" />
          </g>
        );
      case 'tabby':
        return (
          <g stroke={cat.accentColor} strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M120 76 V89" />
            <path d="M110 78 L113 89" />
            <path d="M130 78 L127 89" />
            <path d="M68 112 L79 114" />
            <path d="M68 122 L78 122" />
            <path d="M172 112 L161 114" />
            <path d="M172 122 L162 122" />
          </g>
        );
      case 'fold':
        return (
          <g stroke={cat.accentColor} strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.75">
            <path d="M112 79 Q120 84 128 79" />
            <path d="M114 87 Q120 91 126 87" />
            <ellipse cx="120" cy="184" rx="24" ry="18" fill="#f4efff" stroke="none" />
          </g>
        );
      case 'tuxedo':
        return (
          <g>
            {/* White muzzle blaze */}
            <path
              d="M120 105 Q102 122 92 138 Q120 152 148 138 Q138 122 120 105 Z"
              fill={cat.accentColor}
            />
            {/* White bib */}
            <ellipse cx="120" cy="182" rx="26" ry="22" fill={cat.accentColor} />
          </g>
        );
      case 'siamese':
        return (
          <g>
            <ellipse cx="120" cy="119" rx="34" ry="22" fill={cat.accentColor} opacity="0.32" />
            <ellipse cx="120" cy="123" rx="18" ry="12" fill={cat.accentColor} opacity="0.35" />
          </g>
        );
    }
  };

  const renderEyes = () => {
    if (expression === 'blush' || expression === 'cozy') {
      return (
        <g stroke={INK} strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M87 118 Q96 108 105 118" />
          <path d="M135 118 Q144 108 153 118" />
        </g>
      );
    }

    if (expression === 'wink') {
      return (
        <g>
          {/* Open left eye */}
          <g className={animated ? 'animate-cat-blink' : ''}>
            <circle cx="96" cy="116" r="9.2" fill={INK} />
            <circle cx="96" cy="117" r="6" fill={cat.eyeColor} />
            <circle cx="96" cy="115.5" r="3.4" fill={INK} />
            <circle cx="92.5" cy="112" r="3" fill="#ffffff" />
            <circle cx="99.5" cy="119" r="1.4" fill="#ffffff" />
          </g>
          {/* Winking right eye */}
          <path d="M135 117 Q144 108 153 117" stroke={INK} strokeWidth="3.4" strokeLinecap="round" fill="none" />
        </g>
      );
    }

    if (expression === 'sparkle') {
      return (
        <g>
          {[96, 144].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="116" r="10" fill={INK} />
              <circle cx={cx} cy="117" r="6.8" fill={cat.eyeColor} />
              <circle cx={cx} cy="116" r="3.6" fill={INK} />
              {/* Big star highlight */}
              <path
                d={`M${cx - 3} 109 L${cx - 1.7} 112.2 L${cx + 1.5} 113.5 L${cx - 1.7} 114.8 L${cx - 3} 118 L${cx - 4.3} 114.8 L${cx - 7.5} 113.5 L${cx - 4.3} 112.2 Z`}
                fill="#ffffff"
              />
              <circle cx={cx + 3.5} cy="120" r="1.8" fill="#fff7c2" />
            </g>
          ))}
        </g>
      );
    }

    // Default 'happy'
    return (
      <g className={animated ? 'animate-cat-blink' : ''}>
        {[96, 144].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="116" r="9.2" fill={INK} />
            <circle cx={cx} cy="117.2" r="6" fill={cat.eyeColor} />
            <circle cx={cx} cy="116" r="3.4" fill={INK} />
            <circle cx={cx - 3.2} cy="112.2" r="3" fill="#ffffff" />
            <circle cx={cx + 3.2} cy="119.2" r="1.5" fill="#ffffff" />
          </g>
        ))}
      </g>
    );
  };

  const renderFaceAccessories = () => {
    const blushOpacity = expression === 'blush' ? 0.95 : 0.72;
    return (
      <g>
        {/* Base rosy blush always softly present */}
        <ellipse cx="79" cy="127" rx="9.5" ry="5.5" fill="#ff9bc4" opacity={blushOpacity} />
        <ellipse cx="161" cy="127" rx="9.5" ry="5.5" fill="#ff9bc4" opacity={blushOpacity} />

        {outfit.face === 'star-freckles' && (
          <g fill="#f7be59">
            <circle cx="77" cy="127" r="2.2" />
            <circle cx="83" cy="129" r="1.6" />
            <circle cx="163" cy="127" r="2.2" />
            <circle cx="157" cy="129" r="1.6" />
          </g>
        )}

        {outfit.face === 'heart-cheeks' && (
          <g fill="#ff6aa8">
            <path d="M79 125 C79 122 75 122 75 125 C75 128 79 130.5 79 131.5 C79 130.5 83 128 83 125 C83 122 79 122 79 125 Z" />
            <path d="M161 125 C161 122 157 122 157 125 C157 128 161 130.5 161 131.5 C161 130.5 165 128 165 125 C165 122 161 122 161 125 Z" />
          </g>
        )}

        {outfit.face === 'frost-sparkle' && (
          <g fill="#e6f7ff" stroke="#9ec9ff" strokeWidth="1">
            <path d="M79 122 L80.5 125.5 L84 127 L80.5 128.5 L79 132 L77.5 128.5 L74 127 L77.5 125.5 Z" />
            <path d="M161 122 L162.5 125.5 L166 127 L162.5 128.5 L161 132 L159.5 128.5 L156 127 L159.5 125.5 Z" />
          </g>
        )}

        {outfit.face === 'round-glasses' && (
          <g fill="rgba(255,255,255,0.22)" stroke="#e5a94c" strokeWidth="2.8">
            <circle cx="96" cy="116" r="14.5" />
            <circle cx="144" cy="116" r="14.5" />
            <path d="M110.5 116 H129.5" fill="none" />
            <path d="M81.5 115 L70 112" fill="none" />
            <path d="M158.5 115 L170 112" fill="none" />
          </g>
        )}

        {outfit.face === 'snow-goggles' && (
          <g>
            <path d="M68 94 H172" stroke="#b9a5f7" strokeWidth="7" strokeLinecap="round" />
            <rect x="76" y="81" width="38" height="22" rx="11" fill="#b8f2e6" stroke={INK} strokeWidth="2.6" />
            <rect x="126" y="81" width="38" height="22" rx="11" fill="#b8f2e6" stroke={INK} strokeWidth="2.6" />
            <path d="M114 92 H126" stroke={INK} strokeWidth="2.8" />
            <path d="M84 88 L94 88" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
            <path d="M134 88 L144 88" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          </g>
        )}

        {outfit.face === 'peppermint-shades' && (
          <g>
            <path
              d="M96 112 C96 105 83 103 81 113 C79 122 96 128 96 130 C96 128 113 122 111 113 C109 103 96 105 96 112 Z"
              fill="#ff7db5"
              fillOpacity="0.85"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <path
              d="M144 112 C144 105 131 103 129 113 C127 122 144 128 144 130 C144 128 161 122 159 113 C157 103 144 105 144 112 Z"
              fill="#ff7db5"
              fillOpacity="0.85"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <path d="M110 113 H130" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
      </g>
    );
  };

  const renderScarf = () => {
    switch (outfit.scarf) {
      case 'jingle-bow':
        return (
          <g>
            <path d="M84 150 Q120 167 156 150" fill="none" stroke="#ff9bc4" strokeWidth="7.5" strokeLinecap="round" />
            {/* Ribbon tails */}
            <path d="M114 166 L104 184 L115 180 Z" fill="#ffb7d5" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M126 166 L136 184 L125 180 Z" fill="#ffb7d5" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            {/* Fluffy pink bow loops */}
            <path d="M120 162 L97 149 Q90 163 102 173 Z" fill="#ff9cc6" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M120 162 L143 149 Q150 163 138 173 Z" fill="#ff9cc6" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
            {/* Golden jingle bell center */}
            <circle cx="120" cy="164" r="8.5" fill="#ffe17d" stroke={INK} strokeWidth="2.5" />
            <path d="M114 165 H126" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="120" cy="167.5" r="1.8" fill={INK} />
          </g>
        );
      case 'mint-knit':
        return (
          <g>
            <path
              d="M78 147 Q120 164 162 147 Q166 159 158 165 Q120 180 82 165 Q74 159 78 147 Z"
              fill="#a8ecd9"
              stroke={INK}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M135 162 L145 190 Q140 196 128 192 L121 168 Z"
              fill="#92e3cd"
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path d="M96 158 L98 166 M112 161 L113 169 M128 160 L127 168 M144 156 L142 164" stroke="#6ec2ac" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'candy-scarf':
        return (
          <g>
            <path
              d="M78 147 Q120 164 162 147 Q166 159 158 165 Q120 180 82 165 Q74 159 78 147 Z"
              fill="#fff7fa"
              stroke={INK}
              strokeWidth="3"
            />
            <path d="M90 153 L86 165 M106 157 L102 170 M122 159 L118 171 M138 157 L134 169 M152 152 L149 164" stroke="#ff82ad" strokeWidth="5.5" strokeLinecap="round" />
            <path
              d="M89 162 L81 190 Q89 196 99 191 L104 168 Z"
              fill="#ff82ad"
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          </g>
        );
      case 'lavender-star':
        return (
          <g>
            <path
              d="M78 147 Q120 164 162 147 Q166 159 158 165 Q120 180 82 165 Q74 159 78 147 Z"
              fill="#d8c7ff"
              stroke={INK}
              strokeWidth="3"
            />
            <path
              d="M136 161 L148 190 Q140 197 130 191 L122 167 Z"
              fill="#c5b0fb"
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="104" cy="162" r="2.6" fill="#fff3a8" />
            <circle cx="120" cy="165" r="3" fill="#fff3a8" />
            <circle cx="137" cy="179" r="2.8" fill="#fff3a8" />
          </g>
        );
      case 'red-bow':
        return (
          <g>
            <path d="M84 151 Q120 166 156 151" fill="none" stroke="#ff7aa8" strokeWidth="7" strokeLinecap="round" />
            <path d="M120 161 L100 150 Q94 162 103 171 Z" fill="#ff8db8" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M120 161 L140 150 Q146 162 137 171 Z" fill="#ff8db8" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
            <circle cx="120" cy="161" r="6" fill="#ffb7d5" stroke={INK} strokeWidth="2.6" />
          </g>
        );
      case 'gold-bell':
        return (
          <g>
            <path d="M84 151 Q120 167 156 151" fill="none" stroke="#ff7ea8" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M84 151 Q120 167 156 151" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeDasharray="1 10" />
            <circle cx="120" cy="167" r="9.5" fill="#ffdb73" stroke={INK} strokeWidth="2.6" />
            <path d="M113 168 H127" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <circle cx="120" cy="170.5" r="2" fill={INK} />
          </g>
        );
      case 'cloud-scarf':
        return (
          <g fill="#ffffff" stroke={INK} strokeWidth="2.8">
            <circle cx="88" cy="157" r="10" />
            <circle cx="104" cy="162" r="11" />
            <circle cx="120" cy="164" r="11.5" />
            <circle cx="136" cy="162" r="11" />
            <circle cx="152" cy="157" r="10" />
            <rect x="86" y="151" width="68" height="16" rx="8" fill="#ffffff" stroke="none" />
          </g>
        );
      case 'royal-cape':
        return (
          <g>
            <path d="M82 150 Q120 166 158 150 Q162 162 150 168 Q120 179 90 168 Q78 162 82 150 Z" fill="#fff9f5" stroke={INK} strokeWidth="2.8" />
            <path d="M120 163 L108 175 L120 171 L132 175 Z" fill="#ffd977" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="120" cy="164" r="5" fill="#ff7ba9" stroke={INK} strokeWidth="2.2" />
          </g>
        );
      case 'starry-ribbon':
        return (
          <g>
            <path d="M84 150 Q120 168 156 150" fill="none" stroke="#c3a8ff" strokeWidth="8" strokeLinecap="round" />
            <path d="M120 162 L103 153 Q99 164 106 171 Z" fill="#d8c7ff" stroke={INK} strokeWidth="2.5" />
            <path d="M120 162 L137 153 Q141 164 134 171 Z" fill="#d8c7ff" stroke={INK} strokeWidth="2.5" />
            <path
              d="M120 155 L122.4 160 L127.8 160.8 L123.8 164.5 L124.8 169.8 L120 167.2 L115.2 169.8 L116.2 164.5 L112.2 160.8 L117.6 160 Z"
              fill="#ffe17d"
              stroke={INK}
              strokeWidth="1.8"
            />
          </g>
        );
      default:
        return null;
    }
  };

  const renderHat = () => {
    switch (outfit.hat) {
      case 'ribbon-crown':
        return (
          <g>
            {/* Tiny golden royal crown with pastel ribbon accent */}
            <path
              d="M95 73 L99 49 L111 60 L120 43 L129 60 L141 49 L145 73 Z"
              fill="#ffe282"
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path d="M97 68 Q120 63 143 68" fill="none" stroke="#ff9bc4" strokeWidth="4" strokeLinecap="round" />
            <circle cx="120" cy="56" r="4.2" fill="#ff89ba" stroke={INK} strokeWidth="1.6" />
            <circle cx="99" cy="48" r="2.6" fill="#fff7d6" stroke={INK} strokeWidth="1.4" />
            <circle cx="120" cy="42" r="3" fill="#fff7d6" stroke={INK} strokeWidth="1.4" />
            <circle cx="141" cy="48" r="2.6" fill="#fff7d6" stroke={INK} strokeWidth="1.4" />
          </g>
        );
      case 'pink-santa':
        return (
          <g>
            <path
              d="M78 76 Q105 26 150 48 Q166 56 165 72 Q148 64 136 73 Z"
              fill="#ff9bc4"
              stroke={INK}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <rect x="74" y="68" width="82" height="16" rx="8" fill="#fff9f5" stroke={INK} strokeWidth="3" />
            <circle cx="166" cy="68" r="10.5" fill="#fff9f5" stroke={INK} strokeWidth="3" />
          </g>
        );
      case 'antlers':
        return (
          <g>
            <path d="M84 74 Q74 48 64 42 M74 58 L84 48 M71 51 L60 54" fill="none" stroke="#b98769" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M156 74 Q166 48 176 42 M166 58 L156 48 M169 51 L180 54" fill="none" stroke="#b98769" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="120" cy="74" r="5" fill="#ff789e" stroke={INK} strokeWidth="2" />
            <ellipse cx="111" cy="74" rx="7" ry="4" transform="rotate(-18 111 74)" fill="#8fd9b6" stroke={INK} strokeWidth="2" />
            <ellipse cx="129" cy="74" rx="7" ry="4" transform="rotate(18 129 74)" fill="#8fd9b6" stroke={INK} strokeWidth="2" />
          </g>
        );
      case 'mini-tree':
        return (
          <g>
            <path d="M96 74 L120 35 L144 74 Z" fill="#9de5cd" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            <path d="M104 62 Q120 67 136 62" fill="none" stroke="#ff9bc4" strokeWidth="3" strokeLinecap="round" />
            <circle cx="114" cy="57" r="3" fill="#ffe17d" />
            <circle cx="127" cy="65" r="3" fill="#ff9bc4" />
            <path
              d="M120 26 L122.4 31.5 L128.4 32 L123.8 35.8 L125.2 41.5 L120 38.4 L114.8 41.5 L116.2 35.8 L111.6 32 L117.6 31.5 Z"
              fill="#ffe073"
              stroke={INK}
              strokeWidth="2"
            />
          </g>
        );
      case 'beret':
        return (
          <g>
            <ellipse cx="116" cy="66" rx="40" ry="17" transform="rotate(-10 116 66)" fill="#ffd1a9" stroke={INK} strokeWidth="3" />
            <path d="M111 49 L109 42" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M92 66 Q116 74 140 62" fill="none" stroke="#f0a875" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'earmuffs':
        return (
          <g>
            <path d="M62 104 Q64 46 120 46 Q176 46 178 104" fill="none" stroke="#ff9bc4" strokeWidth="6" strokeLinecap="round" />
            <circle cx="62" cy="106" r="14" fill="#ffd8e9" stroke={INK} strokeWidth="3" />
            <circle cx="178" cy="106" r="14" fill="#ffd8e9" stroke={INK} strokeWidth="3" />
          </g>
        );
      case 'halo':
        return (
          <g className={animated ? 'animate-float-slow' : ''}>
            <ellipse cx="120" cy="43" rx="32" ry="9" fill="none" stroke="#ffe17a" strokeWidth="6" />
            <ellipse cx="120" cy="43" rx="32" ry="9" fill="none" stroke="#e4a93d" strokeWidth="2" />
          </g>
        );
      case 'snowflake-tiara':
        return (
          <g>
            <path
              d="M88 74 L96 52 L110 64 L120 44 L130 64 L144 52 L152 74 Z"
              fill="#e4f3ff"
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="120" cy="59" r="5" fill="#ffb7d5" stroke={INK} strokeWidth="1.8" />
            <circle cx="100" cy="64" r="3" fill="#ffe07d" />
            <circle cx="140" cy="64" r="3" fill="#ffe07d" />
          </g>
        );
      case 'ginger-crown':
        return (
          <g>
            <path
              d="M88 74 L94 52 L108 62 L120 46 L132 62 L146 52 L152 74 Z"
              fill="#dba074"
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path d="M93 69 Q106 64 120 69 Q134 64 147 69" fill="none" stroke="#fff9f5" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="120" cy="56" r="3.6" fill="#ff82ad" />
            <circle cx="101" cy="61" r="2.8" fill="#9ee5cd" />
            <circle cx="139" cy="61" r="2.8" fill="#9ee5cd" />
          </g>
        );
      case 'velvet-hood':
        return (
          <g>
            {/* Cute bunny ears popping over hood */}
            <ellipse cx="95" cy="40" rx="11" ry="26" transform="rotate(-14 95 40)" fill="#fff9f5" stroke={INK} strokeWidth="3" />
            <ellipse cx="95" cy="42" rx="5.5" ry="17" transform="rotate(-14 95 42)" fill="#ffb7d5" />
            <ellipse cx="145" cy="40" rx="11" ry="26" transform="rotate(14 145 40)" fill="#fff9f5" stroke={INK} strokeWidth="3" />
            <ellipse cx="145" cy="42" rx="5.5" ry="17" transform="rotate(14 145 42)" fill="#ffb7d5" />
            <path d="M74 74 Q120 52 166 74 Q162 84 120 79 Q78 84 74 74 Z" fill="#fff9f5" stroke={INK} strokeWidth="3" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderProp = () => {
    switch (outfit.prop) {
      case 'cocoa':
        return (
          <g transform="translate(138, 168)">
            <path d="M24 10 Q34 10 34 19 Q34 27 24 27" fill="none" stroke={INK} strokeWidth="2.8" />
            <rect x="0" y="6" width="26" height="26" rx="7" fill="#ffb7d5" stroke={INK} strokeWidth="2.8" />
            {/* Whipped cream & mini cat marshmallow */}
            <ellipse cx="13" cy="6" rx="11" ry="5" fill="#fff9f5" stroke={INK} strokeWidth="2.2" />
            <circle cx="13" cy="2" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
            <circle cx="11.3" cy="2" r="0.9" fill={INK} />
            <circle cx="14.7" cy="2" r="0.9" fill={INK} />
            {/* Paw icon on mug */}
            <circle cx="13" cy="21" r="3.4" fill="#fff9f5" />
            <circle cx="9.5" cy="16.5" r="1.4" fill="#fff9f5" />
            <circle cx="13" cy="15.4" r="1.4" fill="#fff9f5" />
            <circle cx="16.5" cy="16.5" r="1.4" fill="#fff9f5" />
          </g>
        );
      case 'candy-cane':
        return (
          <g transform="translate(148, 152) rotate(12)">
            <path d="M10 46 V14 Q10 2 20 2 Q28 2 28 12" fill="none" stroke={INK} strokeWidth="10.5" strokeLinecap="round" />
            <path d="M10 46 V14 Q10 2 20 2 Q28 2 28 12" fill="none" stroke="#ffffff" strokeWidth="6.2" strokeLinecap="round" />
            <path d="M10 46 V14 Q10 2 20 2 Q28 2 28 12" fill="none" stroke="#ff7fa9" strokeWidth="6.2" strokeDasharray="5 6" strokeLinecap="round" />
          </g>
        );
      case 'gift-box':
        return (
          <g transform="translate(138, 168)">
            <rect x="2" y="8" width="30" height="26" rx="5" fill="#d8c7ff" stroke={INK} strokeWidth="2.8" />
            <rect x="0" y="3" width="34" height="9" rx="3" fill="#e9dfff" stroke={INK} strokeWidth="2.6" />
            <rect x="14" y="3" width="6" height="31" fill="#ff9bc4" />
            <circle cx="12" cy="2" r="4.5" fill="#ff9bc4" stroke={INK} strokeWidth="2" />
            <circle cx="22" cy="2" r="4.5" fill="#ff9bc4" stroke={INK} strokeWidth="2" />
          </g>
        );
      case 'yarn':
        return (
          <g transform="translate(142, 174)">
            <circle cx="16" cy="16" r="15" fill="#a8ecd9" stroke={INK} strokeWidth="2.8" />
            <path d="M5 12 Q16 5 28 14 M4 19 Q16 12 28 22 M9 27 Q18 20 25 27" fill="none" stroke="#6ec2ac" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M29 22 Q38 28 33 34" fill="none" stroke="#76ccb6" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        );
      case 'bell':
        return (
          <g transform="translate(144, 170) rotate(-14)">
            <path d="M14 4 Q26 4 28 24 H0 Q2 4 14 4 Z" fill="#ffe07d" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            <circle cx="14" cy="26" r="4.5" fill="#f0b643" stroke={INK} strokeWidth="2.2" />
            <circle cx="14" cy="3" r="4" fill="#ff8db8" stroke={INK} strokeWidth="2" />
          </g>
        );
      case 'snowkitty':
        return (
          <g transform="translate(140, 162)">
            <circle cx="17" cy="28" r="12" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
            <circle cx="17" cy="12" r="9.5" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
            <path d="M10 6 L11 1 L15 5 M24 6 L23 1 L19 5" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="14" cy="12" r="1.4" fill={INK} />
            <circle cx="20" cy="12" r="1.4" fill={INK} />
            <circle cx="17" cy="14" r="1.5" fill="#ff986e" />
            <rect x="9" y="19" width="16" height="4.5" rx="2" fill="#a8ecd9" stroke={INK} strokeWidth="1.6" />
          </g>
        );
      case 'star-wand':
        return (
          <g transform="translate(148, 146) rotate(18)">
            <line x1="14" y1="18" x2="14" y2="54" stroke="#f0b7d1" strokeWidth="4.8" strokeLinecap="round" />
            <line x1="14" y1="18" x2="14" y2="54" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
            <path
              d="M14 0 L17.8 9.2 L27.5 10 L20 16.4 L22.4 26 L14 20.8 L5.6 26 L8 16.4 L0.5 10 L10.2 9.2 Z"
              fill="#ffe17d"
              stroke={INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
        );
      case 'shortcake':
        return (
          <g transform="translate(136, 170)">
            <ellipse cx="18" cy="30" rx="20" ry="6" fill="#fff9f5" stroke={INK} strokeWidth="2.4" />
            <path d="M4 28 V14 Q18 8 32 14 V28 Z" fill="#ffe1ee" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M4 20 H32" stroke="#ff9bc4" strokeWidth="3.5" />
            <path d="M4 14 Q11 19 18 14 Q25 19 32 14" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M18 3 Q24 8 22 14 H14 Q12 8 18 3 Z" fill="#ff6d94" stroke={INK} strokeWidth="2" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={cat.name.en}
    >
      <defs>
        <radialGradient id="auroraGrad" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ffd6ec" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#d8c7ff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#b8f2e6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="goldHaloGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3b8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffe07a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ground cushion shadow */}
      <ellipse cx="120" cy="214" rx="56" ry="11" fill="#e8c3d7" opacity="0.55" />

      {/* Back Aura */}
      {renderAura()}

      {/* Wagging Tail */}
      <g className={animated ? 'animate-tail-wag' : ''}>
        {cat.pattern === 'cloud' ? (
          <g>
            {/* Extra-fluffy cotton-candy cloud tail */}
            <path
              d="M156 193 Q188 192 198 172 Q212 162 206 146 Q200 132 184 138 Q170 144 176 160 Q176 174 154 180 Z"
              fill="#ffb7d5"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <circle cx="195" cy="148" r="10" fill="#fff6fa" />
            <circle cx="187" cy="155" r="7" fill="#fff6fa" />
          </g>
        ) : (
          <path
            d="M158 192 Q196 186 196 154 Q196 142 185 144 Q176 146 179 158 Q180 175 154 180 Z"
            fill={cat.pattern === 'siamese' || cat.pattern === 'ragdoll' ? cat.accentColor : cat.coatColor}
            stroke={INK}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        )}
      </g>

      {/* Back Cape (if equipped) */}
      {renderCapeBehind()}

      {/* Breathing Body + Head Group */}
      <g className={animated ? 'animate-cat-breathe' : ''}>
        {/* Chubby Sitting Body */}
        <path
          d="M78 164 Q72 212 120 212 Q168 212 162 164 Q158 140 120 140 Q82 140 78 164 Z"
          fill={cat.coatColor}
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* Ears */}
        {renderEars()}

        {/* Round Chibi Head */}
        <ellipse
          cx="120"
          cy="115"
          rx="57"
          ry="47"
          fill={cat.coatColor}
          stroke={INK}
          strokeWidth="3.2"
        />

        {/* Coat Markings */}
        {renderCoatMarkings()}

        {/* Eyes */}
        {renderEyes()}

        {/* Cute Nose & Kitty 'w' Mouth */}
        <polygon points="116,125 124,125 120,129.5" fill="#ff8db8" />
        <path
          d={
            expression === 'blush' || expression === 'sparkle'
              ? 'M111 132 Q115.5 137 120 131 Q124.5 137 129 132'
              : 'M112 132 Q116 136 120 131 Q124 136 128 132'
          }
          fill="none"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Whiskers */}
        <g stroke={INK} strokeWidth="2.1" strokeLinecap="round" opacity="0.72">
          <path d="M56 116 L71 119" />
          <path d="M55 126 L70 126" />
          <path d="M184 116 L169 119" />
          <path d="M185 126 L170 126" />
        </g>

        {/* Face Blush / Glasses */}
        {renderFaceAccessories()}

        {/* Scarf / Bow / Collar */}
        {renderScarf()}

        {/* Cute Front Paws */}
        <g>
          <ellipse
            cx="98"
            cy="202"
            rx="13.5"
            ry="10.5"
            fill={cat.pattern === 'tuxedo' ? '#fff9f5' : cat.pattern === 'siamese' ? cat.accentColor : cat.coatColor}
            stroke={INK}
            strokeWidth="3"
          />
          <ellipse
            cx="142"
            cy="202"
            rx="13.5"
            ry="10.5"
            fill={cat.pattern === 'tuxedo' ? '#fff9f5' : cat.pattern === 'siamese' ? cat.accentColor : cat.coatColor}
            stroke={INK}
            strokeWidth="3"
          />
          {/* Tiny pink paw toes */}
          <path d="M94 202 V206 M102 202 V206" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M138 202 V206 M146 202 V206" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Hat */}
        {renderHat()}

        {/* Held Prop */}
        {renderProp()}
      </g>
    </svg>
  );
};
