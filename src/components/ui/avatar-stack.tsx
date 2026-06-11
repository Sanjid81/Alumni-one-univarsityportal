import Image from "next/image";
import { cn } from "@/lib/cn";

interface AvatarStackProps {
  avatars: { src: string; alt: string }[];
  className?: string;
}

export function AvatarStack({ avatars, className }: AvatarStackProps) {
  return (
    <div className={cn("flex h-[42px] items-center", className)}>
      {avatars.map((avatar, index) => (
        <div
          key={avatar.src}
          className={cn(
            "relative size-[43px] shrink-0 overflow-hidden rounded-full border-2 border-white",
            index > 0 && "-ml-[17px]",
          )}
          style={{ zIndex: avatars.length - index }}
        >
          <Image
            src={avatar.src}
            alt={avatar.alt}
            fill
            className="object-cover"
            sizes="43px"
          />
        </div>
      ))}
    </div>
  );
}
