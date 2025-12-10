"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"

export function ChromosomeTooltip({ children }: { children: React.ReactNode }) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <span className="relative inline-block">
      <span
        className="cursor-help border-b-2 border-dotted border-emerald-600 text-emerald-800 font-semibold"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </span>

      {isVisible && (
        <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-72 bg-white rounded-xl shadow-2xl border-2 border-emerald-300 p-4 z-[100000] animate-in fade-in slide-in-from-bottom-2 duration-200">
          {/* Arrow pointing down */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-4 h-4 bg-white border-r-2 border-b-2 border-emerald-300 rotate-45"></div>

          {/* Content */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 border-emerald-200">
                <Image src="/images/chromosome.png" alt="Chromosome structure" fill className="object-cover" />
              </div>
              <div>
                <div className="font-bold text-emerald-800 text-sm mb-1">Chromosome</div>
                <p className="text-xs text-emerald-700 leading-relaxed">
                  A thread-like structure of DNA that carries genetic information in living cells.
                </p>
              </div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-2 border border-emerald-200">
              <p className="text-xs text-emerald-700">
                <span className="font-semibold">Haploid (n):</span> single set of chromosomes (males). 
                <span className="font-semibold">Diploid (2n):</span> two sets of chromosomes (females).
              </p>
            </div>
          </div>
        </div>
      )}
    </span>
  )
}
