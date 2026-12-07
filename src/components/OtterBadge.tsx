import React from "react";

interface OtterBadgeProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * 아잉수달 일러스트풍 SVG 마스코트 배지
 */
export function OtterBadge({ size = "md", className = "" }: OtterBadgeProps) {
  const dimension =
    size === "sm" ? "h-10 w-10" : size === "lg" ? "h-20 w-20" : "h-12 w-12";

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-100 via-teal-100 to-sky-200 p-1 shadow-sm ring-2 ring-white ${dimension} ${className}`}
      aria-label="아잉수달 캐릭터 마스코트"
    >
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        {/* 배경 물방울 */}
        <circle cx="40" cy="40" r="36" fill="#E0F7FA" />
        <circle cx="17" cy="20" r="3" fill="#67E8F9" opacity="0.7" />
        <circle cx="65" cy="18" r="2.2" fill="#5EEAD4" opacity="0.8" />

        {/* 수달 귀 */}
        <circle cx="20" cy="27" r="9" fill="#9C6B4E" />
        <circle cx="20" cy="27" r="4.5" fill="#F3D5C0" />
        <circle cx="60" cy="27" r="9" fill="#9C6B4E" />
        <circle cx="60" cy="27" r="4.5" fill="#F3D5C0" />

        {/* 수달 얼굴 */}
        <ellipse cx="40" cy="43" rx="25" ry="22" fill="#B07D5E" />

        {/* 밝은 입가/주둥이 */}
        <ellipse cx="40" cy="48" rx="16" ry="12" fill="#FFF3E6" />

        {/* 반짝이는 눈 */}
        <circle cx="30" cy="39" r="3.4" fill="#1E293B" />
        <circle cx="29" cy="37.8" r="1.2" fill="#FFFFFF" />
        <circle cx="50" cy="39" r="3.4" fill="#1E293B" />
        <circle cx="49" cy="37.8" r="1.2" fill="#FFFFFF" />

        {/* 발그레 볼터치 */}
        <ellipse cx="23.5" cy="45.5" rx="4.2" ry="2.4" fill="#FDA4AF" opacity="0.75" />
        <ellipse cx="56.5" cy="45.5" rx="4.2" ry="2.4" fill="#FDA4AF" opacity="0.75" />

        {/* 귀여운 코 & 웃는 입 */}
        <ellipse cx="40" cy="45" rx="4.5" ry="3.2" fill="#3B2314" />
        <path
          d="M35.5 49.5C37 51.8 39 51.8 40 49.8C41 51.8 43 51.8 44.5 49.5"
          stroke="#4A2E1B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 수염 */}
        <line x1="17" y1="45" x2="24" y2="46.5" stroke="#6B442E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="16" y1="49" x2="23.5" y2="49.5" stroke="#6B442E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="63" y1="45" x2="56" y2="46.5" stroke="#6B442E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="64" y1="49" x2="56.5" y2="49.5" stroke="#6B442E" strokeWidth="1.5" strokeLinecap="round" />

        {/* 작은 조개 브로치 */}
        <path
          d="M34 62C34 58.5 46 58.5 46 62C46 64.5 43.5 66 40 66C36.5 66 34 64.5 34 62Z"
          fill="#67E8F9"
          stroke="#0891B2"
          strokeWidth="1.5"
        />
        <path d="M40 59.5V65.5" stroke="#0891B2" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
