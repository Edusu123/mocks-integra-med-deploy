import { cn } from "@/lib/utils";
import { Roboto_Mono } from "next/font/google";
import Image from "next/image";

const font = Roboto_Mono({
  subsets: ["latin"],
  weight: ["600"],
});

interface HeaderProps {
  label: string;
}

export const Header = ({ label }: HeaderProps) => {
  return (
    <div className="w-full flex flex-col gap-y-4 items-center justify-center">
      <h1 className={cn("text-3xl font-semibold", font.className)}>
        {/* Integra Med */}
        <Image src="/logo.png" alt="Integra Med Logo" width={160} height={70} />
      </h1>

      {/* <p className="text-muted-foreground text-sm">{label}</p> */}
    </div>
  );
};
