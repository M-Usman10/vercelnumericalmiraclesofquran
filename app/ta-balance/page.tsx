import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function TaBalancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <Navigation />

      <div className="max-w-4xl mx-auto py-4 sm:py-8 px-2 sm:px-4 space-y-4 sm:space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 sm:space-y-4">
          <h1 className="text-2xl sm:text-4xl font-bold text-emerald-800 mb-2 px-2">The Mathematical Miracle of ط</h1>
          <p className="text-sm sm:text-lg text-emerald-700 max-w-2xl mx-auto px-2">
            A perfect balance in the Holy Quran that spans 23 years of revelation
          </p>
        </div>

        {/* All the existing Ta Balance content remains the same */}

        {/* Main Balance Illustration */}
        <Card className="bg-white/80 backdrop-blur-sm border-emerald-200">
          <CardHeader className="text-center">
            <CardTitle className="text-lg sm:text-2xl text-emerald-800">The Perfect Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center py-4 sm:py-8">
              <div className="text-center flex-shrink-0">
                <div className="text-2xl sm:text-6xl font-bold text-emerald-600 mb-1 sm:mb-2">636</div>
                <div className="text-xs sm:text-sm text-emerald-700">
                  Letters ط<br className="sm:hidden" /> on the LEFT
                </div>
              </div>

              <div className="text-center mx-4 sm:mx-8">
                <div className="bg-emerald-600 text-white rounded-full w-16 h-16 sm:w-24 sm:h-24 flex items-center justify-center text-2xl sm:text-4xl font-bold shadow-lg">
                  طه
                </div>
                <div className="text-xs sm:text-sm text-emerald-700 mt-2">Center Letter</div>
                <div className="text-xs text-emerald-600">637th ط in Quran</div>
              </div>

              <div className="text-center flex-shrink-0">
                <div className="text-2xl sm:text-6xl font-bold text-emerald-600 mb-1 sm:mb-2">636</div>
                <div className="text-xs sm:text-sm text-emerald-700">
                  Letters ط<br className="sm:hidden" /> on the RIGHT
                </div>
              </div>
            </div>

            <div className="text-center mt-4 sm:mt-6 p-3 sm:p-4 bg-emerald-50 rounded-lg">
              <p className="text-sm sm:text-base text-emerald-800 font-semibold">
                The center ط is found in the first verse of Surah Ta-Ha: <span className="text-xl sm:text-2xl">طه</span>
              </p>
              <p className="text-xs sm:text-sm text-emerald-700 mt-2">
                This verse contains only two letters (ط and ه) known as <strong>Huroof-e-Muqatta'at</strong>{" "}
                (disconnected letters)
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6">
              <div className="p-3 bg-emerald-50 rounded-lg text-center">
                <div className="text-xl sm:text-2xl font-bold text-emerald-600 mb-1">636</div>
                <div className="text-xs sm:text-sm text-emerald-700">Letters before center</div>
              </div>

              <div className="p-3 bg-teal-50 rounded-lg text-center">
                <div className="text-xl sm:text-2xl font-bold text-teal-600 mb-1">637th</div>
                <div className="text-xs sm:text-sm text-teal-700">Center ط position</div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-lg text-center">
                <div className="text-xl sm:text-2xl font-bold text-emerald-600 mb-1">636</div>
                <div className="text-xs sm:text-sm text-emerald-700">Letters after center</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Visual Evidence of Perfect Balance */}
        <Card className="bg-white/80 backdrop-blur-sm border-emerald-200">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl text-emerald-800 text-center">
              Visual Evidence of Perfect Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-3 sm:space-y-4">
              <p className="text-sm sm:text-base text-emerald-700 font-medium px-2">
                The cumulative plot of ط (taw) shows a smooth, balanced rise across the Quran, with the center ط
                perfectly aligned at Surah Ṭā Hā (20:1).
              </p>

              <div className="bg-emerald-50 p-2 sm:p-4 rounded-lg">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/output-2EDaCbPj33o98tIv2dQYBKEGfjIdbH.png"
                  alt="Cumulative Count of Letter ط (Taw) Across Quranic Verses showing perfect balance with center at Surah Ta-Ha"
                  className="w-full max-w-4xl mx-auto rounded-lg shadow-md"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Two Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Group 1: Surahs starting with ط */}
          <Card className="bg-white/80 backdrop-blur-sm border-emerald-200">
            <CardHeader>
              <CardTitle className="text-base sm:text-xl text-emerald-800 flex items-center gap-2">
                <span className="bg-emerald-500 text-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-bold">
                  4
                </span>
                <span className="text-sm sm:text-base">Surahs starts with the letter ط</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-between p-2 sm:p-3 bg-emerald-50 rounded-lg">
                <span className="font-semibold text-xs sm:text-sm">Surah Ṭā Hā (20)</span>
                <Badge variant="secondary" className="text-xs">
                  طه
                </Badge>
              </div>
              <div className="flex items-center justify-between p-2 sm:p-3 bg-emerald-50 rounded-lg">
                <span className="font-semibold text-xs sm:text-sm">Surah Ash-Shuʿarāʾ (26)</span>
                <Badge variant="secondary" className="text-xs">
                  طسم
                </Badge>
              </div>
              <div className="flex items-center justify-between p-2 sm:p-3 bg-emerald-50 rounded-lg">
                <span className="font-semibold text-xs sm:text-sm">Surah An-Naml (27)</span>
                <Badge variant="secondary" className="text-xs">
                  طس
                </Badge>
              </div>
              <div className="flex items-center justify-between p-2 sm:p-3 bg-emerald-50 rounded-lg">
                <span className="font-semibold text-xs sm:text-sm">Surah Al-Qaṣaṣ (28)</span>
                <Badge variant="secondary" className="text-xs">
                  طسم
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Group 2: Surahs with names starting with ط */}
          <Card className="bg-white/80 backdrop-blur-sm border-emerald-200">
            <CardHeader>
              <CardTitle className="text-base sm:text-xl text-emerald-800 flex items-center gap-2">
                <span className="bg-emerald-500 text-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-bold">
                  7
                </span>
                <span className="text-sm sm:text-base">Surahs with the letter ط in their names</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                "طه (Ta-Ha)",
                "فاطر (Fatir)",
                "الطور (At-Tur)",
                "الطلاق (At-Talaq)",
                "الانفطار (Al-Infitar)",
                "المطففين (Al-Mutaffifin)",
                "الطارق (At-Tariq)",
              ].map((surah, index) => (
                <div key={index} className="p-2 bg-emerald-50 rounded text-center font-semibold text-xs sm:text-sm">
                  {surah}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Mathematical Connection */}
        <Card className="bg-emerald-50 border-emerald-200">
          <CardContent className="text-center py-4 sm:py-8">
            <h3 className="text-lg sm:text-2xl font-bold mb-3 sm:mb-4 text-emerald-800">The Mathematical Connection</h3>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-sm sm:text-lg">
              <span className="bg-emerald-700 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-base">
                7 surahs
              </span>
              <span className="text-lg sm:text-2xl text-emerald-700">×</span>
              <span className="bg-emerald-700 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-base">
                4 surahs
              </span>
              <span className="text-lg sm:text-2xl text-emerald-700">=</span>
              <span className="bg-emerald-700 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg font-bold text-xs sm:text-base">
                28
              </span>
            </div>
            <div className="mt-2 sm:mt-3 text-xs sm:text-sm text-emerald-600 italic px-2">
              <span className="font-medium">7</span> surahs with ط in their names ×{" "}
              <span className="font-medium">4</span> surahs starting with ط
            </div>
            <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-white/60 rounded-lg border border-emerald-300 mx-2">
              <p className="text-emerald-800 font-semibold text-xs sm:text-sm">
                ✨ Remarkably, <span className="text-emerald-900 font-bold">Surah Ta-Ha</span> is the first surah in
                both groups!
              </p>
            </div>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-emerald-800 px-2">
              There are exactly <strong className="text-emerald-900">28 letters ط</strong> in Surah Ta-Ha!
            </p>
          </CardContent>
        </Card>

        {/* Mathematical Connection */}
        <Card className="bg-emerald-50 border-emerald-200">
          <CardContent className="text-center py-4 sm:py-6">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-sm sm:text-lg mb-2">
              <span className="bg-emerald-700 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-lg text-xs sm:text-base">
                4
              </span>
              <span className="text-base sm:text-xl text-emerald-700">×</span>
              <span className="bg-emerald-700 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-lg text-xs sm:text-base">
                4
              </span>
              <span className="text-base sm:text-xl text-emerald-700">=</span>
              <span className="bg-emerald-700 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-lg font-bold text-xs sm:text-base">
                16
              </span>
            </div>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-emerald-800 px-2">
              ط is the <strong className="text-emerald-900">16th letter</strong> in the common Hijazi alphabetic order!
            </p>
          </CardContent>
        </Card>

        {/* Maximum Occurrence of Letter ط (Taw) */}
        <Card className="bg-white/80 backdrop-blur-sm border-emerald-200">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl text-emerald-800 text-center">
              Maximum Occurrence of Letter ط (Taw)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-3 sm:space-y-4">
              <div className="p-3 sm:p-4 bg-emerald-50 rounded-lg">
                <p className="text-sm sm:text-base text-emerald-800 font-semibold mb-2">
                  Appears <span className="text-xl sm:text-2xl font-bold text-emerald-600">4 times</span> at max in a
                  single verse
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <div className="p-3 bg-teal-50 rounded-lg">
                  <h4 className="font-semibold text-teal-800 mb-2 text-sm sm:text-base">References:</h4>
                  <div className="space-y-1 text-teal-700 text-xs sm:text-sm">
                    <div>Surah 5:5</div>
                    <div>Surah 5:6</div>
                    <div>Surah 24:21</div>
                    <div>Surah 24:26</div>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 rounded-lg">
                  <h4 className="font-semibold text-emerald-800 mb-2 text-sm sm:text-base">Total Verses:</h4>
                  <p className="text-emerald-700 text-xs sm:text-sm">
                    Exactly <span className="font-bold text-emerald-600">4 verses</span> in the Quran contain ط exactly
                    4 times
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Questions to Ponder */}
        <Card className="bg-white/80 backdrop-blur-sm border-emerald-200">
          <CardHeader>
            <CardTitle className="text-lg sm:text-2xl text-emerald-800 text-center">Questions to Ponder</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 sm:space-y-4">
            <div className="space-y-3 sm:space-y-4 text-emerald-700">
              <div className="p-3 sm:p-4 bg-emerald-50 rounded-lg">
                <p className="font-semibold text-emerald-800 mb-2 text-xs sm:text-sm">
                  ⏰ How could such a profound symmetry be created over 23 years of revelation?
                </p>
              </div>

              <div className="p-3 sm:p-4 bg-emerald-50 rounded-lg">
                <p className="font-semibold text-teal-800 mb-2 text-xs sm:text-sm">
                  📝 The addition of just one word with the letter ط (ṭāʼ) would have disrupted this pattern. And the
                  last revelation was days (or according to one opinion few months) before the death of Prophet ﷺ.
                </p>
              </div>

              <div className="p-3 sm:p-4 bg-emerald-50 rounded-lg">
                <p className="font-semibold text-emerald-800 mb-2 text-xs sm:text-sm">
                  🔮 How did Prophet Muhammad (peace be upon him) know that his life was nearing its end, allowing him
                  to complete and balance this remarkable structure?
                </p>
              </div>

              <div className="p-3 sm:p-4 bg-emerald-50 rounded-lg">
                <p className="font-semibold text-emerald-800 mb-2 text-xs sm:text-sm">
                  ⏳ Given that the Quran was inscribed on stones, parchments, and bones across different locations and
                  scribes, how could Prophet Muhammad ﷺ have maintained such precise count of this letter?
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className="bg-emerald-900 text-white py-8 sm:py-12 mt-16 sm:mt-20">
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
