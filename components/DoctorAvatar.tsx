import Image from "next/image";

/** Small round photo of Dr. Vinod Raina — used next to "Medically reviewed by" lines (E-E-A-T trust signal). */
export default function DoctorAvatar({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/images/dr-vinod-raina-avatar.webp"
      alt="Dr. Vinod Raina"
      width={size}
      height={size}
      className={`inline-block shrink-0 rounded-full border border-black/10 bg-white object-cover ${className}`}
    />
  );
}
