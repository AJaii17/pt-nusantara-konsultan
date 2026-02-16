export default function VisionMission() {
  return (
    <section
      id="vision-mission"
      className="py-24 md:py-32 bg-blue-50 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16">
        {/* Vision */}
        <div className="text-center md:text-left max-w-md mx-auto md:max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-8">
            Our Vision
          </h2>

          <p className="text-blue-800 leading-relaxed text-sm sm:text-base md:text-lg">
            Menjadi mitra strategis terpercaya bagi perusahaan nasional dan
            internasional dalam menciptakan pertumbuhan bisnis yang
            berkelanjutan dan adaptif terhadap perubahan industri.
          </p>
        </div>

        {/* Mission */}
        {/* Mission */}
        <div className="mt-12 md:mt-0 max-w-md mx-auto md:max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-8 text-left">
            Our Mission
          </h2>

          <ul className="space-y-5 text-blue-800 text-sm sm:text-base md:text-lg leading-relaxed">
            <li className="flex gap-3 items-start">
              <span className="mt-2 w-2 h-2 bg-blue-600 rounded-full"></span>
              <span>
                Memberikan solusi berbasis data dan analisis mendalam.
              </span>
            </li>

            <li className="flex gap-3 items-start">
              <span className="mt-2 w-2 h-2 bg-blue-600 rounded-full"></span>
              <span>
                Meningkatkan efisiensi operasional dan tata kelola perusahaan.
              </span>
            </li>

            <li className="flex gap-3 items-start">
              <span className="mt-2 w-2 h-2 bg-blue-600 rounded-full"></span>
              <span>
                Mendukung transformasi digital yang terukur dan efektif.
              </span>
            </li>

            <li className="flex gap-3 items-start">
              <span className="mt-2 w-2 h-2 bg-blue-600 rounded-full"></span>
              <span>Membangun kemitraan jangka panjang dengan klien.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
