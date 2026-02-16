export default function CTA() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-white border-t border-blue-100 scroll-mt-24"
    >
      <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">

        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6 leading-tight">
          Ready to Transform Your Business?
        </h2>

        <p className="text-blue-800 mb-10 text-sm sm:text-base md:text-lg leading-relaxed">
          Hubungi tim kami untuk diskusi strategis dan solusi yang tepat
          bagi kebutuhan perusahaan Anda.
        </p>

        <a
          href="#contact"
          className="inline-block w-full sm:w-auto px-8 py-4 bg-blue-800 text-white rounded-md hover:bg-blue-700 transition duration-300 text-sm sm:text-base font-medium"
        >
          Schedule Consultation
        </a>

      </div>
    </section>
  );
}
