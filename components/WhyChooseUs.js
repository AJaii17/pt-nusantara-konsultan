export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="py-24 md:py-32 bg-blue-800 text-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <h2 className="text-3xl md:text-4xl font-bold mb-14 text-center">
          Why Choose PT Nusantara Konsultan
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {/* Item 1 */}
          <div className="text-left">
            <h3 className="text-lg md:text-xl font-semibold mb-4">
              Data-Driven Decisions
            </h3>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              Setiap rekomendasi didasarkan pada analisis data dan insight industri
              untuk memastikan keputusan yang akurat dan terukur.
            </p>
          </div>

          {/* Item 2 */}
          <div className="text-left">
            <h3 className="text-lg md:text-xl font-semibold mb-4">
              Industry Expertise
            </h3>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              Tim profesional dengan pengalaman lintas sektor industri dan
              pemahaman mendalam terhadap dinamika bisnis modern.
            </p>
          </div>

          {/* Item 3 */}
          <div className="text-left">
            <h3 className="text-lg md:text-xl font-semibold mb-4">
              Sustainable Impact
            </h3>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              Fokus pada hasil jangka panjang dan pertumbuhan yang berkelanjutan
              bagi perusahaan klien.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
