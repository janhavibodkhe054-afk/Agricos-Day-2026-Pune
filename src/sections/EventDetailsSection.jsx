import React from "react";

const eventInfo = [
  {
    label: "कार्यक्रमाची तारीख",
    value: "शनिवार, २६ डिसेंबर २०२६",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "कार्यक्रमाचे स्थळ",
    value: "पोलीस प्रशिक्षण केंद्र, पाषाण रोड, पुणे",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "प्रवेश",
    value: "पूर्वनोंदणी आवश्यक",
    highlight: true,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function EventDetailsSection() {
  const directionsUrl =
    "https://www.google.com/maps/search/%E0%A5%A7%E0%A5%AE,+%E0%A4%AF%E0%A4%B6%E0%A4%B5%E0%A4%82%E0%A4%A4%E0%A4%A8%E0%A4%97%E0%A4%B0,+%E0%A4%B0%E0%A5%87%E0%A4%82%E0%A4%9C+%E0%A4%B9%E0%A4%BF%E0%A4%B2%E0%A5%8D%E0%A4%B8,++%E0%A4%AA%E0%A5%81%E0%A4%A3%E0%A5%87+-%E0%A5%AD+./@18.5414994,73.8141365,3511m/data=!3m2!1e3!4b1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";

  return (
    <section
      id="register"
      className="relative w-full overflow-hidden border-b-[3px] border-[#d4af37] bg-white px-4 py-16 font-['Poppins','Noto_Sans_Devanagari',sans-serif] sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Subtle Top Glow */}
      <div
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#d4af37]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <div className="mb-3 inline-block rounded-full border border-[#d4af37] bg-[#faf6ee] px-4 py-1 text-xs font-semibold tracking-wide text-[#9e7112] sm:text-sm">
            कार्यक्रमाचा तपशील आणि आयोजक
          </div>
          <h2 className="text-3xl font-extrabold leading-tight text-[#133a22] sm:text-4xl">
            एका विशेष कृषी सोहळ्याचे{" "}
            <span className="bg-gradient-to-r from-[#b88a1e] via-[#d4af37] to-[#9e7112] bg-clip-text text-transparent">
              साक्षीदार व्हा!
            </span>
          </h2>
        </div>

        {/* 3 Event Info Cards */}
        <div className="mb-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {eventInfo.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl border p-6 text-left shadow-[0_10px_28px_rgba(19,58,34,0.06)] transition-transform duration-200 hover:-translate-y-1 ${
                item.highlight
                  ? "border-[#8b2e16]/35 border-t-4 border-t-[#8b2e16] bg-[#fff9f2]"
                  : "border-[#d4af37]/45 border-t-4 border-t-[#133a22] bg-[#faf6ee]"
              }`}
            >
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${
                  item.highlight
                    ? "bg-[#8b2e16] text-[#ffe8d6]"
                    : "bg-[#133a22] text-[#f4e2a1]"
                }`}
              >
                {item.icon}
              </div>
              <span className="mb-1 block text-xs font-medium text-[#5c6860] sm:text-sm">
                {item.label}
              </span>
              <strong
                className={`block text-base font-bold leading-snug sm:text-lg ${
                  item.highlight ? "text-[#8b2e16]" : "text-[#133a22]"
                }`}
              >
                {item.value}
              </strong>
            </div>
          ))}
        </div>

        {/* Main 2-Column Layout: Organizers + Contact | Venue Map */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Organizers & Contact Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#d4af37]/50 bg-[#faf6ee] p-6 shadow-[0_18px_40px_rgba(19,58,34,0.07)] sm:p-8 lg:col-span-6">
            <div>
              {/* Organizer Header */}
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#d4af37]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#9e7112] sm:text-sm">
                  आयोजक
                </span>
              </div>

              {/* Organizer Names (Without Logos) */}
              <div className="mb-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="flex items-center justify-center rounded-xl border border-[#d4af37]/40 border-l-4 border-l-[#133a22] bg-white px-4 py-4 text-center shadow-sm">
                  <span className="text-sm font-bold leading-snug text-[#133a22]">
                    महाराष्ट्र अ‍ॅग्रोबिझनेस असोसिएशन
                  </span>
                </div>

                <div className="flex items-center justify-center rounded-xl border border-[#d4af37]/40 border-l-4 border-l-[#133a22] bg-white px-4 py-4 text-center shadow-sm">
                  <span className="text-sm font-bold leading-snug text-[#133a22]">
                    Ekrishi Club
                  </span>
                </div>
              </div>

              {/* Organizer Address */}
              <div className="mb-7 rounded-xl border-l-4 border-[#d4af37] bg-white px-4 py-3.5 text-sm text-[#4a554e] shadow-sm">
                <p className="font-semibold text-[#133a22]">
                  महाराष्ट्र अ‍ॅग्रोबिझनेस असोसिएशन व Ekrishi Club
                </p>
                <p className="mt-0.5 text-[#5c6860]">
                  १८, यशवंतनगर, रेंज हिल्स, पुणे – ७.
                </p>
              </div>

              {/* Contact Numbers */}
              <div className="mb-6">
                <h3 className="mb-3 text-sm font-bold text-[#133a22] sm:text-base">
                  अधिक माहितीसाठी संपर्क
                </h3>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="tel:8055048575"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#d4af37]/50 bg-white px-4 py-2 text-sm font-bold text-[#133a22] transition hover:border-[#d4af37] hover:bg-[#133a22] hover:text-[#f4e2a1]"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    8055048575
                  </a>

                  <a
                    href="tel:8830222438"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#d4af37]/50 bg-white px-4 py-2 text-sm font-bold text-[#133a22] transition hover:border-[#d4af37] hover:bg-[#133a22] hover:text-[#f4e2a1]"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    8830222438
                  </a>
                </div>
              </div>
            </div>

            {/* 2 CTA Buttons */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-[#133a22] bg-white px-4 py-3 text-xs font-bold text-[#133a22] transition hover:bg-[#133a22] hover:text-[#faf6ee] sm:text-sm"
              >
                Get Directions
              </a>

              <a
                href="tel:8055048575"
                className="inline-flex items-center justify-center rounded-lg bg-[#133a22] px-4 py-3 text-xs font-bold text-[#faf6ee] transition hover:bg-[#1d5232] sm:text-sm"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Right Column: Venue Map */}
          <div className="overflow-hidden rounded-3xl border border-[#d4af37]/50 bg-[#faf6ee] p-2.5 shadow-[0_18px_40px_rgba(19,58,34,0.07)] lg:col-span-6">
            <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl">
              <iframe
                title="पोलीस प्रशिक्षण केंद्र, पाषाण रोड, पुणे"
                src="https://maps.google.com/maps?q=Police+Training+Center+Pashan+Road+Pune&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="h-full min-h-[340px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}