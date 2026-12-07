import { StatusProps } from "@/entities/status/type";

export default function StatusDot({ status }: StatusProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
        status === "on"
          ? "bg-on"
          : status === "partial"
            ? "bg-partial"
            : "bg-off"
      }`}
    />
  );
}
