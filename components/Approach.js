export default function Approach() {
  return (
    <section
      id="approach"
      className="py-24 md:py-32 bg-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-14 text-center">
          Our Consulting Approach
        </h2>

        <div className="grid md:grid-cols-4 gap-10">

          {/* Step 1 */}
          <div className="text-left">
            <div className="text-blue-600 font-bold text-sm mb-2">
              01
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-blue-800 mb-3">
              Assessment
            </h3>
            <p className="text-blue-700 text-sm sm:text-base leading-relaxed">
              Analisis menyeluruh terhadap kondisi bisnis dan tantangan klien.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-left">
            <div className="text-blue-600 font-bold text-sm mb-2">
              02
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-blue-800 mb-3">
              Strategy Design
            </h3>
            <p className="text-blue-700 text-sm sm:text-base leading-relaxed">
              Penyusunan strategi berbasis data dan kebutuhan spesifik.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-left">
            <div className="text-blue-600 font-bold text-sm mb-2">
              03
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-blue-800 mb-3">
              Implementation
            </h3>
            <p className="text-blue-700 text-sm sm:text-base leading-relaxed">
              Pendampingan implementasi dan optimalisasi sistem.
            </p>
          </div>

          {/* Step 4 */}
          <div className="text-left">
            <div className="text-blue-600 font-bold text-sm mb-2">
              04
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-blue-800 mb-3">
              Monitoring
            </h3>
            <p className="text-blue-700 text-sm sm:text-base leading-relaxed">
              Evaluasi kinerja dan pengukuran dampak secara berkelanjutan.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
