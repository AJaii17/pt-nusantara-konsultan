import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-white pt-30 md:pt-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}
        <div className="text-center md:text-left">
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-xs md:text-sm">
            Management & Business Consulting Firm
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-900 mt-5 leading-tight">
            Building Sustainable Growth for Modern Enterprises
          </h1>

          <p className="text-blue-800 mt-6 leading-relaxed text-sm sm:text-base md:text-lg">
            PT Nusantara Konsultan menghadirkan solusi strategis, transformasi
            digital, dan optimalisasi manajemen untuk perusahaan yang ingin
            bertumbuh secara berkelanjutan.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#about"
              className="px-6 py-3 bg-blue-800 text-white rounded-md hover:bg-blue-700 transition text-sm md:text-base"
            >
              Explore Company
            </a>

            <a
              href="#contact"
              className="px-6 py-3 border border-blue-800 text-blue-800 rounded-md hover:bg-blue-800 hover:text-white transition text-sm md:text-base"
            >
              Consultation
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative h-[240px] sm:h-[320px] md:h-[500px] mt-10 md:mt-0">
          <Image
            src="https://images.unsplash.com/photo-1552664730-d307ca884978"
            alt="Corporate Meeting"
            fill
            className="object-cover rounded-2xl"
            priority
          />
        </div>
      </div>
    </section>
  );
}
