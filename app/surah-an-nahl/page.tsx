import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { FloatingHoneycomb }  from "@/components/ui/floating-honeycomb"
import { ChromosomeTooltip } from "@/components/chromosome-tooltip"
import React from "react"

export default function SurahAnNahlPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 relative overflow-hidden">
      <FloatingHoneycomb />

      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <svg className="w-full h-full animate-pulse" viewBox="0 0 400 400" fill="none">
          <defs>
            <pattern id="islamic-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle
                cx="50"
                cy="50"
                r="30"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
                className="text-emerald-600"
              />
              <circle
                cx="50"
                cy="50"
                r="15"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
                className="text-emerald-600"
              />
              <path
                d="M20 50 L80 50 M50 20 L50 80"
                stroke="currentColor"
                strokeWidth="1"
                className="text-emerald-600"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
        </svg>
      </div>

      <Navigation />

      <div className="max-w-4xl mx-auto py-4 sm:py-8 px-2 sm:px-4 space-y-4 sm:space-y-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-2 sm:space-y-4">
          <h1 className="text-2xl sm:text-4xl font-bold text-emerald-800 mb-2 px-2">
            The Mathematical Miracles in <br />
            Surah An-Nahl
          </h1>
          <p className="text-sm sm:text-lg text-emerald-700 max-w-2xl mx-auto px-2">The Hidden Harmony of Sixteen</p>

         </div>


        {/* Key Numerical Patterns */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 sm:p-10 border border-emerald-200 shadow-sm">
          <h2 className="text-2xl font-bold text-emerald-800 text-center mb-8">
            Patterns of the Number 16 in Surah An-Nahl
          </h2>
          <p className="text-sm sm:text-base text-emerald-700 text-center max-w-2xl mx-auto mb-12 leading-relaxed">
            Surah An-Nahl, the 16th chapter of the Qur'an, takes its name from "An-Nahl," meaning bees. This surah
            beautifully reflects the number 16 through its
            <span className="font-bold"> Mathematical</span> and
            <span className="font-bold"> Biological patterns</span>, symbolizing divine order and balance in creation.
          </p>

          {/* Foundation Block */}
          <div className="mb-10 bg-gradient-to-r from-emerald-50 to-teal-100 rounded-2xl p-6 border-2 border-emerald-300 shadow-md max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <span className="text-5xl font-bold text-emerald-800">16</span>
              <div className="text-left">
                <p className="text-sm text-emerald-700 font-semibold">The Foundation Number</p>
                <p className="text-xs text-emerald-600">
                  Surah number, number of ruku, verse patterns, and divine design
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-4xl mx-auto">
            {/* Block 1 - Chromosomes */}
            <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-50 rounded-xl p-5 border border-emerald-200 shadow-sm hover:shadow-md transition-shadow ">
              <div className="flex items-start gap-3">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full p-2 flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-emerald-800 leading-relaxed">
                  A male bee has 16 <ChromosomeTooltip>chromosomes</ChromosomeTooltip>, while a female bee has 32, , with the male being 
                  haploid (n) and the female diploid (2n), both multiples of 16.
                </p>
              </div>
            </div>

            {/* Block 2 - Rukūʿ */}
            <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-50 rounded-xl p-5 border border-emerald-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full p-2 flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-emerald-800 leading-relaxed">
                  Surah An-Nahl has exactly <span className="font-bold text-emerald-900">16 ruku</span>, reflecting its
                  surah number.
                </p>
              </div> 
            </div>

            {/* Block 3 - Verse 16 */}
            <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-50 rounded-xl p-5 border border-emerald-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full p-2 flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                    />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-emerald-800 leading-relaxed">
                  In Surah An-Nahl, {" "}
                  <span className="font-bold text-emerald-900">verse 16 </span>is the shortest verse, which interestingly corresponds to the surah’s number.
                </p>
              </div>
            </div>

            {/* Block 4 - Verse 92 */}
            <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-50 rounded-xl p-5 border border-emerald-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full p-2 flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-emerald-800 leading-relaxed">
                  Verse 92 is the longest verse, containing 128 letters and <span className="font-bold text-emerald-900">32 words</span>
                  , corresponding to the number of chromosomes in a female bee.
                </p>
              </div>
            </div>

            {/* Block 5 - Absent letters */}
            <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-50 rounded-xl p-5 border border-emerald-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full p-2 flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                    />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-emerald-800 leading-relaxed">
                  In verse 16 of Surah An-Nahl, exactly <span className="font-bold text-emerald-900">16 letters</span>{" "}
                  of the Arabic alphabet are absent, a remarkable linguistic pattern.
                </p>
              </div>
            </div>

            {/* Block 6 - 128 verses */}
            <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-50 rounded-xl p-5 border border-emerald-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full p-2 flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm sm:text-base text-emerald-800 leading-relaxed mb-2">
                    Surah An-Nahl contains <span className="font-bold text-emerald-900">128 verses</span>, a multiple of
                    16 that symbolizes its numerical harmony.
                  </p>
                  <div className="bg-white/60 rounded-lg px-3 py-1.5 inline-block">
                    <p className="text-xs text-emerald-700">
                      <span className="font-semibold">128 = 16 × 8</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* </CHANGE> */}
          </div>
          {/* </CHANGE> */}
        </div>

    
        {/* Global Pattern in the Qur'an */}
        <Card className="bg-white/90 backdrop-blur-sm border-emerald-200 shadow-sm overflow-hidden">
          <CardHeader className="text-center py-4">
            <CardTitle className="text-2xl font-bold text-emerald-900 mb-0">Global Pattern in the Qur'an</CardTitle>
            <p className="text-sm sm:text-base text-emerald-700 font-medium mt-1">
              Two Perspectives of Divine Numerical Harmony
            </p>
          </CardHeader>

          <CardContent className="pt-3 sm:pt-4 px-6 sm:px-8 pb-6 sm:pb-8">
            <div className="mb-8 bg-gradient-to-br from-amber-100 via-yellow-100 to-amber-50 rounded-2xl p-6 border-l-4 border-amber-500 shadow-md max-w-3xl mx-auto relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-full -mr-16 -mt-16"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="font-bold text-amber-800 text-base sm:text-lg">Proof of Divine Origin</span>
                </div>
                <p className="text-amber-900 text-sm sm:text-base leading-relaxed text-center">
                  The Prophet Muhammad ﷺ is described as <span className="font-bold">"Ummi"</span>, one newly emerged
                  from the mother's womb, symbolizing innocence and lack of prior education. Yet, over 23 years, he
                  conveyed the Qur'an, a book of divine wisdom and perfect guidance, proving it is truly the{" "}
                  <span className="font-bold text-amber-800">Word of Allah</span>.
                </p>
              </div>
            </div>

            {/* 886 Section */}
            <div className="mt-6 bg-emerald-50 rounded-2xl p-4 sm:p-6 border-1 border-emerald-200 shadow-sm ">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-gradient-to-br from-emerald-600 to-emerald-500 text-white rounded-xl px-3 py-1 shadow-lg border border-emerald-700">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold">884</div>
                    <div className="text-xs sm:text-sm font-medium mt-1 opacity-90">Total Words</div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 w-full">
                  <div className="bg-white rounded-xl p-4 border-1 border-teal-300 shadow-sm hover:shadow-lg hover:border-teal-400 transition-all">
                    <h4 className="font-bold text-teal-900 text-sm sm:text-base mb-2">Global Qur'anic Pattern</h4>
                    <p className="text-xs sm:text-sm text-teal-800 leading-relaxed">
                      All the 16th verses across the Qur'an (85 surahs) contain a total of{" "}
                      <span className="font-bold text-teal-900">884 words</span>, forming a global pattern.
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-4 border-1 border-emerald-300 shadow-sm hover:shadow-lg hover:border-emerald-400 transition-all">
                    <h4 className="font-bold text-emerald-900 text-sm sm:text-base mb-2">Surah An-Nahl Specific</h4>
                    <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                      In Surah An-Nahl, the word "Nahl" (النحل) appears at position{" "}
                      <span className="font-bold text-emerald-900">884</span>, matching the global pattern.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3769 Section */}
            <div className="mt-6 bg-emerald-50 rounded-2xl p-4 sm:p-6 border-1 border-emerald-200 shadow-sm">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-gradient-to-br from-emerald-600 to-emerald-500 text-white rounded-xl px-3 py-1 shadow-lg border border-teal-700">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold">3769</div>
                    <div className="text-xs sm:text-sm font-medium mt-1 opacity-90">Total Letters</div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 w-full">
                  <div className="bg-white rounded-xl p-4 border-1 border-teal-300 shadow-sm hover:shadow-lg hover:border-teal-400 transition-all">
                    <h4 className="font-bold text-teal-900 text-sm sm:text-base mb-3 text-center">
                      Global Qur'anic Pattern
                    </h4>
                    <div className="space-y-3">
                      <div className="text-xs sm:text-sm text-teal-800 leading-relaxed text-center">
                        When the 16th verses from all <span className="font-bold text-teal-900">85 surahs</span> are
                        examined together, a remarkable pattern emerges.
                      </div>

                      <div className="text-xs sm:text-sm text-teal-800 leading-relaxed text-center">
                        They are found to contain exactly <span className="font-bold text-teal-900">3769 letters</span>{" "}
                        in total. This forms a stunning display of mathematical balance and divine design within the
                        Qur'an.
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 border-1 border-emerald-300 shadow-sm hover:shadow-lg hover:border-emerald-400 transition-all">
                    <h4 className="font-bold text-emerald-900 text-sm sm:text-base mb-3 text-center">
                      Surah An-Nahl Specific
                    </h4>

                    <div className="space-y-3">
                      <div className="text-xs sm:text-sm text-emerald-800 leading-relaxed text-center">
                        From the start of Surah An-Nahl to verse 68, there are exactly{" "}
                        <span className="font-bold text-emerald-900">3769 letters</span>, aligning with the global
                        pattern.
                      </div>

                      <div className="text-xs sm:text-sm text-emerald-800 leading-relaxed text-center">
                        The bee-related verses (16:68–69) contain{" "}
                        <span className="font-bold text-emerald-900">37 words</span>.
                      </div>

                      <div className="text-xs sm:text-sm text-emerald-800 leading-relaxed text-center">
                        As the theme ends at verse 69, the number{" "}
                        <span className="font-bold text-emerald-900">3769</span> perfectly signifies the completion of
                        this topic.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full bg-gradient-to-r from-teal-100 via-emerald-50  to-teal-100 rounded-xl p-4 sm:p-6 border-1 border-emerald-300 shadow-sm mt-4">
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                    {/* 3769 Number Box */}
                    <div className="bg-gradient-to-br from-emerald-400 to-emerald-300 text-white rounded-xl px-4 py-2 shadow-lg">
                      <div className="text-2xl sm:text-3xl font-extrabold">3769</div>
                    </div>

                    {/* Arrows and Labels Container */}
                    <div className="flex flex-col gap-3">
                      {/* First Arrow - 37 words */}
                      <div className="flex items-center gap-2">
                        <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                        <div className="bg-white rounded-lg px-4 py-2 border border-emerald-300 shadow-sm">
                          <p className="text-xs sm:text-sm font-semibold text-emerald-800">37 words in verses 68–69</p>
                        </div>
                      </div>

                      {/* Second Arrow - 69 verse */}
                      <div className="flex items-center gap-2">
                        <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                        <div className="bg-white rounded-lg px-4 py-2 border border-teal-300 shadow-sm">
                          <p className="text-xs sm:text-sm font-semibold text-teal-800">
                            69 — verse where the bee theme ends
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* </CHANGE> */}
              </div>
            </div>

            {/* 119 Section */}
            <div className="mt-6 bg-emerald-50 rounded-2xl p-4 sm:p-6 border-1 border-emerald-200 shadow-sm">
              <div className="flex flex-col items-center space-y-4">
                <div className="bg-gradient-to-br from-emerald-600 to-emerald-500 text-white rounded-xl px-3 py-1 shadow-lg border border-emerald-700">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold">119</div>
                    <div className="text-xs sm:text-sm font-medium mt-1 opacity-90">Words/Verses</div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 w-full">
                  <div className="bg-white rounded-xl p-4 border-1 border-teal-300 shadow-sm hover:shadow-lg hover:border-teal-400 transition-all">
                    <h4 className="font-bold text-teal-900 text-sm sm:text-base mb-2">Global Qur'anic Pattern</h4>
                    <p className="text-xs sm:text-sm text-teal-800 leading-relaxed">
                      Surah An-Nahl includes 8 verses that are multiples of 16, (16, 32, 48, 64, 80, 96, 112, 128).
                      Together, these verses contain <span className="font-bold text-teal-900">119 words</span>, the
                      Abjad value of "An-Nahl".
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-4 border-1 border-emerald-300 shadow-sm hover:shadow-lg hover:border-emerald-400 transition-all">
                    <h4 className="font-bold text-emerald-900 text-sm sm:text-base mb-2">Surah An-Nahl Specific</h4>
                    <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                      From the start of the Qur'an up to verse 128 of Surah An-Nahl, there are exactly{" "}
                      <span className="font-bold text-emerald-900">119 verses</span> numbered as multiples of 16.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Connection Highlight (Now Emerald Theme) */}
            <div className="mt-6 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 rounded-xl p-4 max-w-3xl mx-auto">
              <p className="text-emerald-900 text-xs sm:text-sm leading-relaxed text-center">
                <span className="font-bold text-emerald-800">✨ Divine Harmony:</span> The same numbers appear in both
                perspectives, a remarkable connection between the global Qur'anic pattern and Surah An-Nahl.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Surah An-Nahl Insights - Now a Separate Section */}
        <Card className="bg-white/90 backdrop-blur-sm border-emerald-200 shadow-sm overflow-hidden">
          <CardHeader className="text-center py-4">
            <CardTitle className="text-2xl font-bold text-emerald-800 mb-0">
              Surah An-Nahl Insights
            </CardTitle>
            <p className="text-sm sm:text-base text-emerald-700 font-medium mt-1">Divine Patterns in Verse 16:11</p>
          </CardHeader>

          <CardContent className="px-6 sm:px-8 pt-3 sm:pt-4 pb-6 sm:pb-8">
            {/* Verse 16:11 Display */}
            <div className="mb-6 bg-gradient-to-br from-amber-100/60 to-yellow-100/60 rounded-xl p-4 border-l-4 border-amber-500 shadow-sm max-w-3xl mx-auto text-center">
              <div className="mb-2">
                <Badge className="bg-amber-500 text-white px-3 py-1 text-xs sm:text-sm font-semibold">
                  Verse 16:11
                </Badge>
              </div>

              {/* Arabic Verse */}
              <p className="text-amber-900 font-bold text-base sm:text-lg leading-relaxed mb-2 font-arabic">
                ينبت لكم به الزرع والزيتون والنخيل والأعنب ومن كل الثمرت إن فيذلك لءاية لقوم يتفكرون
              </p>

              {/* English Translation */}
              <p className="text-amber-800 text-xs sm:text-sm italic">
                "He causes <span className="font-bold">crops</span>, <span className="font-bold">olives</span>, <span className="font-bold">date palms</span>, <span className="font-bold">grapes</span>, and <span className="font-bold">all kinds of fruits</span> to grow for you, surely in that
                is a sign for those who reflect."
              </p>
            </div>

            {/* Inner Grid of Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Left: Natural Creations */}
              <Card className="bg-white/80 backdrop-blur-sm border-emerald-200 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base sm:text-xl text-emerald-800 flex items-center gap-2">
          <span className="bg-emerald-500 text-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-bold">
            5
          </span>
          <span className="text-sm sm:text-base">Natural Creations in Verse 11</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-1 sm:space-y-2">
        {/* Header Row */}
        <div className="flex items-center justify-between p-1.5 sm:p-2 bg-emerald-100/80 rounded-lg font-semibold text-[11px] sm:text-sm text-emerald-800">
          <div className="w-32 sm:w-36">Word</div>
          <div className="flex justify-center w-16 sm:w-20">Digit Sum</div>
          <div className="flex justify-center w-16 sm:w-20">Letters</div>
          <div className="flex justify-center w-16 sm:w-20">Total</div>
        </div>

        {/* Data Rows */}
        {[
          { word: "الزرع", emoji: "🌾", english: "Wheat", digit: "11", letters: "5", total: "16" },
          { word: "الزيتون", emoji: "🫒", english: "Olive", digit: "9", letters: "7", total: "16" },
          { word: "النخل", emoji: "🌴", english: "Date Palm", digit: "10", letters: "6", total: "16" },
          { word: "الأعناب", emoji: "🍇", english: "Grapes", digit: "10", letters: "6", total: "16" },
          { word: "الثمرت", emoji: "🍊", english: "Fruits", digit: "10", letters: "6", total: "16" },
        ].map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-1.5 sm:p-2 bg-emerald-50 rounded-lg text-[11px] sm:text-sm font-semibold text-emerald-700"
          >
            {/* Word + Emoji with Tooltip */}
            <div className="flex items-center gap-2 w-32 sm:w-36 relative group">
              <Badge variant="secondary" className="text-[11px] sm:text-sm px-1.5 py-0.5 tracking-wide">
                {item.word}
              </Badge>

              <span className="text-base sm:text-lg transition-transform duration-200 hover:scale-125 relative cursor-pointer">
                {item.emoji}
                {/* Tooltip */}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 rounded bg-emerald-800 text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.english}
                </span>
              </span>
            </div>

            {/* Digit Sum */}
            <div className="flex justify-center w-16 sm:w-20">{item.digit}</div>
            {/* Letters */}
            <div className="flex justify-center w-16 sm:w-20">{item.letters}</div>
            {/* Total */}
            <div className="flex justify-center w-16 sm:w-20 text-emerald-800 font-bold">{item.total}</div>
          </div>
        ))}
      </CardContent>
    </Card>

              {/* Right: Abjad Value & Digit Sum */}
          <Card className="bg-white/80 backdrop-blur-sm border-emerald-200">
            <CardHeader>
              <CardTitle className="text-base sm:text-xl text-emerald-800 flex items-center gap-2">
                <span className="text-sm sm:text-base">Abjad Value & Digit Sum of First Letter (الزرع)</span>
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-1 sm:space-y-2">
              {[
                "ا (Alif) = 1",
                "ل (Laam) = 30",
                "ز (Zaay) = 7",
                "ر (Raa) = 200",
                "ع (Ayn) = 70",
                "Total = 308 → 3 + 0 + 8 = 11",
              ].map((line, index) => (
                <div
                  key={index}
                  className="p-2 sm:p-2 bg-emerald-50 rounded-lg text-center font-semibold text-xs sm:text-sm"
                >
                  {line}
                </div>
              ))}
            </CardContent>
          </Card>
            </div>
          </CardContent>
        </Card>


{/* Special Observations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Group 1: Verses with exactly 16 words*/}
          <Card className="bg-white/80 backdrop-blur-sm border-emerald-200">
            <CardHeader>
              <CardTitle className="text-base sm:text-xl text-emerald-800 flex items-center gap-2">
                <span className="text-sm sm:text-base">Verses with exactly 16 words</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-between p-2 sm:p-3 bg-emerald-50 shadow-sm rounded-lg">
                <span className="font-semibold text-xs sm:text-sm">First appears: 16:11</span>
                <Badge variant="secondary" className="text-xs">
                  5th prime number
                </Badge>
              </div>
              <div className="flex items-center justify-between p-2 sm:p-3 bg-emerald-50 shadow-sm rounded-lg">
                <span className="font-semibold text-xs sm:text-sm">Second appears: 16:103</span>
                <Badge variant="secondary" className="text-xs">
                  27th prime number
                </Badge>
              </div>
              <div className="flex items-center justify-between p-2 sm:p-3 bg-emerald-50 shadow-sm rounded-lg">
                <span className="font-semibold text-xs sm:text-sm">Chromosomes in female bee</span>
                <Badge variant="secondary" className="text-xs">
                  5+27=32
                </Badge>
              </div>
              <div className="flex items-center justify-between p-2 sm:p-3 bg-emerald-50 shadow-sm rounded-lg">
                <span className="font-semibold text-xs sm:text-sm">Surahs in Quran</span>
                <Badge variant="secondary" className="text-xs">
                  103+11=114
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Group 2: Arabic word from "honey*/}
          <Card className="bg-white/80 backdrop-blur-sm border-emerald-200 honey-corner-decoration honey-bg-animation relative overflow-hidden">
            <CardHeader className="pb-1">
              <CardTitle className="text-base sm:text-xl text-emerald-800 flex items-center gap-2">
                <span className="text-sm sm:text-base">
                  Arabic word from "honey"(<span className="honey-text">عسل</span>)🍯 & its Arabic letter positions
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 sm:space-y-3 relative z-10">
              <div className="honey-bubble-1"></div>
              <div className="honey-bubble-2"></div>
              <div className="honey-bubble-3"></div>
              <div className="honey-bubble-4"></div>
              <div className="honey-bubble-5"></div>

              {[
                "ع (Ayn)= 18th letter",
                "س (Seen) = 12th letter",
                "ل (Laam) = 23rd letter",
                "Sum =53 → 16th prime number",
              ].map((surah, index) => (
                <div key={index} className="p-3 bg-emerald-50 rounded-lg text-center font-semibold text-xs sm:text-sm">
                  {surah}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Key Numerical Harmony */}
        <section className="bg-white/90 backdrop-blur-sm rounded-2xl border-1 border-emerald-200 shadow-sm p-6 sm:p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-emerald-800 mb-2">Key Numerical Harmony</h3>
            <p className="text-base sm-text-lg text-emerald-700">Four Elements of Divine Mathematical Unity</p>
          </div>

          {/* Key Values in Elegant Layout */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Value 1: Verse Numbers */}
              <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-4 border-1 border-emerald-200 hover:border-emerald-400 hover:shadow-lg transition-all group">
                <div className="text-center">
                  <div className="inline-block bg-emerald-100 rounded-full px-3 py-1 mb-3">
                    <span className="text-xs font-semibold text-emerald-700">Verse Numbers</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-3xl font-bold text-emerald-900 block">1360</span>
                  </div>
                  <div className="text-xs text-emerald-600 mb-2">
                    <span className="font-medium">16 × 85</span>
                  </div>
                  <p className="text-xs text-emerald-700 italic leading-relaxed">16th verses across 85 surahs in Quran</p>
                </div>
              </div>

              {/* Value 2: Total Words */}
              <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-4 border-1 border-emerald-200 hover:border-emerald-400 hover:shadow-lg transition-all group">
                <div className="text-center">
                  <div className="inline-block bg-emerald-100 rounded-full px-3 py-1 mb-3">
                    <span className="text-xs font-semibold text-emerald-700">Total Words</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-3xl font-bold text-emerald-900 block">884</span>
                  </div>
                  <div className="h-6 mb-2"></div>
                  <p className="text-xs text-emerald-700 italic leading-relaxed">Words in all 16th verses in Quran</p>
                </div>
              </div>

              {/* Value 3: Surah Number */}
              <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-4 border-1 border-emerald-200 hover:border-emerald-400 hover:shadow-lg transition-all group">
                <div className="text-center">
                  <div className="inline-block bg-emerald-100 rounded-full px-3 py-1 mb-3">
                    <span className="text-xs font-semibold text-emerald-700">Surah Number</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-3xl font-bold text-emerald-900 block">16</span>
                  </div>
                  <div className="h-6 mb-2"></div>
                  <p className="text-xs text-emerald-700 italic leading-relaxed">Position of Surah An-Nahl in Quran</p>
                </div>
              </div>

              {/* Value 4: Words in Surah */}
              <div className="bg-gradient-to-br from-white to-emerald-50 rounded-xl p-4 border-1 border-emerald-200 hover:border-emerald-400 hover:shadow-lg transition-all group">
                <div className="text-center">
                  <div className="inline-block bg-emerald-100 rounded-full px-3 py-1 mb-3">
                    <span className="text-xs font-semibold text-emerald-700">Words in Surah</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-3xl font-bold text-emerald-900 block">1844</span>
                  </div>
                  <div className="h-6 mb-2"></div>
                  <p className="text-xs text-emerald-700 italic leading-relaxed">Total words in Surah An-Nahl</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mathematical Unity - Sum Calculation */}
<div className="max-w-3xl mx-auto">
  <div className="bg-emerald-50 rounded-2xl p-6 border-1 border-emerald-200 shadow-sm hover:border-emerald-400 transition-all">
    <div className="text-center mb-4">
      <span className="inline-block bg-emerald-100 text-emerald-800 rounded-full px-4 py-1 text-xs font-bold mb-3">
        DIVINE UNITY
      </span>
    </div>

    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-4">
      <span className="text-emerald-700 font-bold">1360</span>
      <span className="text-emerald-600">+</span>
      <span className="text-emerald-700 font-bold">884</span>
      <span className="text-emerald-600">+</span>
      <span className="text-emerald-700 font-bold">16</span>
      <span className="text-emerald-600">+</span>
      <span className="text-emerald-700 font-bold">1844</span>
      <span className="text-emerald-600 text-2xl">=</span>
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-400 text-white rounded-xl px-4 py-2 shadow-md">
        <span className="text-2xl sm:text-3xl font-bold">4104</span>
      </div>
    </div>

    <div className="bg-white/70 rounded-xl p-4 border border-emerald-200">
      <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed text-center">
        <span className="font-bold text-emerald-900">✨ Perfect Alignment:</span> This sum of{" "}
        <span className="font-bold">4104</span> precisely matches the Abjad value of verse 68,
        demonstrating the intricate numerical harmony and divine mathematical structure
        woven throughout Surah An-Nahl.
      </p>
    </div>
  </div>
</div>

          {/* </CHANGE> */}
        </section>
        
        {/* Mathematical Harmony in Surah An-Nahl */}
        <section className="bg-white/90 backdrop-blur-sm rounded-2xl border border-emerald-200 shadow-sm p-6 sm:p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-emerald-800 mb-2">Mathematical Harmony in Surah An-Nahl</h3>
            <p className="text-base sm-text-lg text-emerald-700">Divine Numerical Patterns in Verses 68-69</p>
          </div>

          {/* Verse 16:68 Display */}
          <div className="mb-8 bg-gradient-to-br from-amber-100/60 to-yellow-100/60 rounded-xl p-4 border-l-4 border-amber-500 shadow-sm max-w-3xl mx-auto text-center">
            <div className="mb-2">
              <Badge className="bg-amber-500 text-white px-3 py-1 text-xs sm:text-sm font-semibold">Verse 16:68</Badge>
            </div>

            {/* Arabic Verse */}
            <p className="text-amber-900 font-bold text-base sm:text-lg leading-relaxed mb-2 font-arabic">
              وأوحى ربك إلى النحل أن اتخذي من الجبال بيوتا ومن الشجر وممايعرشون
            </p>

            {/* English Translation */}
            <p className="text-amber-800 text-xs sm:text-sm italic">
              "And your Lord inspired the bee: 'Make ˹your˺ homes in the mountains, the trees, and in what people
              construct.'"
            </p>
          </div>

          {/* Three Pattern Blocks */}
          <div className="grid grid-cols-1 gap-4 sm:gap-6 mb-6 max-w-4xl mx-auto">

            {/* Pattern 1: Verse 69 */}
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-5 border-1 border-emerald-200 shadow-sm hover:shadow-lg transition-all">
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-gradient-to-br from-teal-600 to-emerald-600 rounded-full p-2">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-teal-900 text-sm sm:text-base">Unique Letters & Verses</h3>
              </div>
              <div className="bg-white/70 rounded-lg p-3">
                <p className="text-xs sm:text-sm text-teal-800 leading-relaxed text-center">
                  Verse 68 contains <span className="font-bold text-teal-900">54 letters</span>, of which{" "}
                  <span className="font-bold text-teal-900">16 are unique</span>. Surah An-Nahl comprises{" "}
                  <span className="font-bold text-teal-900">128 verses</span>, aligning perfectly with the theme of 16. 
                  From the beginning of the verse up to the word ‘النحل’ (including it), the phrase<br /> ‘وأوحى ربك إلى النحل’ contains 
                  {' '}<span className='font-bold text-teal-900'>16 letters</span>
                </p>
                
              </div>
            </div>

            {/* Pattern 2: Powers of 16 */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border-1 border-emerald-200 shadow-sm hover:shadow-lg transition-all">
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full p-2">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-bold text-emerald-900 text-sm sm:text-base">Powers of 16 in Final Verse 128</h3>
              </div>

              <div className="bg-white/70 rounded-lg p-3 mb-3">
                <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed text-center">
                  The final verse (<span className="font-bold text-emerald-900">128</span>) of Surah An-Nahl
                  demonstrates remarkable mathematical harmony. It contains exactly{" "}
                  <span className="font-bold text-emerald-900">8 words</span> and{" "}
                  <span className="font-bold text-emerald-900">32 letters</span>, creating perfect powers of 16 when
                  multiplied, showcasing the divine numerical structure woven throughout the surah.
                </p>
              </div>

              {/* Calculation Steps */}
              <div className="space-y-3">
                {/* Step 1 */}
                <div className="bg-white/70 rounded-lg p-3 border border-emerald-200">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-emerald-700">8 words</span>
                    <span className="text-emerald-600">×</span>
                    <span className="text-sm font-semibold text-emerald-700">32 letters</span>
                  </div>
                  <div className="bg-gradient-to-r from-emerald-100 to-teal-100 rounded px-2 py-1 text-center">
                    <span className="text-base font-bold text-emerald-900">= 256 (16²)</span>
                  </div>
                  <p className="text-xs text-emerald-600 mt-1 text-center">First power of 16</p>
                </div>

                {/* Arrow Down */}
                <div className="flex justify-center">
                  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>

                {/* Step 2 */}
                <div className="bg-white/70 rounded-lg p-3 border border-teal-200">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-teal-700">256 ÷ 16 = 16</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-sm font-semibold text-teal-700">256 ÷ 2 = 128</span>
                  </div>
                  <p className="text-xs text-teal-600 mt-1 text-center">Division reveals 16 and 128</p>
                </div>

                {/* Arrow Down */}
                <div className="flex justify-center">
                  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>

                {/* Step 3 */}
                <div className="bg-white/70 rounded-lg p-3 border border-emerald-200">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-emerald-700">128 × 32</span>
                  </div>
                  <div className="bg-gradient-to-r from-emerald-100 to-teal-100 rounded px-2 py-1 text-center">
                    <span className="text-base font-bold text-emerald-900">= 4096 (16³)</span>
                  </div>
                  <p className="text-xs text-emerald-600 mt-1 text-center">Third power of 16</p>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Highlight */}
          <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 rounded-xl p-4 border-l-4 border-amber-500 shadow-sm max-w-3xl mx-auto">
            <p className="text-amber-900 text-xs sm:text-sm leading-relaxed text-center">
              <span className="font-bold text-amber-800">✨ Divine Mathematical Precision:</span> The final verse (128)
              of Surah An-Nahl contains exactly 8 words and 32 letters, creating a perfect mathematical harmony with
              powers of 16 (16², 16³), demonstrating the miraculous numerical structure of the Qur'an.
            </p>
          </div>
        </section>

        {/* Abjad and the Number 16 */}
        <section className="bg-white/90 backdrop-blur-sm rounded-2xl border border-emerald-200 shadow-sm p-6 sm:p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-emerald-800 mb-2">Abjad and the Number 16</h3>
            <p className="text-sm sm:text-base text-emerald-700">Divine Numerical Harmony in Abjad Values</p>
          </div>

          {/* Introduction */}
          <div className="mb-8 bg-gradient-to-br from-emerald-100/60 to-teal-100/60 rounded-xl p-4 border-l-4 border-emerald-500 shadow-sm max-w-3xl mx-auto">
            <p className="text-emerald-900 text-[15px] leading-relaxed text-center">
              Surah An-Nahl consists of <span className="font-bold">128 verses</span>. Out of these, there are{" "}
              <span className="font-bold">6 verses</span> whose Abjad values are divisible by 16, demonstrating yet
              another layer of mathematical precision in the Qur'an.
            </p>
          </div>

          <div className="mb-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border border-emerald-200 shadow-sm">
              <h4 className="font-bold text-emerald-900 text-base sm:text-lg mb-6 text-center flex items-center justify-center gap-2">
                <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Six Verses with Abjad Values Divisible by 16
              </h4>

              {/* Verse Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {[
                  { verse: "2", words: "18", abjad: "3344", divided: "209" },
                  { verse: "17", words: "7", abjad: "3280", divided: "205" },
                  { verse: "19", words: "6", abjad: "1632", divided: "102" },
                  { verse: "22", words: "11", abjad: "3376", divided: "211" },
                  { verse: "61", words: "23", abjad: "7712", divided: "482" },
                  { verse: "116", words: "22", abjad: "9088", divided: "568" },
                ].map((row, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 border border-emerald-200 shadow-sm hover:shadow-lg hover:border-emerald-400 transition-all group"
                  >
                    {/* Verse Number Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <Badge className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-3 py-1 text-sm font-bold">
                        Verse {row.verse}
                      </Badge>
                      <div className="bg-emerald-100 rounded-full p-1.5">
                        <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Word Count */}
                    <div className="mb-3 bg-emerald-50 rounded-lg p-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-emerald-700 font-medium">Words:</span>
                        <span className="text-sm font-bold text-emerald-900">{row.words}</span>
                      </div>
                    </div>

                    {/* Abjad Value */}
                    <div className="mb-3 bg-teal-50 rounded-lg p-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-teal-700 font-medium">Abjad Value:</span>
                        <span className="text-sm font-bold text-teal-900">{row.abjad}</span>
                      </div>
                    </div>

                    {/* Division Result */}
                    <div className="bg-gradient-to-r from-emerald-100 to-teal-100 rounded-lg p-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-emerald-700 font-medium">÷ 16 =</span>
                        <span className="text-base font-bold text-emerald-900">{row.divided}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* </CHANGE> */}

          {/* Summary Card */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="bg-white/80 rounded-xl p-5 border border-emerald-200 shadow-md">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <svg className="w-6 h-6 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                  <h5 className="text-emerald-800 font-bold text-base sm:text-lg">Combined Totals</h5>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-emerald-50 backdrop-blur-sm rounded-lg p-3 text-center">
                    <div className="text-xs text-emerald-700 mb-1">Total Words</div>
                    <div className="text-xl font-bold text-emerald-700">87</div>
                  </div>
                  <div className="bg-emerald-50 backdrop-blur-sm rounded-lg p-3 text-center">
                    <div className="text-xs text-emerald-700 mb-1">Sum of Abjad</div>
                    <div className="text-xl font-bold text-emerald-700">28,432</div>
                  </div>
                  <div className="bg-emerald-50 backdrop-blur-sm rounded-lg p-3 text-center">
                    <div className="text-xs text-emerald-700 mb-1">÷ 16</div>
                    <div className="text-xl font-bold text-emerald-700">1,777</div>
                  </div>
                </div>
              </div>
          </div>

          {/* Summary Highlight */}
          <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 rounded-xl p-4 border-l-4 border-amber-500 shadow-sm max-w-3xl mx-auto">
            <p className="text-amber-900 text-xs sm:text-sm leading-relaxed text-center">
              <span className="font-bold text-amber-800">✨ Divine Mathematical Precision:</span> Out of 128 verses in
              Surah An-Nahl, exactly 6 verses have Abjad values divisible by 16. These verses contain a total of{" "}
              <span className="font-bold">87 words</span>, and their combined Abjad value of{" "}
              <span className="font-bold">28,432</span> divides perfectly by 16 to give{" "}
              <span className="font-bold">1,777</span>, showcasing the intricate numerical harmony woven throughout the
              surah.
            </p>
          </div>
        </section>

        {/* Verses in Perfect Balance */}
        <section className="bg-white/90 backdrop-blur-sm rounded-2xl border border-emerald-200 shadow-sm p-6 sm:p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-emerald-800 mb-2">Verses in Perfect Balance</h3>
            <p className="text-sm sm:text-base text-emerald-700">Seven Verses with 16 Words or Multiples of 16</p>
          </div>

          {/* Introduction */}
          <div className="mb-8 bg-gradient-to-br from-emerald-100/60 to-teal-100/60 rounded-xl p-4 border-l-4 border-emerald-500 shadow-sm max-w-3xl mx-auto">
            <p className="text-emerald-900 text-[15px] leading-relaxed text-center">
              There are <span className="font-bold">7 verses</span> in Surah An-Nahl that contain either{" "}
              <span className="font-bold">16 words</span> or a <span className="font-bold">multiple of 16 words</span>,
              revealing yet another layer of divine mathematical precision.
            </p>
          </div>

          {/* Seven Verses Display */}
          <div className="mb-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border border-emerald-200 shadow-sm">
              <h4 className="font-bold text-emerald-900 text-base sm:text-lg mb-6 text-center flex items-center justify-center gap-2">
                <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                The Seven Verses
              </h4>

              {/* Verse Badges */}
              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                {[11, 35, 45, 65, 90, 92, 103].map((verse, index) => (
                  <Badge
                    key={index}
                    className="bg-gradient-to-r from-white to-emerald-50 text-emerald-700 px-4 py-2 text-base sm:text-lg font-bold shadow-md hover:shadow-lg transition-all"
                  >
                    Verse {verse}
                  </Badge>
                ))}
              </div>

              {/* Sum Display */}
              <div className="bg-white/70 rounded-lg p-4 border border-emerald-200">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-2">
                  <span className="text-sm font-semibold text-emerald-700">Sum of verse numbers:</span>
                  <span className="text-sm text-emerald-700">11 + 35 + 45 + 65 + 90 + 92 + 103</span>
                </div>
                <div className="bg-gradient-to-r from-emerald-100 to-teal-100 rounded px-3 py-2 text-center">
                  <span className="text-2xl font-bold text-emerald-900">= 441</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mathematical Calculations */}
          <div className="max-w-4xl mx-auto mb-6 space-y-6">
            {/* Calculation 1: 441 + 7 = 448 */}
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-6 border border-emerald-200 shadow-sm">
              <h4 className="font-bold text-emerald-900 text-base sm:text-lg mb-4 text-center">
                First Calculation: Adding the Number of Verses
              </h4>

              <div className="space-y-4">
                {/* Step 1 */}
                <div className="bg-white/70 rounded-lg p-4 border border-emerald-200">
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-emerald-700">441 (sum of verses)</span>
                    <span className="text-emerald-600">+</span>
                    <span className="text-sm font-semibold text-emerald-700">7 (number of verses)</span>
                  </div>
                  <div className="bg-gradient-to-r from-emerald-100 to-teal-100 rounded px-3 py-2 text-center">
                    <span className="text-xl font-bold text-emerald-900">= 448</span>
                  </div>
                </div>

                {/* Arrow Down */}
                <div className="flex justify-center">
                  <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>

                {/* Step 2 */}
                <div className="bg-white/70 rounded-lg p-4 border border-teal-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-teal-700">448 ÷ 16 = </span>
                    <div className="inline-block bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl px-4 py-2 text-center shadow-md">
                      <span className="text-2xl sm:text-3xl font-bold">28</span>
                    </div>
                  </div>
                  <p className="text-xs text-teal-600 mt-2 text-center">Perfect divisibility by 16</p>
                </div>
              </div>
            </div>

            {/* Calculation 2: 441 + 87 = 528 */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200 shadow-sm">
              <h4 className="font-bold text-emerald-900 text-base sm:text-lg mb-4 text-center">
                Second Calculation: Adding the Abjad Word Count
              </h4>

              <div className="space-y-4">
                {/* Step 1 */}
                <div className="bg-white/70 rounded-lg p-4 border border-emerald-200">
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-emerald-700">441 (sum of verses)</span>
                    <span className="text-emerald-600">+</span>
                    <span className="text-sm font-semibold text-emerald-700">87 (Abjad word count)</span>
                  </div>
                  <div className="bg-gradient-to-r from-emerald-100 to-teal-100 rounded px-3 py-2 text-center">
                    <span className="text-xl font-bold text-emerald-900">= 528</span>
                  </div>
                  <p className="text-xs text-emerald-600 mt-2 text-center italic">
                    87 is the total words in the 6 verses whose Abjad values are divisible by 16
                  </p>
                </div>

                {/* Arrow Down */}
                <div className="flex justify-center">
                  <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>

                {/* Step 2 */}
                <div className="bg-white/70 rounded-lg p-4 border border-teal-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-teal-700">528 ÷ 16 = </span>
                    <div className="inline-block bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl px-4 py-2 text-center shadow-md">
                      <span className="text-2xl sm:text-3xl font-bold">33</span>
                    </div>
                  </div>
                  <p className="text-xs text-teal-600 mt-2 text-center">Perfect divisibility by 16</p>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Highlight */}
          <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 rounded-xl p-4 border-l-4 border-amber-500 shadow-sm max-w-3xl mx-auto">
            <p className="text-amber-900 text-xs sm:text-sm leading-relaxed text-center">
              <span className="font-bold text-amber-800">✨ Divine Mathematical Harmony:</span> Seven verses containing{" "}
              <span className="font-bold">16</span> or multiples of <span className="font-bold">16</span> words total{" "}
              <span className="font-bold">441</span>. Adding <span className="font-bold">7</span> (verses) gives{" "}
              <span className="font-bold">448 → 28×16</span>, and adding <span className="font-bold">87</span> (Abjad verse words)
              gives <span className="font-bold">528 → 33×16</span>, revealing an intricate numerical balance within Surah An-Nahl.
            </p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-emerald-900 text-white py-8 sm:py-12 mt-16 sm:mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-4 sm:mb-6">
            <h3 className="text-xl sm:text-2xl font-bold mb-2 text-white">Numerical Miracles of Quran</h3>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto rounded-full"></div>
          </div>
          <p className="text-gray-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed px-4">
            Exploring the mathematical miracles that demonstrate the divine preservation and miraculous nature of the
            Holy Quran
          </p>
        </div>
      </footer>
    </div>
  )
}
