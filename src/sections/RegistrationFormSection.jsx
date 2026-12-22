import React from "react";

const GOOGLE_FORM_URL = "https://forms.gle/fBtwzzW89sxVbXJe6";

export default function RegistrationFormSection() {
  return (
    <section
      id="registration-form"
      className="relative w-full overflow-hidden border-b-[3px] border-[#d4af37] bg-[#faf6ee] px-4 py-16 font-['Poppins','Noto_Sans_Devanagari',sans-serif] sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Subtle Background Glows */}
      <div
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#d4af37]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#133a22]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Side: CTA Content */}
        <div className="text-left lg:col-span-6">
          <div className="mb-4 inline-block rounded-full border border-[#d4af37] bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-[#9e7112] shadow-sm sm:text-sm">
            Registration &amp; Nomination
          </div>

          <h2 className="mb-4 text-3xl font-extrabold leading-tight text-[#133a22] sm:text-4xl lg:text-[42px]">
            आजच आपली नोंदणी{" "}
            <span className="bg-gradient-to-r from-[#b88a1e] via-[#d4af37] to-[#9e7112] bg-clip-text text-transparent">
              निश्चित करा!
            </span>
          </h2>

          <p className="mb-7 text-sm leading-7 text-[#4a554e] sm:text-[15.5px]">
            कृषी क्षेत्रातील कर्तृत्वाचा सन्मान करणाऱ्या या विशेष सोहळ्यात सहभागी
            होण्यासाठी किंवा अ‍ॅग्रो आयडॉल पुरस्कारासाठी नामांकन करण्यासाठी खालील
            लिंकवरून आपली नोंदणी पूर्ण करा.
          </p>

          {/* Deadline Highlight Card */}
          <div className="mb-7 rounded-2xl border border-[#8b2e16]/30 border-l-4 border-l-[#8b2e16] bg-[#fff9f2] p-4 shadow-sm">
            <span className="block text-xs font-medium text-[#8b2e16]/80">
              महत्त्वाची सूचना
            </span>
            <strong className="mt-0.5 block text-base font-bold text-[#8b2e16] sm:text-lg">
              नामांकनाची अंतिम तारीख : २३ डिसेंबर २०२६
            </strong>
          </div>

          {/* Quick Trust Points */}
          <div className="space-y-3 text-sm text-[#1f4f32]">
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#133a22] text-xs font-bold text-[#f4e2a1]">
                ✓
              </span>
              <span>त्वरित व सोपी ऑनलाइन नोंदणी प्रक्रिया</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#133a22] text-xs font-bold text-[#f4e2a1]">
                ✓
              </span>
              <span>पुरस्कार नामांकन व कार्यक्रम सहभागासाठी एकच लिंक</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#133a22] text-xs font-bold text-[#f4e2a1]">
                ✓
              </span>
              <span>शनिवार, २६ डिसेंबर २०२६ | पाषाण रोड, पुणे</span>
            </div>
          </div>
        </div>

        {/* Right Side: Single Direct Google Form Button Card */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#d4af37]/50 bg-white p-8 text-center shadow-[0_20px_50px_rgba(19,58,34,0.09)] sm:p-12">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d4af37] bg-[#133a22] text-[#f4e2a1] shadow-md">
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>

            <h3 className="mb-2 text-2xl font-extrabold text-[#133a22]">
              ऑनलाइन नोंदणी व नामांकन
            </h3>
            <p className="mb-8 text-sm leading-relaxed text-[#5c6860] sm:text-[15px]">
              पुरस्कार नामांकन आणि कार्यक्रम सहभागासाठी खालील बटनावर क्लिक करून अधिकृत Google Form भरा.
            </p>

            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#c79a26] via-[#e0bf55] to-[#b08318] px-6 py-4 text-sm font-bold text-[#133a22] shadow-[0_12px_26px_rgba(184,138,30,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_rgba(184,138,30,0.38)] sm:text-base"
            >
              <span>नोंदणी / नामांकन फॉर्म भरा</span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <p className="mt-5 text-xs text-[#7c877f]">
              लिंक नवीन टॅबमध्ये (Google Form) उघडेल.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}