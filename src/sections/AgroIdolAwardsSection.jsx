import React from "react";

const categories = [
  {
    title: "प्रगतिशील शेतकरी",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8m0 0c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6zm0 0c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6z" />
      </svg>
    ),
  },
  {
    title: "कृषी उद्योजक",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "शेतकरी उत्पादक कंपन्या (FPO)",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "कृषी संशोधक व शास्त्रज्ञ",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "कृषी तंत्रज्ञान व स्टार्टअप्स",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "कृषी प्रक्रिया उद्योग",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "कृषी सल्लागार व तज्ज्ञ",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "कृषी क्षेत्रात कार्यरत संस्था",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11m16-11v11M8 14v3m4-3v3m4-3v3" />
      </svg>
    ),
  },
];

export default function AgroIdolAwardsSection() {
  return (
    <section
      id="nomination"
      className="relative w-full overflow-hidden border-y-[3px] border-[#d4af37] bg-[#133a22] px-4 py-16 font-['Poppins','Noto_Sans_Devanagari',sans-serif] text-[#faf6ee] sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Subtle Golden Ambient Glows */}
      <div
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#d4af37]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Top Row: Trophy + Intro Content */}
        <div className="mb-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Golden Trophy Visual */}
          <div className="flex justify-center lg:col-span-4">
            <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-[#d4af37]/50 bg-gradient-to-br from-[#d4af37]/20 via-[#1d5232]/60 to-[#0d2817] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:h-64 sm:w-64">
              {/* Outer Decorative Ring */}
              <div className="absolute inset-3 rounded-full border border-dashed border-[#f4e2a1]/40" />

              {/* Replace this SVG with <img src="/images/agro-idol-trophy.png" alt="अ‍ॅग्रो आयडॉल पुरस्कार ट्रॉफी" className="h-full w-full object-contain drop-shadow-2xl" /> if you have a real trophy photo */}
              <svg
                className="relative z-10 h-32 w-32 text-[#f4e2a1] drop-shadow-[0_10px_20px_rgba(212,175,55,0.45)] sm:h-36 sm:w-36"
                viewBox="0 0 64 64"
                fill="none"
              >
                <defs>
                  <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fff2b2" />
                    <stop offset="50%" stopColor="#d4af37" />
                    <stop offset="100%" stopColor="#9e7112" />
                  </linearGradient>
                </defs>
                {/* Trophy Cup */}
                <path
                  d="M18 10h28v12c0 8.5-6.2 15.5-14 16.8V47h8v5H24v-5h8v-8.2C24.2 37.5 18 30.5 18 22V10z"
                  fill="url(#goldGrad)"
                />
                {/* Left Handle */}
                <path
                  d="M18 14h-5c-2.2 0-4 1.8-4 4v2c0 5.5 3.6 9.8 8.8 10.6"
                  stroke="url(#goldGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Right Handle */}
                <path
                  d="M46 14h5c2.2 0 4 1.8 4 4v2c0 5.5-3.6 9.8-8.8 10.6"
                  stroke="url(#goldGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Base */}
                <rect x="20" y="52" width="24" height="6" rx="2" fill="url(#goldGrad)" />
                {/* Star */}
                <path
                  d="M32 16l2 4.1 4.5.6-3.2 3.2.7 4.5-4-2.1-4 2.1.7-4.5-3.2-3.2 4.5-.6L32 16z"
                  fill="#133a22"
                />
              </svg>
            </div>
          </div>

          {/* Right: Heading & Description */}
          <div className="text-left lg:col-span-8">
            <div className="mb-3 inline-block rounded-full border border-[#d4af37]/70 bg-[#d4af37]/15 px-4 py-1 text-xs font-semibold tracking-wide text-[#f4e2a1] sm:text-sm">
              पुरस्कार सोहळा २०२६
            </div>

            <h2 className="mb-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              <span className="bg-gradient-to-r from-[#f4e2a1] via-[#d4af37] to-[#e6c65c] bg-clip-text text-transparent">
                अ‍ॅग्रो आयडॉल पुरस्कार २०२६
              </span>
            </h2>

            <p className="mb-4 text-lg font-semibold leading-snug text-[#f4e2a1] sm:text-xl">
              तुमचे कार्य कृषी क्षेत्रासाठी प्रेरणादायी आहे? मग ही संधी तुमच्यासाठी!
            </p>

            <p className="max-w-2xl text-sm leading-7 text-[#e4ede6] sm:text-[15.5px]">
              कृषी आणि कृषीपूरक क्षेत्रात आपल्या ज्ञानातून, अनुभवातून, संशोधनातून आणि
              उद्योजकतेतून सकारात्मक बदल घडवणाऱ्या कर्तृत्ववान व्यक्ती व संस्थांचा गौरव
              करण्यासाठी अ‍ॅग्रो आयडॉल पुरस्कार २०२६.
            </p>
          </div>
        </div>

        {/* Category Cards Section */}
        <div className="mb-12">
          <h3 className="mb-7 text-center text-xl font-bold text-[#f4e2a1] sm:text-2xl">
            कोण नामांकन करू शकतात?
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((item, index) => (
              <div
                key={index}
                className="group flex items-center gap-3.5 rounded-xl border border-[#d4af37]/35 bg-[#0f2e1b]/80 p-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#d4af37] hover:bg-[#1a4d2e]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#d4af37]/40 bg-[#d4af37]/15 text-[#f4e2a1] transition-colors duration-200 group-hover:bg-[#d4af37] group-hover:text-[#133a22]">
                  {item.icon}
                </div>
                <span className="text-left text-sm font-semibold leading-snug text-[#faf6ee] sm:text-[15px]">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Box */}
        <div className="rounded-2xl border border-[#d4af37]/50 bg-[#0d2817]/90 px-6 py-8 text-center shadow-[0_18px_40px_rgba(0,0,0,0.28)] sm:px-10">
          <p className="mb-2 text-base font-semibold text-[#faf6ee] sm:text-xl">
            तुमच्या कृषी क्षेत्रातील योगदानाला मिळू द्या सन्मानाची नवी ओळख!
          </p>

          <p className="mb-6 inline-block rounded-full border border-[#d4af37]/40 bg-[#8b2e16]/85 px-4 py-1 text-xs font-semibold text-[#ffe8d6] sm:text-sm">
            नामांकनाची अंतिम तारीख : २३ डिसेंबर २०२६
          </p>

          <div>
            <a
              href="https://forms.gle/fBtwzzW89sxVbXJe6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-[#c79a26] via-[#f4e2a1] to-[#b08318] px-9 py-3.5 text-sm font-bold text-[#133a22] shadow-[0_12px_28px_rgba(212,175,55,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(212,175,55,0.45)] sm:text-base"
            >
              आजच नामांकन करा
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}