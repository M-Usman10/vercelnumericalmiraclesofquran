"use client"

import Link from "next/link"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { BookOpen, Home, Mail, ChevronDown } from "lucide-react"

export function Navigation() {
  const [articleOpen, setArticleOpen] = useState(false)
  const closeTimeout = useRef<NodeJS.Timeout | null>(null)

  const handleMouseEnter = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current)
    setArticleOpen(true)
  }

  const handleMouseLeave = () => {
    // Delay closing the dropdown by 1 second
    closeTimeout.current = setTimeout(() => {
      setArticleOpen(false)
    }, 1000)
  }

  return (
    <nav className="bg-emerald-50/80 border-b border-emerald-200 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side: Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 min-w-0 flex-1 mr-4"
          >
            <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-600 flex-shrink-0" />
            <span className="font-bold text-sm sm:text-lg md:text-xl text-emerald-900 leading-tight">
              Numerical Miracles of Quran
            </span>
          </Link>

          {/* Right side */}
          <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
            {/* Home */}
            <Button variant="ghost" size="sm" asChild>
              <Link
                href="/"
                className="flex items-center space-x-1 text-emerald-700 hover:text-emerald-900 transition"
              >
                <Home className="h-4 w-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
            </Button>

            {/* Article Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-1 text-emerald-700 hover:text-emerald-900 transition"
                onClick={() => setArticleOpen(!articleOpen)}
              >
                <BookOpen className="h-4 w-4 text-emerald-600" />
                <span className="hidden sm:inline">Article</span>
                <ChevronDown
                  className={`h-4 w-4 ml-1 transition-transform ${
                    articleOpen ? "rotate-180" : ""
                  }`}
                />
              </Button>

              {/* Dropdown Menu */}
              <div
                className={`absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white border border-emerald-200 transition-all duration-200 origin-top-right ${
                  articleOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
                style={{ zIndex: 60 }}
              >
                <div className="py-1">
                  <Link
                    href="/ta-balance"
                    className="block px-4 py-2 text-sm text-emerald-800 hover:bg-emerald-50 hover:text-emerald-900 transition"
                  >
                    Letter ط Balance
                  </Link>
                  <Link
                    href="/surah-an-nahl"
                    className="block px-4 py-2 text-sm text-emerald-800 hover:bg-emerald-50 hover:text-emerald-900 transition"
                  >
                    Surah An-Nahl
                  </Link>
                  <Link
                    href="/global-structure"
                    className="block px-4 py-2 text-sm text-emerald-800 hover:bg-emerald-50 hover:text-emerald-900 transition"
                  >
                    Global Structure
                  </Link>
                  <Link
                    href="/surah-al-kawthar"
                    className="block px-4 py-2 text-sm text-emerald-800 hover:bg-emerald-50 hover:text-emerald-900 transition"
                  >
                    Surah Al-Kawthar
                  </Link>
                  <Link
                    href="/twelve-surahs"
                    className="block px-4 py-2 text-sm text-emerald-800 hover:bg-emerald-50 hover:text-emerald-900 transition"
                  >
                    Twelve Surahs
                  </Link>
                  <Link
                    href="/surah-al-akhlas"
                    className="block px-4 py-2 text-sm text-emerald-800 hover:bg-emerald-50 hover:text-emerald-900 transition"
                  >
                    Surah Al-Akhlas
                  </Link>
                </div>
              </div>
            </div>

            {/* Contact */}
            <Button variant="ghost" size="sm" asChild>
              <Link
                href="/contact"
                className="flex items-center space-x-1 text-emerald-700 hover:text-emerald-900 transition"
              >
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline">Contact Us</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}