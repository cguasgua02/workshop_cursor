import Image from "next/image";

import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image
        src="/logo/iso-marketlab.webp"
        alt=""
        width={28}
        height={28}
        priority
        className="size-7 object-contain"
      />
      {showWordmark ? (
        <span className="text-lg font-semibold tracking-tight">
          <span className="text-foreground">Market</span>
          <span className="text-brand">Lab</span>
        </span>
      ) : null}
    </span>
  );
}
