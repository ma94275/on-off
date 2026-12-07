import type { NextConfig } from "next";

// 프론트(브라우저 origin)와 백엔드가 서로 다른 도메인이라, 백엔드가 내려주는
// 로그인 쿠키(Domain 미지정 + SameSite=Lax)는 브라우저가 백엔드 도메인에만
// 저장하고 프론트로의 fetch/페이지 이동에는 실어 보내지 않는다.
// /api/v1/* 요청을 프론트 서버가 백엔드로 그대로 중계(rewrite)하면 브라우저
// 입장에서는 모든 요청이 프론트와 같은 origin이 되어 쿠키가 정상적으로 붙는다.
const BACKEND_ORIGIN = process.env.BACKEND_ORIGIN;

const isDev = process.env.NODE_ENV === "development";

// 폰트(Pretendard)는 jsDelivr CDN에서 받는다.
const FONT_CDN = "https://cdn.jsdelivr.net";

// 개발 서버는 React 디버깅에 eval이 필요하고 http로 뜨므로 일부 규칙을 운영에서만 건다.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  `style-src 'self' 'unsafe-inline' ${FONT_CDN}`,
  `font-src 'self' ${FONT_CDN}`,
  "img-src 'self' blob: data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // 실제 스위치를 제어하는 화면이라 다른 사이트의 iframe 안에 띄우지 못하게 한다(클릭재킹 방지).
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // frame-ancestors를 모르는 구형 브라우저용
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(isDev
    ? []
    : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async rewrites() {
    if (!BACKEND_ORIGIN) return [];
    return [
      {
        source: "/api/v1/:path*",
        destination: `${BACKEND_ORIGIN}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
