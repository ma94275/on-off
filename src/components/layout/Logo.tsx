interface LogoProps {
  size?: number;
  withText?: boolean;
  /** 어두운(다크 그린) 배경 위에 놓일 때 */
  inverse?: boolean;
}

/** 브랜드 색. 왼쪽(켜짐)은 밝은 그린, 오른쪽(꺼짐)은 다크 그린으로 나뉜 전구형 전원 마크 */
const MARK = {
  on: "#5BC27F",
  stem: "#239B58",
  off: "#124D32",
  muted: "#A3ADA6",
};

/**
 * 전구 + 전원 기호 마크 (48×48 그리드).
 * - 원호를 세로로 반 나눠 켜짐/꺼짐을 표현
 * - 가운데 세로선은 전원 기호, 아래 두 줄과 캡은 전구 소켓
 * - 왼쪽 빛줄기는 켜짐 쪽, 오른쪽 한 줄은 회색
 */
export function LogoMark({ size = 32, inverse = false }: { size?: number; inverse?: boolean }) {
  const off = inverse ? "#FFFFFF" : MARK.off;
  const stem = inverse ? "#FFFFFF" : MARK.stem;
  const muted = inverse ? "rgba(255,255,255,0.4)" : MARK.muted;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <g fill="none" strokeLinecap="round" strokeWidth="3">
        {/* 빛줄기 */}
        <path d="M10.1 12 6.7 10M8 20H4M10.1 28 6.7 30" stroke={MARK.on} />
        <path d="M37.9 12 41.3 10" stroke={muted} />
        {/* 소켓 */}
        <path d="M18.5 36.5h11M20.5 41h7M22.5 45h3" stroke={off} />
      </g>
      {/* 전구 원호: 좌우 반쪽이 아래에서 맞닿도록 끝은 butt, 윗끝만 둥글게 */}
      <g fill="none" strokeWidth="4">
        <path d="M17.7 11A11 11 0 0 0 24 31" stroke={MARK.on} />
        <path d="M30.3 11A11 11 0 0 1 24 31" stroke={off} />
      </g>
      <circle cx="17.7" cy="11" r="2" fill={MARK.on} />
      <circle cx="30.3" cy="11" r="2" fill={off} />
      {/* 전원 기호 세로선 */}
      <path d="M24 5v13" stroke={stem} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ size = 26, withText = true, inverse = false }: LogoProps) {
  return (
    <span className="flex items-center" style={{ gap: Math.round(size * 0.22) }}>
      <LogoMark size={size} inverse={inverse} />
      {withText && (
        <span
          style={{ fontSize: Math.round(size * 0.66) }}
          className={`font-extrabold leading-none tracking-[-0.02em] ${
            inverse ? "text-white" : "text-forest"
          }`}
        >
          on <span className={inverse ? "text-white/45" : "text-[#A3ADA6]"}>&amp;</span> off
        </span>
      )}
    </span>
  );
}
