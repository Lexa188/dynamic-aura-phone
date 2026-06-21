import { usePhone, usePhoneActions } from "@/lib/phone/store";
import { ChevronLeft, MoreHorizontal } from "lucide-react";

export function AppHeader({
  title,
  subtitle,
  right,
  onBack,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onBack?: () => void;
}) {
  const { goHome } = usePhoneActions();
  void usePhone();
  return (
    <div className="relative z-10 flex items-center gap-3 px-4 pb-3 pt-14">
      <button
        onClick={onBack ?? goHome}
        className="grid size-8 place-items-center rounded-full bg-foreground/10 text-foreground"
        aria-label="Back"
      >
        <ChevronLeft className="size-4" />
      </button>
      <div className="flex-1">
        <h1 className="text-base font-bold tracking-tight text-foreground">{title}</h1>
        {subtitle && <p className="font-mono text-[10px] uppercase tracking-widest text-phone-muted">{subtitle}</p>}
      </div>
      {right ?? (
        <button className="grid size-8 place-items-center rounded-full bg-foreground/10 text-foreground" aria-label="More">
          <MoreHorizontal className="size-4" />
        </button>
      )}
    </div>
  );
}
