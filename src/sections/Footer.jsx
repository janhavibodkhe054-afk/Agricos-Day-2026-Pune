import React from "react";

export default function Footer() {
  return (
    <footer className="w-full border-t-[3px] border-[#d4af37] bg-[#0d2817] px-4 py-10 font-['Poppins','Noto_Sans_Devanagari',sans-serif] text-[#faf6ee] sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        {/* Left: Event Name & Organizers */}
        <div>
          <p className="text-sm font-bold text-[#f4e2a1] sm:text-base">
            अ‍ॅग्रिकोस डे २०२६ • कृतज्ञता सोहळा आणि अ‍ॅग्रो आयडॉल पुरस्कार
          </p>
          <p className="mt-1 text-xs text-[#e4ede6]/80 sm:text-sm">
            आयोजक: महाराष्ट्र अ‍ॅग्रोबिझनेस असोसिएशन &amp; Ekrishi Club, पुणे
          </p>
        </div>

        {/* Right: Quick Contact & Copyright */}
        <div className="text-xs text-[#e4ede6]/80 sm:text-right sm:text-sm">
          <div className="flex items-center justify-center gap-3 sm:justify-end">
            <a href="tel:8055048575" className="font-semibold text-[#f4e2a1] hover:underline">
              8055048575
            </a>
            <span>|</span>
            <a href="tel:8830222438" className="font-semibold text-[#f4e2a1] hover:underline">
              8830222438
            </a>
          </div>
          <p className="mt-1.5">© २०२६ अ‍ॅग्रिकोस डे. सर्व हक्क राखीव.</p>
        </div>
      </div>
    </footer>
  );
}