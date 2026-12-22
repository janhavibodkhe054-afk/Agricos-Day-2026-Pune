import React from "react";

const highlights = [
  {
    title: "कृषी विकास",
    desc: "कृषी क्षेत्राच्या प्रगतीला प्रोत्साहन",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8m0 0c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6zm0 0c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6z" />
      </svg>
    ),
  },
  {
    title: "कर्तृत्वाचा गौरव",
    desc: "उल्लेखनीय कार्याचा सन्मान",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15l-3.5 2 1-4L6 10l4.2-.4L12 6l1.8 3.6L18 10l-3.5 3 1 4L12 15z" />
      </svg>
    ),
  },
  {
    title: "कृषी क्षेत्राचे संघटन",
    desc: "विविध घटकांना एकत्र आणण्याचा प्रयत्न",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "नवकल्पनांना प्रोत्साहन",
    desc: "नवीन विचार आणि कृषी उद्योजकता",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
];

export default function AboutEventSection() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden border-b border-[#d4af37]/35 bg-white px-4 py-16 font-['Poppins','Noto_Sans_Devanagari',sans-serif] sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Subtle Top Decorative Glow */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#d4af37]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Side: Historical Photo Frame */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            {/* Decorative Gold Offset Border */}
            <div
              className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-2 border-[#d4af37]/60 sm:-bottom-4 sm:-right-4"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-2xl border border-[#d4af37]/40 bg-[#faf6ee] p-2.5 shadow-[0_18px_40px_rgba(19,58,34,0.12)]">
              {/* Replace src with your actual historical photo path/URL */}
              <img
                src="/img1.jpeg"
                alt="डॉ. पंजाबराव देशमुख ऐतिहासिक छायाचित्र"
                className="aspect-[4/5] w-full rounded-xl object-cover object-top"
              />

              {/* Subtle Bottom Caption */}
              <div className="mt-3 rounded-xl bg-[#133a22] px-4 py-3 text-center text-[#faf6ee]">
                <span className="block text-sm font-bold text-[#f4e2a1]">
                  भारतरत्न डॉ. पंजाबराव देशमुख
                </span>
                <span className="mt-0.5 block text-xs text-[#e4ede6]">
                  भारताचे पहिले कृषिमंत्री • जयंती: २७ डिसेंबर
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Content & 4 Feature Cards */}
        <div className="text-left lg:col-span-7">
          <div className="mb-3 inline-block rounded-full border border-[#d4af37] bg-[#faf6ee] px-4 py-1 text-xs font-semibold tracking-wide text-[#9e7112] sm:text-sm">
            कार्यक्रमाविषयी
          </div>

          <h2 className="mb-5 text-2xl font-extrabold leading-snug text-[#133a22] sm:text-3xl lg:text-4xl">
            कृषी क्षेत्राप्रती कृतज्ञता...{" "}
            <span className="bg-gradient-to-r from-[#b88a1e] via-[#d4af37] to-[#9e7112] bg-clip-text text-transparent">
              कर्तृत्वाप्रती सन्मान!
            </span>
          </h2>

          <div className="mb-8 space-y-4 text-sm leading-7 text-[#4a554e] sm:text-[15.5px]">
            <p>
              भारताचे पहिले कृषिमंत्री{" "}
              <strong className="font-semibold text-[#133a22]">
                डॉ. पंजाबराव देशमुख
              </strong>{" "}
              यांनी भारतीय कृषी क्षेत्राच्या विकासासाठी आणि शेतकऱ्यांच्या
              उन्नतीसाठी मोलाचे योगदान दिले.
            </p>
            <p>
              त्यांच्या{" "}
              <strong className="font-semibold text-[#133a22]">
                २७ डिसेंबर
              </strong>{" "}
              रोजी असणाऱ्या जयंतीनिमित्त{" "}
              <strong className="font-semibold text-[#133a22]">
                महाराष्ट्र अ‍ॅग्रोबिझनेस असोसिएशन
              </strong>{" "}
              आणि{" "}
              <strong className="font-semibold text-[#133a22]">
                Ekrishi Club
              </strong>{" "}
              यांच्या वतीने{" "}
              <span className="font-semibold text-[#9e7112]">
                अ‍ॅग्रिकोस डे – कृतज्ञता सोहळा आणि अ‍ॅग्रो आयडॉल पुरस्कार २०२६
              </span>{" "}
              या विशेष कार्यक्रमाचे आयोजन करण्यात येत आहे.
            </p>
            <p>
              कृषी क्षेत्रातील उल्लेखनीय कार्याचा गौरव करणे, नव्या विचारांना
              प्रोत्साहन देणे आणि कृषी क्षेत्रातील विविध घटकांना एकत्र आणणे ही या
              सोहळ्यामागील संकल्पना आहे.
            </p>
          </div>

          {/* 4 Highlight Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group flex items-start gap-3.5 rounded-xl border border-[#d4af37]/40 bg-[#faf6ee] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4af37] hover:shadow-[0_10px_24px_rgba(19,58,34,0.08)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#133a22] text-[#f4e2a1] shadow-sm transition-colors duration-200 group-hover:bg-[#b88a1e] group-hover:text-white">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#133a22] sm:text-[15px]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5c6860] sm:text-[13.5px]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}