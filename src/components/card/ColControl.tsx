import Switch from "../switch/Switch";
import ControlProps from "@/entities/control/type";

/** 카드형 보기의 타일. 배경색 없이 토글과 작은 상태 텍스트로만 구분한다. */
export default function ColControl({ number, title, description, isOn, onClick }: ControlProps) {
  return (
    <div
      onClick={onClick}
      className="flex cursor-pointer flex-col gap-4 rounded-md border border-line p-4 transition-colors hover:border-line-strong"
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-ink">
          <span className="mr-2 text-[13px] font-normal tabular-nums text-ink-4">
            {String(number).padStart(2, "0")}
          </span>
          {title}
        </p>
        {description && <p className="truncate text-[13px] text-ink-3">{description}</p>}
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className={`flex items-center gap-2 text-[13px] ${isOn ? "text-on-text" : "text-ink-3"}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${isOn ? "bg-on" : "bg-off"}`} />
          {isOn ? "켜짐" : "꺼짐"}
        </span>
        <Switch isOn={isOn} onClick={onClick} label={`${title} 전원`} />
      </div>
    </div>
  );
}
