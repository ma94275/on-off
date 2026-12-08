"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDeviceContext } from "@/context/DeviceContext";

/** 현재 경로를 "관리 구역 / 현재 페이지" 형태로 표시한다. 상단 헤더에서 사용. */
export default function Breadcrumb() {
  const pathname = usePathname();
  const { zones, isLoading } = useDeviceContext();

  let current: string | null = null;
  if (pathname === "/new") {
    current = "구역 추가";
  } else if (pathname !== "/") {
    const id = Number(pathname.slice(1));
    const zone = zones.find((z) => z.id === id);
    current = zone?.title ?? (isLoading ? "…" : "찾을 수 없음");
  }

  return (
    <nav aria-label="현재 위치" className="flex min-w-0 items-center gap-1.5 text-[13px]">
      {current === null ? (
        <span className="font-medium text-ink">관리 구역</span>
      ) : (
        <>
          <Link href="/" className="shrink-0 text-ink-3 transition-colors hover:text-ink">
            관리 구역
          </Link>
          <span aria-hidden="true" className="text-ink-4">
            /
          </span>
          <span aria-current="page" className="truncate font-medium text-ink">
            {current}
          </span>
        </>
      )}
    </nav>
  );
}
