import Switch from "../switch/Switch";
import ControlProps from "@/entities/control/type";

/** 목록형 보기의 한 행. 행 어디를 눌러도 토글된다. 상태는 토글과 작은 텍스트로만 구분한다. */
export default function RowControl({ number, title, description, isOn, onClick }: ControlProps) {
  return (
    <li
      onClick={onClick}
      className="grid cursor-pointer grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-4 border-b border-line px-4 py-3.5 transition-colors last:border-b-0 hover:bg-subtle/60 sm:grid-cols-[28px_minmax(0,1fr)_64px_auto] sm:gap-6 sm:px-5"
    >
      <span className="text-[13px] tabular-nums text-ink-4">{String(number).padStart(2, "0")}</span>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-ink">{title}</p>
        {description && <p className="truncate text-[13px] text-ink-3">{description}</p>}
      </div>
      <span
        className={`hidden items-center gap-2 text-[13px] sm:flex ${isOn ? "text-on-text" : "text-ink-3"}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${isOn ? "bg-on" : "bg-off"}`} />
        {isOn ? "켜짐" : "꺼짐"}
      </span>
      <Switch isOn={isOn} onClick={onClick} label={`${title} 전원`} />
    </li>
  );
}
