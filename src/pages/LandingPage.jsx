import { useNavigate } from "react-router-dom";

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 font-sans">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h1 className="text-xl font-semibold text-slate-900">NoteLock</h1>
            </div>
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-all duration-200 active:scale-[0.98]"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-10 md:py-16 lg:py-20">
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-14 md:mb-16">
          {/* Responsive Text: text-2xl on mobile, text-6xl on desktop */}
          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-3 sm:mb-4 md:mb-6 leading-tight px-2">
            Your thoughts, <br />
            <span className="text-slate-600">safe and secure</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-600 mb-6 sm:mb-8 leading-relaxed px-4 sm:px-6">
            A private, encrypted space for your ideas, notes, and memories.
            Simple, fast, and always there when you need it.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.98]"
          >
            Start Writing for Free
          </button>
        </div>

        {/* Features Grid */}
        {/* Responsive Grid: grid-cols-1 on mobile, grid-cols-3 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mt-8 sm:mt-12 md:mt-16 lg:mt-20">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-6 md:p-7 lg:p-8 transition-all duration-300 hover:shadow-lg hover:border-slate-300">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">
              Secure & Private
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Your notes are encrypted and protected. Only you have access to
              your private vault.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-6 md:p-7 lg:p-8 transition-all duration-300 hover:shadow-lg hover:border-slate-300">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">
              Lightning Fast
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Write, edit, and organize your thoughts instantly. No lag, no
              delays.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 sm:p-6 md:p-7 lg:p-8 transition-all duration-300 hover:shadow-lg hover:border-slate-300">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">
              Simple Design
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Clean, distraction-free interface. Focus on what matters - your
              ideas.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        {/* Responsive Padding: p-5 on mobile, p-12 on desktop */}
        <div className="mt-4 sm:mt-14 md:mt-20 lg:mt-24 bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-7 md:p-10 lg:p-12 text-center">
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 mb-2 sm:mb-3 md:mb-4">
            Ready to secure your thoughts?
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-5 sm:mb-6 md:mb-8">
            Join thousands who trust NoteLock with their ideas
          </p>
          <button
            onClick={() => navigate("/login")}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.98]"
          >
            Create Your Vault
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-10 sm:mt-14 md:mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-8">
          <div className="text-center text-sm text-slate-500">
            © 2026 NoteLock. Your notes, your privacy.
          </div>
        </div>
      </footer>
    </div>
  );
}
