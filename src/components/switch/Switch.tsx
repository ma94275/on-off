interface SwitchProps {
  isOn: boolean;
  onClick: () => void;
  label?: string;
}

/** ON/OFF 토글. 켜짐은 그린 트랙 + 오른쪽 손잡이, 꺼짐은 회색 트랙 + 왼쪽 손잡이. */
export default function Switch({ isOn, onClick, label }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-[3px] transition-colors duration-150 ${
        isOn ? "bg-on hover:bg-on-hover" : "bg-off hover:bg-line-strong"
      }`}
    >
      <span
        className={`h-[18px] w-[18px] rounded-full bg-white shadow-[0_1px_2px_rgba(23,28,25,0.2)] transition-transform duration-150 ease-out ${
          isOn ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}
