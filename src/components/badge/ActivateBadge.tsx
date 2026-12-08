import { Status } from "@/entities/status/type";

interface ActivateBadgeProps {
  status: Status;
  onLabel?: string;
  offLabel?: string;
  partialLabel?: string;
}

const STYLE: Record<Status, string> = {
  on: "bg-on-bg text-on-text",
  partial: "bg-partial-bg text-partial-text",
  off: "bg-subtle text-off-text",
};

/** 상태 배지: 상태별 연한 배경 + 텍스트 */
export default function ActivateBadge({
  status,
  onLabel = "전체 켜짐",
  offLabel = "꺼짐",
  partialLabel = "일부 켜짐",
}: ActivateBadgeProps) {
  const label =
    status === "on" ? onLabel : status === "partial" ? partialLabel : offLabel;

  return (
    <span
      className={`inline-flex h-6 shrink-0 items-center rounded px-2 text-xs font-medium ${STYLE[status]}`}
    >
      {label}
    </span>
  );
}
