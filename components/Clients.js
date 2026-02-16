import Image from "next/image";

export default function Clients() {
  return (
    <section id="clients" className="py-28 md:py-32 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold text-blue-900 mb-12">
          Trusted by Leading Organizations
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 items-center">

          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
            alt="Microsoft"
            width={140}
            height={40}
            className="h-8 md:h-10 w-auto mx-auto object-contain opacity-70 hover:opacity-100 transition"
          />

          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
            alt="Google"
            width={140}
            height={40}
            className="h-8 md:h-10 w-auto mx-auto object-contain opacity-70 hover:opacity-100 transition"
          />

          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
            alt="Amazon"
            width={140}
            height={40}
            className="h-8 md:h-10 w-auto mx-auto object-contain opacity-70 hover:opacity-100 transition"
          />

          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg"
            alt="IBM"
            width={120}
            height={40}
            className="h-8 md:h-10 w-auto mx-auto object-contain opacity-70 hover:opacity-100 transition"
          />

          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg"
            alt="Oracle"
            width={140}
            height={40}
            className="h-8 md:h-10 w-auto mx-auto object-contain opacity-70 hover:opacity-100 transition"
          />

        </div>
      </div>
    </section>
  );
}
