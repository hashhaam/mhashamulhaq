import Image from "next/image";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-mark ${className}`} aria-hidden="true">
      <Image src="/images/brand/huh-mark.webp" width={256} height={104} alt="" unoptimized />
    </span>
  );
}
