import { Status } from "@/entities/status/type";
import StatusDot from "@/components/dot/StatusDot";

interface ActivateBadgeProps {
  status: Status;
  onLabel?: string;
  offLabel?: string;
  partialLabel?: string;
}

const TEXT: Record<Status, string> = {
  on: "text-on-text",
  partial: "text-ink-2",
  off: "text-ink-3",
};

/** 상태 표시: 작은 점 + 텍스트. 배경 박스 없이 쓴다. */
export default function ActivateBadge({
  status,
  onLabel = "전체 켜짐",
  offLabel = "꺼짐",
  partialLabel = "일부 켜짐",
}: ActivateBadgeProps) {
  const label =
    status === "on" ? onLabel : status === "partial" ? partialLabel : offLabel;

  return (
    <span className={`inline-flex shrink-0 items-center gap-2 text-[13px] ${TEXT[status]}`}>
      <StatusDot status={status} />
      {label}
    </span>
  );
}
