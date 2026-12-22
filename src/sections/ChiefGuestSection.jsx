import React from "react";

export default function ChiefGuestSection() {
  return (
    <section
      id="chief-guest"
      className="relative w-full overflow-hidden border-b border-[#d4af37]/35 bg-[#faf6ee] px-4 py-16 font-['Poppins','Noto_Sans_Devanagari',sans-serif] sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Subtle Ambient Glows */}
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#d4af37]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#133a22]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <div className="mb-3 inline-block rounded-full border border-[#d4af37] bg-white px-4 py-1 text-xs font-semibold tracking-wide text-[#9e7112] shadow-sm sm:text-sm">
            सन्माननीय उपस्थिती
          </div>
          <h2 className="text-3xl font-extrabold text-[#133a22] sm:text-4xl">
            प्रमुख{" "}
            <span className="bg-gradient-to-r from-[#b88a1e] via-[#d4af37] to-[#9e7112] bg-clip-text text-transparent">
              पाहुणे
            </span>
          </h2>
        </div>

        {/* Premium No-Photo Editorial Card */}
        <div className="relative rounded-3xl border border-[#d4af37]/50 bg-white p-2 shadow-[0_20px_50px_rgba(19,58,34,0.08)] sm:p-3">
          {/* Inner Decorative Golden Border */}
          <div className="relative overflow-hidden rounded-2xl border border-[#d4af37]/35 bg-gradient-to-b from-[#fffdf9] via-white to-[#faf6ee]/70 px-6 py-10 text-center sm:px-12 sm:py-14">
            {/* Subtle Corner Accents */}
            <span className="absolute left-4 top-4 h-6 w-6 border-l-2 border-t-2 border-[#d4af37]/70" aria-hidden="true" />
            <span className="absolute right-4 top-4 h-6 w-6 border-r-2 border-t-2 border-[#d4af37]/70" aria-hidden="true" />
            <span className="absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-[#d4af37]/70" aria-hidden="true" />
            <span className="absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-[#d4af37]/70" aria-hidden="true" />

            {/* Top Emblem / Monogram Icon */}
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d4af37] bg-[#133a22] text-[#f4e2a1] shadow-[0_10px_24px_rgba(19,58,34,0.18)]">
              <svg
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2l2.6 5.27 5.82.85-4.21 4.1.99 5.79L12 15.27l-5.2 2.74.99-5.79-4.21-4.1 5.82-.85L12 2z" />
              </svg>
            </div>

            {/* Badge */}
            <span className="mb-3 inline-block rounded-full bg-[#133a22]/10 px-4 py-1 text-xs font-bold text-[#133a22] sm:text-sm">
              प्रमुख पाहुणे
            </span>

            {/* Guest Name */}
            <h3 className="mb-1.5 text-3xl font-extrabold tracking-tight text-[#133a22] sm:text-4xl lg:text-[42px]">
              डॉ. बुधाजीराव मुळीक
            </h3>

            {/* Designation */}
            <p className="mb-6 text-base font-bold text-[#9e7112] sm:text-lg">
              प्रख्यात कृषी तज्ज्ञ
            </p>

            {/* Centered Golden Divider */}
            <div className="mx-auto mb-7 flex max-w-[200px] items-center justify-center gap-3">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d4af37]" />
              <span className="h-2 w-2 rotate-45 bg-[#d4af37]" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d4af37]" />
            </div>

            {/* Description */}
            <div className="mx-auto max-w-2xl space-y-4 text-sm leading-7 text-[#4a554e] sm:text-[16px]">
              <p>
                कृषी क्षेत्रातील प्रख्यात तज्ज्ञ{" "}
                <strong className="font-semibold text-[#133a22]">
                  डॉ. बुधाजीराव मुळीक
                </strong>{" "}
                यांच्या प्रमुख उपस्थितीत{" "}
                <span className="font-semibold text-[#9e7112]">
                  अ‍ॅग्रिकोस डे, कृतज्ञता सोहळा आणि अ‍ॅग्रो आयडॉल पुरस्कार २०२६
                </span>{" "}
                संपन्न होणार आहे.
              </p>

              <p>
                कृषी क्षेत्रातील कर्तृत्ववान व्यक्ती आणि संस्थांच्या सन्मानाच्या या
                विशेष सोहळ्याचे आपणही साक्षीदार व्हा.
              </p>
            </div>

            {/* Bottom Highlight Quote Pill */}
            <div className="mx-auto mt-9 max-w-xl rounded-xl border border-[#d4af37]/50 bg-[#133a22] px-6 py-4 shadow-[0_12px_28px_rgba(19,58,34,0.16)]">
              <p className="text-sm font-bold text-[#f4e2a1] sm:text-[16px]">
                कृषी क्षेत्रातील मान्यवरांच्या उपस्थितीत कर्तृत्वाचा गौरव!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}