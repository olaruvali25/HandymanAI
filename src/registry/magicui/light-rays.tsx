"use client";

import { cn } from "@/lib/utils";

type LightRaysProps = {
  className?: string;
};

const rays = [
  { left: "6%", width: 220, delay: "0s", duration: "20s", rotate: "-22deg" },
  { left: "19%", width: 180, delay: "1.4s", duration: "24s", rotate: "-14deg" },
  { left: "34%", width: 260, delay: "0.9s", duration: "22s", rotate: "-8deg" },
  { left: "50%", width: 200, delay: "2.1s", duration: "26s", rotate: "3deg" },
  { left: "63%", width: 240, delay: "0.4s", duration: "21s", rotate: "11deg" },
  { left: "78%", width: 210, delay: "1.8s", duration: "25s", rotate: "16deg" },
  { left: "90%", width: 170, delay: "0.6s", duration: "23s", rotate: "24deg" },
];

export function LightRays({ className }: LightRaysProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-[rgba(255,122,26,0.14)] via-[rgba(255,161,94,0.06)] to-transparent blur-[2px]" />

      {rays.map((ray, index) => (
        <span
          key={`ray-${index}`}
          className="light-ray absolute -top-[36%] h-[155%] rounded-[999px]"
          style={{
            left: ray.left,
            width: `${ray.width}px`,
            transform: `rotate(${ray.rotate})`,
            animationDelay: ray.delay,
            animationDuration: ray.duration,
          }}
        />
      ))}
    </div>
  );
}
