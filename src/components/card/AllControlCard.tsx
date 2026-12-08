import { BinaryStatus } from "@/entities/status/type";
import Button from "@/components/ui/Button";

interface AllControlCardProps {
  partNumber: number;
  allNumber: number;
  onControl: (target: BinaryStatus) => void;
}

/** 구역 전체 켜기/끄기. 구역 정보 패널 하단에 연한 그린 줄로 붙는다. */
export default function AllControlCard({ partNumber, allNumber, onControl }: AllControlCardProps) {
  const allOn = allNumber > 0 && partNumber === allNumber;
  const allOff = partNumber === 0;

  return (
    <div
      role="group"
      aria-label="전체 제어"
      className="flex items-center justify-between gap-4 bg-on-bg px-5 py-3.5 sm:px-6"
    >
      <p className="flex items-baseline gap-2">
        <span className="hidden text-[13px] font-medium text-on-text sm:inline">켜진 스위치</span>
        <span className="text-2xl font-semibold tracking-tight tabular-nums text-on-text">
          {partNumber}
        </span>
        <span className="text-[15px] tabular-nums text-on-text/60">/ {allNumber}</span>
      </p>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => onControl("off")} disabled={allOff}>
          모두 끄기
        </Button>
        <Button
          size="sm"
          variant="primary"
          onClick={() => onControl("on")}
          disabled={allOn || allNumber === 0}
        >
          모두 켜기
        </Button>
      </div>
    </div>
  );
}
