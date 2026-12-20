import Image from "next/image";

export function Mark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <Image
      src="/brand/mark-128.png"
      alt=""
      width={64}
      height={73}
      className={`object-contain ${className}`}
    />
  );
}
