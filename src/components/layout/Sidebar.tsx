"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDeviceContext } from "@/context/DeviceContext";
import Logo from "./Logo";
import { CloseIcon, GridIcon, PlusIcon } from "@/components/icons";
import { USE_MOCK } from "@/lib/env";

interface SidebarProps {
  /** 모바일 드로어에서 링크를 누르면 닫기 위해 호출 */
  onNavigate?: () => void;
  /** 모바일 드로어일 때만 닫기 버튼 표시 */
  onClose?: () => void;
}

function NavItem({
  href,
  active,
  icon,
  children,
  onNavigate,
}: {
  href: string;
  active: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`relative flex h-9 items-center gap-2.5 rounded-md px-3 text-[13px] transition-colors ${
        active
          ? "bg-white/12 font-semibold text-white"
          : "text-white/70 hover:bg-white/6 hover:text-white"
      }`}
    >
      {active && (
        <span aria-hidden="true" className="absolute inset-y-2 left-0 w-[3px] rounded-r bg-on" />
      )}
      {icon && <span className={active ? "text-white" : "text-white/60"}>{icon}</span>}
      <span className="min-w-0 truncate">{children}</span>
    </Link>
  );
}

/** 다크 그린 사이드바: 로고 · 주 메뉴 · 등록된 구역 */
export default function Sidebar({ onNavigate, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { zones, isLoading } = useDeviceContext();

  return (
    <div className="flex h-full flex-col bg-forest">
      <div className="flex h-14 shrink-0 items-center justify-between px-5">
        <Link href="/" onClick={onNavigate} aria-label="관리 구역으로" className="rounded-md">
          <Logo size={28} inverse />
        </Link>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="메뉴 닫기"
            className="flex h-8 w-8 items-center justify-center rounded-md text-white/70 hover:bg-white/10 hover:text-white"
          >
            <CloseIcon />
          </button>
        )}
      </div>

      <nav aria-label="주 메뉴" className="flex min-h-0 flex-1 flex-col gap-6 px-3 py-4">
        <div className="flex flex-col gap-0.5">
          <NavItem href="/" active={pathname === "/"} icon={<GridIcon />} onNavigate={onNavigate}>
            관리 구역
          </NavItem>
          <NavItem href="/new" active={pathname === "/new"} icon={<PlusIcon />} onNavigate={onNavigate}>
            구역 추가
          </NavItem>
        </div>

        <div className="flex min-h-0 flex-1 flex-col border-t border-white/10 pt-5">
          <p className="px-3 pb-2 text-xs font-medium text-white/45">구역</p>
          <div className="-mx-3 min-h-0 flex-1 overflow-y-auto px-3">
            {isLoading ? (
              <div className="flex flex-col gap-2.5 px-3 py-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-4 w-24 animate-pulse rounded bg-white/10" />
                ))}
              </div>
            ) : (
              <ul className="flex flex-col gap-0.5">
                {zones.map((z) => (
                  <li key={z.id}>
                    <NavItem href={`/${z.id}`} active={pathname === `/${z.id}`} onNavigate={onNavigate}>
                      {z.title}
                    </NavItem>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </nav>

      {USE_MOCK && (
        <p
          className="shrink-0 px-6 py-4 text-xs text-white/45"
          title="NEXT_PUBLIC_USE_MOCK=true — 백엔드 대신 목데이터 사용 중"
        >
          목데이터 모드
        </p>
      )}
    </div>
  );
}
