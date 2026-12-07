import Breadcrumb from "./Breadcrumb";
import AdminIdentity from "./AdminIdentity";
import ApiStatusBadge from "@/components/ApiStatusBadge";
import LogoutButton from "@/components/button/LogoutButton";
import { MenuIcon } from "@/components/icons";

function Divider() {
  return <span aria-hidden="true" className="hidden h-5 w-px bg-line sm:block" />;
}

/** 콘텐츠 영역 상단: 현재 위치 · 시스템 상태 · 관리자 */
export default function AppHeader({ onOpenMenu }: { onOpenMenu: () => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-line bg-surface px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="메뉴 열기"
          className="-ml-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-ink-2 hover:bg-subtle hover:text-ink lg:hidden"
        >
          <MenuIcon />
        </button>
        <Breadcrumb />
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        <ApiStatusBadge />
        <Divider />
        <AdminIdentity />
        <LogoutButton />
      </div>
    </header>
  );
}
