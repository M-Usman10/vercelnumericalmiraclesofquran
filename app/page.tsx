import { Navigation } from "@/components/navigation"
import { ArticlesSection } from "@/components/articles-section"
import { BookOpen, Star, Sparkles } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-12 sm:py-16 lg:py-24 text-center overflow-hidden">
          <div className="absolute inset-0 mathematical-grid opacity-20"></div>
          <div className="absolute inset-0 geometric-pattern opacity-30"></div>

          <div className="hidden sm:block absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 divine-light"></div>

          <div className="hidden md:block absolute top-20 left-10 w-16 h-16 floating-orb"></div>
          <div className="hidden md:block absolute top-32 right-16 w-20 h-20 floating-orb-2"></div>
          <div className="hidden lg:block absolute bottom-20 left-20 w-24 h-24 sacred-geometry"></div>
          <div className="hidden lg:block absolute bottom-32 right-12 w-32 h-32 sacred-geometry opacity-50"></div>

          <div className="hidden sm:block absolute top-40 left-1/4 w-12 h-12 border-2 border-yellow-400/40 rounded-full animate-pulse"></div>
          <div className="hidden sm:block absolute bottom-40 right-1/4 w-8 h-8 bg-emerald-400/30 rotate-45 animate-bounce"></div>

          {/* Islamic geometric pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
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

          <div className="relative z-10 space-y-6 sm:space-y-8">
            {/* Decorative top border */}
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent rounded-full"></div>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium shadow-lg">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="whitespace-nowrap">Signs Beyond Human Design</span>
              </div>

              {/* Enhanced title with decorative elements */}
              <div className="relative px-2">
                <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 bg-clip-text text-transparent leading-tight">
                  <span className="block">Numerical Miracles</span>
                  <span className="block text-emerald-800">of Quran</span>
                </h1>
              </div>

              <p className="text-lg sm:text-xl lg:text-2xl text-emerald-700 max-w-4xl mx-auto leading-relaxed px-4">
                Revealing the extraordinary mathematical patterns and divine harmonies within the Holy Quran, proving it
                is the Word of Allah and not of human origin.
              </p>
            </div>

            {/* Decorative bottom border */}
            <div className="flex justify-center mt-6 sm:mt-8">
              <div className="flex items-center gap-2">
                <div className="w-6 sm:w-8 h-1 bg-emerald-400 rounded-full"></div>
                <div className="w-3 sm:w-4 h-3 sm:h-4 bg-emerald-500 rounded-full"></div>
                <div className="w-6 sm:w-8 h-1 bg-emerald-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <section className="py-8 sm:py-12">
          <div className="max-w-4xl mx-auto">
            <div className="bg-emerald-800 rounded-2xl p-6 sm:p-8 md:p-12 text-white text-center shadow-xl relative overflow-hidden">
              {/* Decorative Islamic pattern overlay */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 200" fill="none">
                  <defs>
                    <pattern id="verse-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                      <circle
                        cx="30"
                        cy="30"
                        r="20"
                        stroke="currentColor"
                        strokeWidth="0.5"
                        fill="none"
                        className="text-white"
                      />
                      <circle
                        cx="30"
                        cy="30"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="0.5"
                        fill="none"
                        className="text-white"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#verse-pattern)" />
                </svg>
              </div>

              <div className="relative z-10 space-y-6 sm:space-y-8">
                <div className="text-center space-y-4 sm:space-y-6">
                  <p
                    className="font-uthmanic text-xl sm:text-2xl md:text-3xl leading-loose text-white break-words"
                    dir="rtl"
                  >
                    سَنُرِيهِمۡ ءَايَـٰتِنَا فِى ٱلۡـَٔافَاقِ وَفِىٓ أَنفُسِهِمۡ حَتَّىٰ يَتَبَيَّنَ لَهُمۡ أَنَّهُ ٱلْحَقُّ
                  </p>

                  <p className="text-base sm:text-lg md:text-xl leading-relaxed text-white italic px-2">
                    "We will show them Our signs in the universe and within themselves until it becomes clear to them
                    that this ˹Quran˺ is the truth."
                  </p>

                  <div className="text-center">
                    <span className="inline-block bg-emerald-700 text-white px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium">
                      Quran 41:53
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ArticlesSection />

        <section className="py-12 sm:py-16 relative">
          <div className="absolute inset-0 geometric-pattern opacity-20"></div>
          <div className="relative z-10">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-800 mb-4">About This Research</h2>
              <p className="text-base sm:text-lg text-emerald-600 max-w-4xl mx-auto leading-relaxed px-4">
                This website presents scholarly research into the mathematical patterns found within the Holy Quran.
                Each discovery is backed by rigorous analysis and presents questions that invite contemplation about the
                divine nature of this sacred text.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  icon: <BookOpen className="h-8 w-8 sm:h-10 sm:w-10" />,
                  title: "Preservation",
                  description:
                    "Unchanged for over 14 centuries, the Qur'an remains perfectly preserved, its numerical design validating its divine authenticity.",
                },
                {
                  icon: <Star className="h-8 w-8 sm:h-10 sm:w-10" />,
                  title: "Harmony",
                  description:
                    "The Qur'an is Al-Hakeem, every word and verse intricately woven together, forming a flawless structure of perfect balance and wisdom.",
                },
                {
                  icon: <Sparkles className="h-8 w-8 sm:h-10 sm:w-10" />,
                  title: "Signs",
                  description:
                    "Every number, pattern, and proportion points beyond itself, to the One who revealed the Qur'an.",
                },
              ].map((item, index) => (
                <div key={index} className="text-center group px-4">
                  <div className="bg-gradient-to-br from-emerald-100 to-teal-100 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 text-emerald-600 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    {item.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-emerald-800 mb-2 sm:mb-3">{item.title}</h3>
                  <p className="text-emerald-600 leading-relaxed text-sm sm:text-base">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 sm:mt-12 max-w-4xl mx-auto">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 sm:p-6 text-center">
                <p className="text-sm sm:text-base text-emerald-700 leading-relaxed italic">
                  The mathematical dimension is only one of the countless dimensions of the Qur'an. Its miracles extend
                  across science, history, language, prophecy, and guidance, all testifying to its divine origin.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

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
