/** 페이지 본문 영역. 사이드바·헤더는 (main)/layout의 AppShell이 그린다. */
export default function PageShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main
      className={`mx-auto flex w-full max-w-[1120px] flex-1 flex-col gap-8 px-4 py-6 sm:px-8 lg:py-10 ${className}`}
    >
      {children}
    </main>
  );
}

/** 페이지 제목 줄: 제목(+상태) 왼쪽, 페이지 수준 동작 오른쪽 */
export function PageHeader({
  title,
  meta,
  actions,
  description,
}: {
  title: React.ReactNode;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-ink">{title}</h1>
          {meta}
        </div>
        {description && <p className="text-[13px] text-ink-3">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-1">{actions}</div>}
    </div>
  );
}
