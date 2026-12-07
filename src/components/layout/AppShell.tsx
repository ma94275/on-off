"use client";
import { useState } from "react";
import Sidebar from "./Sidebar";
import AppHeader from "./AppHeader";

/**
 * 로그인 이후 화면의 공통 틀.
 * 데스크톱: 고정 좌측 사이드바 + 상단 헤더 + 콘텐츠
 * 모바일: 사이드바를 드로어로 열고 닫는다.
 */
export default function AppShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 lg:block">
        <Sidebar />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="메뉴">
          <button
            type="button"
            aria-label="메뉴 닫기"
            onClick={closeMenu}
            className="absolute inset-0 bg-forest/40"
          />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] shadow-pop">
            <Sidebar onNavigate={closeMenu} onClose={closeMenu} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader onOpenMenu={() => setMenuOpen(true)} />
        {children}
      </div>
    </div>
  );
}
