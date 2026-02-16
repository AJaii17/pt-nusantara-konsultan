import {
  Briefcase,
  Settings,
  LineChart,
  ShieldCheck,
} from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="py-28 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-12">

          {/* LEFT TITLE */}
          <div className="md:col-span-1">
            <h2 className="text-4xl font-bold text-blue-900">
              Strategic Services
            </h2>
            <p className="text-blue-800 mt-4">
              Kami menyediakan layanan konsultasi yang dirancang
              untuk menciptakan dampak jangka panjang.
            </p>
          </div>

          {/* RIGHT GRID */}
          <div className="md:col-span-2 grid md:grid-cols-2 gap-8">

            <div className="p-8 border border-blue-100 rounded-xl hover:shadow-lg transition">
              <Briefcase className="w-8 h-8 text-blue-700 mb-4" />
              <h3 className="font-semibold text-blue-800 text-xl mb-3">
                Business Strategy
              </h3>
              <p className="text-blue-700">
                Perencanaan strategis untuk memperkuat posisi kompetitif perusahaan.
              </p>
            </div>

            <div className="p-8 border border-blue-100 rounded-xl hover:shadow-lg transition">
              <Settings className="w-8 h-8 text-blue-700 mb-4" />
              <h3 className="font-semibold text-blue-800 text-xl mb-3">
                Operational Optimization
              </h3>
              <p className="text-blue-700">
                Optimalisasi sistem dan proses bisnis berbasis efisiensi.
              </p>
            </div>

            <div className="p-8 border border-blue-100 rounded-xl hover:shadow-lg transition">
              <LineChart className="w-8 h-8 text-blue-700 mb-4" />
              <h3 className="font-semibold text-blue-800 text-xl mb-3">
                Digital Transformation
              </h3>
              <p className="text-blue-700">
                Implementasi teknologi untuk mendukung pertumbuhan berkelanjutan.
              </p>
            </div>

            <div className="p-8 border border-blue-100 rounded-xl hover:shadow-lg transition">
              <ShieldCheck className="w-8 h-8 text-blue-700 mb-4" />
              <h3 className="font-semibold text-blue-800 text-xl mb-3">
                Risk & Compliance Advisory
              </h3>
              <p className="text-blue-700">
                Analisis risiko dan penguatan tata kelola perusahaan.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
