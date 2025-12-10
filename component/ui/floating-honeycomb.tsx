"use client"

import Image from "next/image"

export function FloatingHoneycomb() {
  return (
    <>
      {/* Shape 1: Top-left area */}
      <div className="fixed left-[12%] top-[18%] w-24 h-24 opacity-[0.15] pointer-events-none z-0 animate-spin-slow">
        <div
          className="relative w-full h-full"
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            filter:
              "brightness(1.4) saturate(1.3) contrast(1.1) sepia(0.2) drop-shadow(0 0 20px rgba(255, 193, 7, 0.3))",
          }}
        >
          <Image src="/images/honeycomb-honey.jpeg" alt="" fill className="object-cover" />
        </div>
      </div>

      {/* Shape 2: Middle-right area */}
      <div className="fixed right-[9%] top-[34%] w-28 h-28 opacity-[0.18] pointer-events-none z-0 animate-spin-reverse-slow">
        <div
          className="relative w-full h-full"
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            filter:
              "brightness(1.4) saturate(1.3) contrast(1.1) sepia(0.2) drop-shadow(0 0 25px rgba(255, 193, 7, 0.35))",
          }}
        >
          <Image src="/images/honeycomb-honey.jpeg" alt="" fill className="object-cover" />
        </div>
      </div>

      {/* Shape 3: Bottom-left area */}
      <div className="fixed left-[8%] top-[75%] w-26 h-26 opacity-[0.16] pointer-events-none z-0 animate-spin-slow delay-1000">
        <div
          className="relative w-full h-full"
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            filter:
              "brightness(1.4) saturate(1.3) contrast(1.1) sepia(0.2) drop-shadow(0 0 22px rgba(255, 193, 7, 0.32))",
          }}
        >
          <Image src="/images/honeycomb-honey.jpeg" alt="" fill className="object-cover" />
        </div>
      </div>

      {/* Soft glowing circle — left side */}
      <div
        className="fixed left-[15%] top-[45%] w-20 h-20 opacity-[0.22] pointer-events-none z-0 animate-pulse-slow"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 193, 7, 0.75) 0%, rgba(255, 193, 7, 0.35) 50%, transparent 100%)",
          filter: "blur(2px) drop-shadow(0 0 20px rgba(255, 193, 7, 0.55))",
          borderRadius: "50%",
        }}
      />

      {/* Soft glowing circle — right side */}
      <div
        className="fixed right-[15%] top-[65%] w-24 h-24 opacity-[0.25] pointer-events-none z-0 animate-pulse-slow delay-500"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 193, 7, 0.8) 0%, rgba(255, 193, 7, 0.4) 50%, transparent 100%)",
          filter: "blur(2px) drop-shadow(0 0 22px rgba(255, 193, 7, 0.55))",
          borderRadius: "50%",
        }}
      />

      {/* Soft glowing circle — center */}
<div
  className="fixed left-1/2 top-[52%] w-16 h-16 opacity-[0.25] pointer-events-none z-0 animate-pulse-slow"
  style={{
    transform: "translateX(-50%)", // centers horizontally
    background:
      "radial-gradient(circle, rgba(255, 193, 7, 0.85) 0%, rgba(255, 193, 7, 0.45) 50%, transparent 100%)",
    filter: "blur(2px) drop-shadow(0 0 24px rgba(255, 193, 7, 0.6))",
    borderRadius: "50%",
  }}
/>

    </>
  )
}
