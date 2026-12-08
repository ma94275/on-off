interface CardButtonProps {
  title: React.ReactNode;
  isSelected: boolean;
  onClick: () => void;
  /** 탭으로 쓸 때 role="tab" */
  role?: "tab";
  hint?: string;
}

/** 세그먼트 컨트롤 · 탭의 한 칸 */
export default function CardButton({ title, isSelected, onClick, role, hint }: CardButtonProps) {
  return (
    <button
      type="button"
      role={role}
      aria-selected={role === "tab" ? isSelected : undefined}
      aria-pressed={role === "tab" ? undefined : isSelected}
      title={hint}
      onClick={onClick}
      className={`flex h-7 shrink-0 items-center rounded px-2.5 text-[13px] transition-colors ${
        isSelected
          ? "bg-on-bg font-medium text-on-text"
          : "text-ink-3 hover:bg-subtle hover:text-ink"
      }`}
    >
      {title}
    </button>
  );
}
