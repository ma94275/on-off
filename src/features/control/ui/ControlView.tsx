"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDeviceContext } from "@/context/DeviceContext";
import SortRow from "./SortRow";
import SortCol from "./SortCol";
import CardButton from "@/components/button/CardButton";
import PageShell from "@/components/layout/PageShell";
import ActivateBadge from "@/components/badge/ActivateBadge";
import AllControlCard from "@/components/card/AllControlCard";
import Button, { LinkButton } from "@/components/ui/Button";
import { getZoneStatus } from "@/entities/status/util";

type Layout = "row" | "col";

export default function ControlView() {
  const [layout, setLayout] = useState<Layout>("row");
  const [deleting, setDeleting] = useState(false);
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { zones, isLoading, deleteZone, controlAll } = useDeviceContext();
  const zone = zones.find((z) => z.id === Number(id));

  const handleDelete = async () => {
    if (!zone) return;
    if (
      !window.confirm(
        `"${zone.title}" 구역을 삭제할까요?\n하위 스위치와 명령 기록도 함께 삭제됩니다.`,
      )
    ) {
      return;
    }
    setDeleting(true);
    try {
      await deleteZone(zone.id);
      router.push("/");
    } catch (err) {
      console.error("[API] 구역 삭제 실패:", err);
      alert("구역 삭제에 실패했습니다. 잠시 후 다시 시도해주세요.");
      setDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <PageShell>
        <div className="h-36 animate-pulse rounded-md bg-subtle" />
        <div className="flex flex-col gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-10 animate-pulse rounded bg-subtle" />
          ))}
        </div>
      </PageShell>
    );
  }

  if (!zone) {
    return (
      <PageShell>
        <div className="flex flex-col items-center gap-3 py-20 text-center">
          <span className="text-sm font-medium text-ink">구역을 찾을 수 없어요</span>
          <LinkButton href="/" size="sm">
            관리 구역으로
          </LinkButton>
        </div>
      </PageShell>
    );
  }

  const status = getZoneStatus(zone.deviceStatus.map((d) => d.status));
  const activeCount = zone.deviceStatus.filter((d) => d.status === "on").length;
  const total = zone.deviceStatus.length;

  return (
    <PageShell>
      <section aria-label="구역 정보" className="overflow-hidden rounded-md bg-subtle">
        <div className="flex items-start justify-between gap-4 px-5 pb-5 pt-6 sm:px-6">
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h1 className="text-xl font-semibold tracking-tight text-ink">{zone.title}</h1>
              <ActivateBadge status={status} />
            </div>
            {zone.description && <p className="text-[13px] text-ink-3">{zone.description}</p>}
          </div>
          <Button variant="danger" size="sm" onClick={handleDelete} disabled={deleting}>
            {deleting ? "삭제 중…" : "구역 삭제"}
          </Button>
        </div>
        <AllControlCard
          partNumber={activeCount}
          allNumber={total}
          onControl={(target) => controlAll(zone.id, target)}
        />
      </section>

      <section aria-label="스위치 목록" className="overflow-hidden rounded-md border border-line">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2 sm:px-5">
          <h2 className="text-[13px] font-medium text-ink-2">스위치</h2>
          <div role="group" aria-label="보기 방식" className="flex gap-0.5">
            <CardButton title="목록" isSelected={layout === "row"} onClick={() => setLayout("row")} />
            <CardButton title="카드" isSelected={layout === "col"} onClick={() => setLayout("col")} />
          </div>
        </div>

        {total === 0 ? (
          <p className="py-16 text-center text-[13px] text-ink-3">등록된 스위치가 없어요</p>
        ) : layout === "row" ? (
          <SortRow zoneId={zone.id} />
        ) : (
          <SortCol zoneId={zone.id} />
        )}
      </section>
    </PageShell>
  );
}
