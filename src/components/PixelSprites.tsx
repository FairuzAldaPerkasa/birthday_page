import React from 'react';

export const PixelHeart: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-5 h-5',
  color = '#F48FB1',
}) => (
  <svg
    viewBox="0 0 16 14"
    className={`pixel-art ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M2 2H6V3H7V4H9V3H10V2H14V6H13V8H12V9H11V10H10V11H9V12H7V11H6V10H5V9H4V8H3V6H2V2Z" fill="#4A3440" />
    <path d="M3 3H6V4H7V5H9V4H10V3H13V6H12V7H11V8H10V9H9V10H7V9H6V8H5V7H4V6H3V3Z" fill={color} />
    <rect x="4" y="4" width="2" height="1" fill="#FFFDF9" />
    <rect x="4" y="5" width="1" height="1" fill="#FFFDF9" />
  </svg>
);

export const PixelStar: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-4 h-4',
  color = '#FFE082',
}) => (
  <svg
    viewBox="0 0 12 12"
    className={`pixel-art ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="5" y="1" width="2" height="10" fill={color} />
    <rect x="1" y="5" width="10" height="2" fill={color} />
    <rect x="4" y="4" width="4" height="4" fill={color} />
    <rect x="5" y="5" width="2" height="2" fill="#FFFDF9" />
  </svg>
);

export const PixelLock: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 16 16"
    className={`pixel-art ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M5 3H11V4H12V7H10V4H6V7H4V4H5V3Z" fill="#4A3440" />
    <rect x="6" y="4" width="4" height="3" fill="#FFF8FA" />
    <rect x="2" y="7" width="12" height="8" fill="#4A3440" />
    <rect x="3" y="8" width="10" height="6" fill="#FFD6E0" />
    <rect x="3" y="8" width="10" height="1" fill="#FFFDF9" />
    <rect x="7" y="10" width="2" height="2" fill="#4A3440" />
    <rect x="7" y="12" width="2" height="1" fill="#4A3440" />
  </svg>
);

export const PixelMiniZalfa: React.FC<{ className?: string }> = ({
  className = 'w-9 h-11',
}) => (
  <svg
    viewBox="0 0 16 20"
    className={`pixel-art ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Hijab crown */}
    <rect x="4" y="1" width="8" height="2" fill="#2E262B" />
    <rect x="3" y="3" width="10" height="7" fill="#2E262B" />
    <rect x="2" y="5" width="12" height="5" fill="#2E262B" />
    {/* Face */}
    <rect x="5" y="4" width="6" height="5" fill="#FCE0CC" />
    {/* Eyes */}
    <rect x="6" y="6" width="1" height="1" fill="#4A3440" />
    <rect x="9" y="6" width="1" height="1" fill="#4A3440" />
    {/* Rosy cheeks */}
    <rect x="5" y="7" width="1" height="1" fill="#F48FB1" />
    <rect x="10" y="7" width="1" height="1" fill="#F48FB1" />
    {/* Smile */}
    <rect x="7" y="8" width="2" height="1" fill="#C96488" />
    {/* Hijab drape */}
    <rect x="4" y="9" width="8" height="2" fill="#3B3137" />
    {/* Pastel cardigan body */}
    <rect x="4" y="11" width="8" height="5" fill="#F48FB1" />
    <rect x="7" y="11" width="2" height="5" fill="#FFFDF9" />
    <rect x="3" y="12" width="1" height="3" fill="#FFD6E0" />
    <rect x="12" y="12" width="1" height="3" fill="#FFD6E0" />
    {/* Shoes */}
    <rect x="5" y="16" width="2" height="2" fill="#4A3440" />
    <rect x="9" y="16" width="2" height="2" fill="#4A3440" />
    {/* Shadow */}
    <rect x="4" y="18" width="8" height="1" fill="#4A3440" opacity="0.2" />
  </svg>
);

export const PixelMapIcon: React.FC<{
  type: 'factory' | 'campus' | 'torii';
  className?: string;
}> = ({ type, className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 16 16"
    className={`pixel-art ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {type === 'factory' && (
      <>
        <rect x="11" y="2" width="3" height="6" fill="#4A3440" />
        <rect x="12" y="3" width="1" height="5" fill="#FFF0B8" />
        <rect x="2" y="7" width="12" height="7" fill="#4A3440" />
        <rect x="3" y="8" width="10" height="5" fill="#FFD6E0" />
        <rect x="4" y="9" width="2" height="2" fill="#FFFDF9" />
        <rect x="7" y="9" width="2" height="2" fill="#FFFDF9" />
        <rect x="10" y="9" width="2" height="2" fill="#FFFDF9" />
        <rect x="7" y="11" width="2" height="2" fill="#C96488" />
      </>
    )}
    {type === 'campus' && (
      <>
        <rect x="2" y="5" width="12" height="2" fill="#4A3440" />
        <rect x="4" y="3" width="8" height="2" fill="#4A3440" />
        <rect x="6" y="2" width="4" height="1" fill="#4A3440" />
        <rect x="5" y="4" width="6" height="1" fill="#FFE082" />
        <rect x="3" y="6" width="10" height="1" fill="#FFE082" />
        <rect x="3" y="7" width="10" height="6" fill="#FFFDF9" />
        <rect x="2" y="13" width="12" height="2" fill="#4A3440" />
        <rect x="4" y="8" width="2" height="5" fill="#D6EEFF" />
        <rect x="7" y="8" width="2" height="5" fill="#D6EEFF" />
        <rect x="10" y="8" width="2" height="5" fill="#D6EEFF" />
      </>
    )}
    {type === 'torii' && (
      <>
        <rect x="1" y="3" width="14" height="2" fill="#4A3440" />
        <rect x="2" y="4" width="12" height="1" fill="#E86A82" />
        <rect x="3" y="6" width="10" height="2" fill="#4A3440" />
        <rect x="4" y="7" width="8" height="1" fill="#F48FB1" />
        <rect x="4" y="5" width="2" height="9" fill="#4A3440" />
        <rect x="10" y="5" width="2" height="9" fill="#4A3440" />
        <rect x="4" y="8" width="1" height="6" fill="#E86A82" />
        <rect x="11" y="8" width="1" height="6" fill="#E86A82" />
        <rect x="7" y="5" width="2" height="2" fill="#FFE082" />
      </>
    )}
  </svg>
);

export type KeepsakeId = 'ribbon' | 'toga' | 'star' | 'potion' | 'medal' | 'cake';

export const PixelKeepsakeIcon: React.FC<{
  id: KeepsakeId;
  unlocked: boolean;
  className?: string;
}> = ({ id, unlocked, className = 'w-4 h-4' }) => {
  const stroke = unlocked ? '#4A3440' : '#9B8A93';
  const fill = (color: string) => (unlocked ? color : '#D8CDD3');

  return (
    <svg
      viewBox="0 0 12 12"
      className={`pixel-art ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {id === 'ribbon' && (
        <>
          <rect x="2" y="3" width="8" height="4" fill={stroke} />
          <rect x="3" y="4" width="6" height="2" fill={fill('#F48FB1')} />
          <rect x="5" y="4" width="2" height="2" fill={fill('#FFE082')} />
          <rect x="3" y="7" width="2" height="3" fill={fill('#FFD6E0')} />
          <rect x="7" y="7" width="2" height="3" fill={fill('#FFD6E0')} />
        </>
      )}
      {id === 'toga' && (
        <>
          <rect x="2" y="4" width="8" height="2" fill={stroke} />
          <rect x="4" y="3" width="4" height="1" fill={stroke} />
          <rect x="3" y="6" width="6" height="3" fill={fill('#6B7BD1')} />
          <rect x="9" y="5" width="1" height="4" fill={fill('#FFE082')} />
        </>
      )}
      {id === 'star' && (
        <>
          <rect x="5" y="1" width="2" height="10" fill={fill('#FFE082')} />
          <rect x="1" y="5" width="10" height="2" fill={fill('#FFE082')} />
          <rect x="4" y="4" width="4" height="4" fill={fill('#FFE6A7')} />
          <rect x="5" y="5" width="2" height="2" fill="#FFFDF9" />
        </>
      )}
      {id === 'potion' && (
        <>
          <rect x="4" y="1" width="4" height="2" fill={stroke} />
          <rect x="5" y="3" width="2" height="2" fill={fill('#FFFDF9')} />
          <rect x="2" y="5" width="8" height="6" fill={stroke} />
          <rect x="3" y="6" width="6" height="4" fill={fill('#8EDCB5')} />
          <rect x="4" y="7" width="2" height="1" fill="#FFFDF9" />
        </>
      )}
      {id === 'medal' && (
        <>
          <rect x="3" y="1" width="2" height="4" fill={fill('#F48FB1')} />
          <rect x="7" y="1" width="2" height="4" fill={fill('#F48FB1')} />
          <rect x="3" y="4" width="6" height="6" fill={stroke} />
          <rect x="4" y="5" width="4" height="4" fill={fill('#FFE082')} />
          <rect x="5" y="6" width="2" height="2" fill="#FFFDF9" />
        </>
      )}
      {id === 'cake' && (
        <>
          <rect x="5" y="1" width="2" height="2" fill={fill('#FFB74D')} />
          <rect x="5" y="3" width="2" height="2" fill={fill('#F48FB1')} />
          <rect x="2" y="5" width="8" height="6" fill={stroke} />
          <rect x="3" y="6" width="6" height="4" fill={fill('#FFD6E0')} />
          <rect x="3" y="6" width="6" height="1" fill="#FFFDF9" />
        </>
      )}
    </svg>
  );
};

export const PixelGoldenScroll: React.FC<{ className?: string }> = ({
  className = 'w-28 h-24',
}) => (
  <svg
    viewBox="0 0 28 24"
    className={`pixel-art ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Top roller */}
    <rect x="2" y="3" width="24" height="4" fill="#4A3440" />
    <rect x="3" y="4" width="22" height="2" fill="#FFE082" />
    {/* Parchment body */}
    <rect x="4" y="7" width="20" height="10" fill="#4A3440" />
    <rect x="5" y="7" width="18" height="10" fill="#FFF6D6" />
    {/* Decorative lines */}
    <rect x="7" y="9" width="6" height="1" fill="#D9B882" />
    <rect x="7" y="12" width="4" height="1" fill="#D9B882" />
    <rect x="17" y="12" width="4" height="1" fill="#D9B882" />
    {/* Wax heart seal */}
    <rect x="11" y="9" width="6" height="6" fill="#4A3440" />
    <rect x="12" y="10" width="4" height="4" fill="#F48FB1" />
    <rect x="13" y="11" width="2" height="2" fill="#FFD6E0" />
    {/* Bottom roller */}
    <rect x="2" y="17" width="24" height="4" fill="#4A3440" />
    <rect x="3" y="18" width="22" height="2" fill="#FFE082" />
  </svg>
);

export const PixelTreasureChest: React.FC<{ isOpen: boolean; className?: string }> = ({
  isOpen,
  className = 'w-36 h-32',
}) => (
  <svg
    viewBox="0 0 32 28"
    className={`pixel-art ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {isOpen ? (
      <>
        <rect x="6" y="6" width="20" height="8" fill="#FFF3B0" opacity="0.7" />
        <rect x="9" y="3" width="2" height="2" fill="#FFE082" />
        <rect x="21" y="2" width="2" height="2" fill="#F48FB1" />
        <rect x="15" y="1" width="2" height="2" fill="#FFE082" />

        <rect x="4" y="4" width="24" height="7" fill="#4A3440" />
        <rect x="5" y="5" width="22" height="5" fill="#F48FB1" />
        <rect x="5" y="5" width="22" height="1" fill="#FFD6E0" />
        <rect x="8" y="5" width="2" height="5" fill="#FFE082" />
        <rect x="22" y="5" width="2" height="5" fill="#FFE082" />

        <rect x="5" y="11" width="22" height="5" fill="#4A3440" />
        <rect x="6" y="12" width="20" height="3" fill="#FFF0B8" />
        <rect x="10" y="12" width="4" height="2" fill="#FFD6E0" />
        <rect x="18" y="12" width="4" height="2" fill="#CFF2DF" />

        <rect x="4" y="15" width="24" height="11" fill="#4A3440" />
        <rect x="5" y="16" width="22" height="9" fill="#E89CB8" />
        <rect x="5" y="16" width="22" height="1" fill="#FFD6E0" />
        <rect x="8" y="16" width="2" height="9" fill="#FFE082" />
        <rect x="22" y="16" width="2" height="9" fill="#FFE082" />
        <rect x="14" y="15" width="4" height="4" fill="#4A3440" />
        <rect x="15" y="16" width="2" height="2" fill="#FFF0B8" />
      </>
    ) : (
      <>
        <rect x="5" y="9" width="22" height="1" fill="#4A3440" />
        <rect x="4" y="10" width="24" height="6" fill="#4A3440" />
        <rect x="5" y="11" width="22" height="5" fill="#F48FB1" />
        <rect x="5" y="11" width="22" height="1" fill="#FFD6E0" />
        <rect x="8" y="11" width="2" height="5" fill="#FFE082" />
        <rect x="22" y="11" width="2" height="5" fill="#FFE082" />

        <rect x="4" y="16" width="24" height="10" fill="#4A3440" />
        <rect x="5" y="17" width="22" height="8" fill="#E89CB8" />
        <rect x="8" y="17" width="2" height="8" fill="#FFE082" />
        <rect x="22" y="17" width="2" height="8" fill="#FFE082" />
        <rect x="5" y="16" width="22" height="1" fill="#4A3440" />

        <rect x="13" y="14" width="6" height="6" fill="#4A3440" />
        <rect x="14" y="15" width="4" height="4" fill="#FFE082" />
        <rect x="15" y="16" width="2" height="2" fill="#FFFDF9" />
      </>
    )}
  </svg>
);

export const PixelBirthdayCake: React.FC<{
  candle2Lit: boolean;
  candle3Lit: boolean;
  className?: string;
}> = ({ candle2Lit, candle3Lit, className = 'w-52 h-48' }) => (
  <svg
    viewBox="0 0 40 36"
    className={`pixel-art ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Digit 2 */}
    <rect x="12" y="10" width="5" height="1" fill="#4A3440" />
    <rect x="16" y="11" width="1" height="2" fill="#4A3440" />
    <rect x="12" y="13" width="5" height="1" fill="#4A3440" />
    <rect x="12" y="14" width="1" height="2" fill="#4A3440" />
    <rect x="12" y="16" width="5" height="1" fill="#4A3440" />
    <rect x="13" y="11" width="3" height="1" fill="#F48FB1" />
    <rect x="15" y="12" width="1" height="1" fill="#F48FB1" />
    <rect x="13" y="13" width="3" height="1" fill="#F48FB1" />
    <rect x="13" y="14" width="1" height="2" fill="#F48FB1" />
    <rect x="13" y="15" width="3" height="1" fill="#F48FB1" />

    {/* Digit 3 */}
    <rect x="23" y="10" width="5" height="1" fill="#4A3440" />
    <rect x="27" y="11" width="1" height="6" fill="#4A3440" />
    <rect x="23" y="13" width="4" height="1" fill="#4A3440" />
    <rect x="23" y="16" width="5" height="1" fill="#4A3440" />
    <rect x="24" y="11" width="3" height="1" fill="#F48FB1" />
    <rect x="26" y="11" width="1" height="5" fill="#F48FB1" />
    <rect x="24" y="13" width="2" height="1" fill="#F48FB1" />
    <rect x="24" y="15" width="3" height="1" fill="#F48FB1" />

    {/* Wicks */}
    <rect x="14" y="8" width="1" height="2" fill="#4A3440" />
    <rect x="25" y="8" width="1" height="2" fill="#4A3440" />

    {/* Flame or Smoke for Candle 2 */}
    {candle2Lit ? (
      <g className="animate-flame">
        <rect x="13" y="4" width="3" height="4" fill="#FFB74D" />
        <rect x="14" y="3" width="1" height="1" fill="#FFB74D" />
        <rect x="14" y="5" width="1" height="2" fill="#FFF3B0" />
      </g>
    ) : (
      <g className="animate-smoke">
        <rect x="14" y="5" width="1" height="1" fill="#B6A6B0" />
        <rect x="13" y="3" width="2" height="1" fill="#D4C7CF" />
        <rect x="15" y="2" width="1" height="1" fill="#E6DCE2" />
      </g>
    )}

    {/* Flame or Smoke for Candle 3 */}
    {candle3Lit ? (
      <g className="animate-flame" style={{ animationDelay: '0.2s' }}>
        <rect x="24" y="4" width="3" height="4" fill="#FFB74D" />
        <rect x="25" y="3" width="1" height="1" fill="#FFB74D" />
        <rect x="25" y="5" width="1" height="2" fill="#FFF3B0" />
      </g>
    ) : (
      <g className="animate-smoke" style={{ animationDelay: '0.15s' }}>
        <rect x="25" y="5" width="1" height="1" fill="#B6A6B0" />
        <rect x="24" y="3" width="2" height="1" fill="#D4C7CF" />
        <rect x="26" y="2" width="1" height="1" fill="#E6DCE2" />
      </g>
    )}

    {/* Plate */}
    <rect x="3" y="31" width="34" height="3" fill="#4A3440" />
    <rect x="4" y="32" width="32" height="1" fill="#E4DCFF" />

    {/* Bottom cake tier */}
    <rect x="6" y="23" width="28" height="8" fill="#4A3440" />
    <rect x="7" y="24" width="26" height="6" fill="#FFD6E0" />
    <rect x="7" y="27" width="26" height="1" fill="#FFFDF9" />
    <rect x="7" y="23" width="26" height="2" fill="#FFFDF9" />
    <rect x="9" y="25" width="2" height="1" fill="#FFFDF9" />
    <rect x="15" y="25" width="3" height="1" fill="#FFFDF9" />
    <rect x="22" y="25" width="2" height="1" fill="#FFFDF9" />
    <rect x="28" y="25" width="3" height="1" fill="#FFFDF9" />

    {/* Top cake tier */}
    <rect x="9" y="17" width="22" height="6" fill="#4A3440" />
    <rect x="10" y="18" width="20" height="4" fill="#FFF0B8" />
    <rect x="10" y="18" width="20" height="2" fill="#FFFDF9" />
    <rect x="11" y="20" width="2" height="1" fill="#FFFDF9" />
    <rect x="17" y="20" width="2" height="1" fill="#FFFDF9" />
    <rect x="24" y="20" width="2" height="1" fill="#FFFDF9" />

    {/* Sprinkles */}
    <rect x="12" y="21" width="1" height="1" fill="#F48FB1" />
    <rect x="19" y="21" width="1" height="1" fill="#B8E0D2" />
    <rect x="27" y="21" width="1" height="1" fill="#F48FB1" />
    <rect x="11" y="28" width="1" height="1" fill="#FFE082" />
    <rect x="18" y="28" width="1" height="1" fill="#E4DCFF" />
    <rect x="25" y="28" width="1" height="1" fill="#F48FB1" />
    <rect x="30" y="28" width="1" height="1" fill="#CFF2DF" />
  </svg>
);
