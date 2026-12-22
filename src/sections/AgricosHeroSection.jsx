import React from "react";

export default function AgricosHeroSection() {
  return (
    <section className="relative flex min-h-[75vh] w-full items-center justify-center overflow-hidden border-b-[3px] border-[#d4af37] bg-[#faf6ee] px-4 py-16 font-['Poppins','Noto_Sans_Devanagari',sans-serif] sm:px-6 lg:min-h-[82vh] lg:px-8 lg:py-24">
      {/* Background Image Restored (Light Cream Overlay, No dark section) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(250, 246, 238, 0.92) 0%, rgba(250, 246, 238, 0.86) 50%, rgba(250, 246, 238, 0.94) 100%), url('/bg.avif')`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <div className="mb-5 inline-block rounded-full border border-[#d4af37] bg-[#d4af37]/15 px-5 py-2 text-xs font-semibold leading-snug text-[#133a22] sm:text-sm">
          भारताचे पहिले कृषिमंत्री डॉ. पंजाबराव देशमुख यांच्या जयंतीनिमित्त
        </div>

        <h1 className="mb-3 text-4xl font-extrabold leading-tight tracking-tight text-[#133a22] sm:text-5xl lg:text-6xl">
          अ‍ॅग्रिकोस डे{" "}
          <span className="bg-gradient-to-br from-[#b88a1e] via-[#e6c65c] to-[#9e7112] bg-clip-text text-transparent">
            २०२६
          </span>
        </h1>

        <h2 className="mb-5 text-xl font-bold leading-snug text-[#9e7112] sm:text-2xl lg:text-[28px]">
          कृतज्ञता सोहळा आणि अ‍ॅग्रो आयडॉल पुरस्कार २०२६
        </h2>

        {/* Decorative Golden Divider */}
        <div className="mx-auto mb-5 flex w-48 items-center justify-center gap-3">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d4af37]" />
          <span className="h-2 w-2 rotate-45 bg-[#d4af37]" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d4af37]" />
        </div>

        <p className="mb-3 max-w-2xl text-base font-semibold leading-relaxed text-[#1f4f32] sm:text-lg">
          कृषी क्षेत्रातील कर्तृत्वाचा सन्मान... कृषी विकासाच्या नव्या वाटचालीचा संकल्प!
        </p>

        <p className="mb-9 max-w-2xl text-sm leading-7 text-[#4a554e] sm:text-[15.5px]">
          कृषी, कृषी व्यवसाय, संशोधन आणि कृषी विकासासाठी उल्लेखनीय योगदान देणाऱ्या व्यक्ती व संस्थांच्या कार्याचा गौरव करणारा विशेष सोहळा.
        </p>

        {/* Action Buttons */}
        <div className="flex w-full flex-col justify-center gap-3.5 sm:w-auto sm:flex-row">
          <a
            href="#nomination"
            className="inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-[#c79a26] via-[#e0bf55] to-[#b08318] px-8 py-3.5 text-sm font-semibold text-[#1b281e] shadow-[0_10px_22px_rgba(184,138,30,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_rgba(184,138,30,0.36)] sm:text-[15px]"
          >
            पुरस्कारासाठी नामांकन करा
          </a>

          <a
            href="https://forms.gle/fBtwzzW89sxVbXJe6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border border-[#133a22] bg-[#133a22] px-8 py-3.5 text-sm font-semibold text-[#faf6ee] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d5232] sm:text-[15px]"
          >
            कार्यक्रमासाठी नोंदणी करा
          </a>
        </div>
      </div>
    </section>
  );
}