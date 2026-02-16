export default function Footer() {
  return (
    <footer id="contact" className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h4 className="text-xl font-semibold mb-4">
          PT Nusantara Konsultan
        </h4>
        <p className="text-gray-300">
          Jl. Jenderal Sudirman No. 123, Jakarta, Indonesia
        </p>
        <p className="text-gray-300 mt-2">
          Email: info@nusantarakonsultan.co.id
        </p>

        <div className="mt-6 text-gray-400 text-sm">
          © {new Date().getFullYear()} PT Nusantara Konsultan. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
