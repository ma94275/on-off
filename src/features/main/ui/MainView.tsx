"use client";
import { useState } from "react";
import Link from "next/link";
import { useDeviceContext } from "@/context/DeviceContext";
import PageShell, { PageHeader } from "@/components/layout/PageShell";
import ActivateBadge from "@/components/badge/ActivateBadge";
import CardButton from "@/components/button/CardButton";
import Button, { LinkButton } from "@/components/ui/Button";
import { ChevronRightIcon, PlusIcon } from "@/components/icons";
import { getZoneStatus } from "@/entities/status/util";
import { Status } from "@/entities/status/type";

type Filter = "all" | "on" | "off";

const FILTERS: { key: Filter; label: string; hint: string }[] = [
  { key: "all", label: "전체", hint: "모든 구역" },
  { key: "on", label: "켜짐", hint: "스위치가 하나라도 켜진 구역" },
  { key: "off", label: "꺼짐", hint: "모든 스위치가 꺼진 구역" },
];

// 데스크톱 표 열: 구역 | 상태 | 켜진 스위치 | 이동
const ROW_GRID =
  "sm:grid sm:grid-cols-[minmax(0,1fr)_120px_96px_16px] sm:items-center sm:gap-6";

/** 요약 수치. primary는 연한 그린 + 딥그린 숫자, 나머지는 보조 배경 + 짙은 숫자 */
function Summary({
  label,
  value,
  total,
  primary = false,
}: {
  label: string;
  value: number | string;
  total?: number | string;
  primary?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-2 rounded-md px-5 py-4 ${primary ? "bg-on-bg" : "bg-subtle"}`}>
      <dt className={`text-[13px] ${primary ? "font-medium text-on-text" : "text-ink-3"}`}>{label}</dt>
      <dd
        className={`text-3xl font-semibold tracking-tight tabular-nums ${primary ? "text-on-text" : "text-ink"}`}
      >
        {value}
        {total !== undefined && (
          <span className={`ml-1.5 text-lg font-normal ${primary ? "text-on-text/60" : "text-ink-4"}`}>
            / {total}
          </span>
        )}
      </dd>
    </div>
  );
}

export default function MainView() {
  const { zones, isLoading, apiStatus, refresh } = useDeviceContext();
  const [filter, setFilter] = useState<Filter>("all");

  const rows = zones.map((z) => ({
    zone: z,
    status: getZoneStatus(z.deviceStatus.map((d) => d.status)),
    onCount: z.deviceStatus.filter((d) => d.status === "on").length,
    total: z.deviceStatus.length,
  }));
  const totalSwitches = rows.reduce((acc, r) => acc + r.total, 0);
  const activeSwitches = rows.reduce((acc, r) => acc + r.onCount, 0);

  // "켜짐" 필터는 스위치가 하나라도 켜진 구역(전체 켜짐 + 일부 켜짐)을 보여준다.
  const matches = (status: Status, f: Filter) =>
    f === "all" || (f === "on" ? status !== "off" : status === "off");
  const tabCount = (f: Filter) => rows.filter((r) => matches(r.status, f)).length;
  const visible = rows.filter((r) => matches(r.status, filter));
  const loadFailed = !isLoading && apiStatus === "error";
  const pending = isLoading || loadFailed;

  return (
    <PageShell>
      <PageHeader
        title="관리 구역"
        actions={
          <LinkButton href="/new" variant="primary">
            <PlusIcon className="h-3.5 w-3.5" />
            구역 추가
          </LinkButton>
        }
      />

      <dl className="grid grid-cols-2 gap-3">
        <Summary
          primary
          label="켜진 스위치"
          value={pending ? "–" : activeSwitches}
          total={pending ? "–" : totalSwitches}
        />
        <Summary label="관리 구역" value={pending ? "–" : zones.length} />
      </dl>

      <section aria-label="구역 목록" className="flex flex-col gap-3">
        <div role="tablist" aria-label="상태 필터" className="flex gap-1">
          {FILTERS.map((f) => (
            <CardButton
              key={f.key}
              role="tab"
              hint={f.hint}
              isSelected={filter === f.key}
              onClick={() => setFilter(f.key)}
              title={
                <>
                  {f.label}
                  <span className="ml-1.5 tabular-nums text-ink-4">{tabCount(f.key)}</span>
                </>
              }
            />
          ))}
        </div>

        <div className="overflow-hidden rounded-md border border-line">
          <div
            aria-hidden="true"
            className={`hidden border-b border-line bg-subtle px-5 py-2.5 text-xs font-medium text-ink-3 ${ROW_GRID}`}
          >
            <span>구역</span>
            <span>상태</span>
            <span className="text-right">켜진 스위치</span>
            <span />
          </div>

          {loadFailed ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <span className="text-sm font-medium text-ink">구역 목록을 불러오지 못했어요</span>
              <Button size="sm" onClick={() => refresh()}>
                다시 시도
              </Button>
            </div>
          ) : isLoading ? (
            Array.from({ length: 4 }, (_, i) => (
              <div key={i} className={`flex flex-col gap-2 border-b border-line px-4 py-4 last:border-b-0 sm:px-5 ${ROW_GRID}`}>
                <div className="h-4 w-40 animate-pulse rounded bg-subtle" />
                <div className="hidden h-4 w-16 animate-pulse rounded bg-subtle sm:block" />
              </div>
            ))
          ) : visible.length === 0 ? (
            <p className="py-16 text-center text-[13px] text-ink-3">
              {rows.length === 0 ? "등록된 구역이 없어요" : "해당하는 구역이 없어요"}
            </p>
          ) : (
            <ul>
              {visible.map(({ zone, status, onCount, total }) => (
                <li key={zone.id} className="border-b border-line last:border-b-0">
                  <Link
                    href={`/${zone.id}`}
                    className={`group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-subtle sm:px-5 ${ROW_GRID}`}
                  >
                    <div className="flex min-w-0 flex-1 flex-col gap-1 sm:gap-0.5">
                      <p className="truncate text-sm font-medium text-ink group-hover:text-on-text">
                        {zone.title}
                      </p>
                      {zone.description && (
                        <p className="truncate text-[13px] text-ink-3">{zone.description}</p>
                      )}
                      <span className="sm:hidden">
                        <ActivateBadge status={status} />
                      </span>
                    </div>
                    <span className="hidden sm:block">
                      <ActivateBadge status={status} />
                    </span>
                    <span className="shrink-0 text-right text-[13px] tabular-nums text-ink-3">
                      <span className="font-medium text-ink">{onCount}</span> / {total}
                    </span>
                    <span className="shrink-0 text-ink-4 transition-colors group-hover:text-ink">
                      <ChevronRightIcon />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </PageShell>
  );
}
