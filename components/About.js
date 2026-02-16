import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">

        {/* IMAGE */}
        <div className="relative h-[240px] sm:h-[320px] md:h-[450px]">
          <Image
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="Meeting"
            fill
            className="object-cover rounded-xl"
          />
        </div>

        {/* CONTENT */}
        <div className="mt-12 md:mt-0 text-center md:text-left max-w-md mx-auto md:max-w-none">

          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-8">
            About Us
          </h2>

          <p className="text-blue-800 mb-8 leading-relaxed text-sm sm:text-base md:text-lg">
            PT Nusantara Konsultan merupakan perusahaan konsultan strategis
            yang berfokus pada pengembangan bisnis, optimalisasi manajemen,
            dan transformasi digital untuk menciptakan pertumbuhan yang
            berkelanjutan.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8 mt-8">

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-blue-600">
                10+
              </h3>
              <p className="text-blue-800 text-sm md:text-base">
                Years Experience
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-blue-600">
                150+
              </h3>
              <p className="text-blue-800 text-sm md:text-base">
                Projects Completed
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-blue-600">
                50+
              </h3>
              <p className="text-blue-800 text-sm md:text-base">
                Corporate Clients
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-blue-600">
                98%
              </h3>
              <p className="text-blue-800 text-sm md:text-base">
                Client Satisfaction
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
