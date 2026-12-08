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

      {/* 열고 닫을 때 모두 애니메이션이 보이도록 항상 렌더링하고, 닫힌 상태는 inert로 숨긴다 */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        role="dialog"
        aria-modal="true"
        aria-label="메뉴"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <button
          type="button"
          aria-label="메뉴 닫기"
          tabIndex={-1}
          onClick={closeMenu}
          className={`absolute inset-0 cursor-default bg-forest/10 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          className={`absolute inset-y-0 left-0 w-72 max-w-[85vw] transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${
            menuOpen
              ? "translate-x-0 shadow-pop"
              : "-translate-x-full shadow-none"
          }`}
        >
          <Sidebar onNavigate={closeMenu} onClose={closeMenu} />
        </aside>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader onOpenMenu={() => setMenuOpen(true)} />
        {children}
      </div>
    </div>
  );
}
