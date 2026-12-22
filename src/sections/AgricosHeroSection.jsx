import React from "react";

export default function AgricosHeroSection() {
  return (
    <section className="relative flex min-h-[85vh] w-full items-center overflow-hidden border-b-[3px] border-[#d4af37] bg-[#faf6ee] px-4 py-16 font-['Poppins','Noto_Sans_Devanagari',sans-serif] sm:px-6 lg:min-h-[90vh] lg:px-8 lg:py-28">
      {/* Subtle Light Agriculture Background (No dark overlay) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(105deg, rgba(250, 246, 238, 0.96) 0%, rgba(250, 246, 238, 0.88) 55%, rgba(250, 246, 238, 0.72) 100%), url('/bg.avif')`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Content */}
        <div className="text-left lg:col-span-7">
          <div className="mb-4 inline-block rounded-full border border-[#d4af37] bg-[#d4af37]/15 px-4 py-2 text-xs font-semibold leading-snug text-[#133a22] sm:text-sm">
            भारताचे पहिले कृषिमंत्री डॉ. पंजाबराव देशमुख यांच्या जयंतीनिमित्त
          </div>

          <h1 className="mb-2 text-4xl font-extrabold leading-tight tracking-tight text-[#133a22] sm:text-5xl lg:text-6xl">
            अ‍ॅग्रिकोस डे{" "}
            <span className="bg-gradient-to-br from-[#b88a1e] via-[#e6c65c] to-[#9e7112] bg-clip-text text-transparent">
              २०२६
            </span>
          </h1>

          <h2 className="mb-4 text-xl font-bold leading-snug text-[#9e7112] sm:text-2xl lg:text-[27px]">
            कृतज्ञता सोहळा आणि अ‍ॅग्रो आयडॉल पुरस्कार २०२६
          </h2>

          <p className="mb-3 border-l-4 border-[#d4af37] pl-3.5 text-base font-semibold leading-relaxed text-[#1f4f32] sm:text-lg">
            कृषी क्षेत्रातील कर्तृत्वाचा सन्मान... कृषी विकासाच्या नव्या वाटचालीचा संकल्प!
          </p>

          <p className="mb-7 max-w-xl text-sm leading-7 text-[#4a554e] sm:text-[15.5px]">
            कृषी, कृषी व्यवसाय, संशोधन आणि कृषी विकासासाठी उल्लेखनीय योगदान देणाऱ्या व्यक्ती व संस्थांच्या कार्याचा गौरव करणारा विशेष सोहळा.
          </p>

          {/* Event Info Cards */}
          <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3.5">
            <div className="rounded-xl border border-[#d4af37]/45 border-t-[3px] border-t-[#133a22] bg-white/95 p-3.5 shadow-[0_8px_20px_rgba(19,58,34,0.06)]">
              <span className="mb-1 block text-xs font-medium text-[#5c6860]">
                कार्यक्रमाची तारीख
              </span>
              <strong className="block text-sm font-bold leading-snug text-[#133a22]">
                शनिवार, २६ डिसेंबर २०२६
              </strong>
            </div>

            <div className="rounded-xl border border-[#d4af37]/45 border-t-[3px] border-t-[#133a22] bg-white/95 p-3.5 shadow-[0_8px_20px_rgba(19,58,34,0.06)]">
              <span className="mb-1 block text-xs font-medium text-[#5c6860]">
                कार्यक्रमाचे स्थळ
              </span>
              <strong className="block text-sm font-bold leading-snug text-[#133a22]">
                पोलीस प्रशिक्षण केंद्र, पाषाण रोड, पुणे
              </strong>
            </div>

            <div className="rounded-xl border border-[#d4af37]/45 border-t-[3px] border-t-[#8b2e16] bg-[#fff9f2] p-3.5 shadow-[0_8px_20px_rgba(19,58,34,0.06)]">
              <span className="mb-1 block text-xs font-medium text-[#5c6860]">
                नामांकनाची अंतिम तारीख
              </span>
              <strong className="block text-sm font-bold leading-snug text-[#8b2e16]">
                २३ डिसेंबर २०२६
              </strong>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <a
              href="#nomination"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-[#c79a26] via-[#e0bf55] to-[#b08318] px-7 py-3.5 text-sm font-semibold text-[#1b281e] shadow-[0_10px_22px_rgba(184,138,30,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_rgba(184,138,30,0.36)] sm:text-[15px]"
            >
              पुरस्कारासाठी नामांकन करा
            </a>

            <a
              href="https://forms.gle/fBtwzzW89sxVbXJe6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-[#133a22] bg-[#133a22] px-7 py-3.5 text-sm font-semibold text-[#faf6ee] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d5232] sm:text-[15px]"
            >
              कार्यक्रमासाठी नोंदणी करा
            </a>
          </div>
        </div>

        {/* Right Column: Portrait Image Frame */}
        <div className="order-first flex justify-center lg:order-last lg:col-span-5">
          <div className="w-full max-w-[360px] text-center">
            <div className="mx-auto h-60 w-60 rounded-full bg-gradient-to-br from-[#d4af37] via-[#f4e2a1] to-[#9e7112] p-2 shadow-[0_18px_40px_rgba(19,58,34,0.16)] sm:h-72 sm:w-72 lg:h-[340px] lg:w-[340px]">
              {/* Replace src with your actual Dr. Panjabrao Deshmukh image path or URL */}
              <img
                src="/img.png"
                alt="भारतरत्न डॉ. पंजाबराव देशमुख"
                className="h-full w-full rounded-full border-4 border-[#faf6ee] bg-[#ebe2cf] object-cover object-top"
              />
            </div>

            <div className="relative z-10 -mt-5 inline-block rounded-full border-2 border-[#d4af37] bg-[#133a22] px-6 py-2.5 text-[#faf6ee] shadow-[0_10px_24px_rgba(19,58,34,0.18)]">
              <span className="block text-sm font-bold text-[#f4e2a1]">
                भारतरत्न डॉ. पंजाबराव देशमुख
              </span>
              <small className="mt-0.5 block text-[11.5px] text-[#e4ede6]">
                जन्मदिवस: २७ डिसेंबर
              </small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}