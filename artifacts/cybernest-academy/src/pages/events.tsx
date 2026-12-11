import { Link } from 'lucide-react';

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#080d18] text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <a
          href="/"
          className="text-cyan-400 hover:text-cyan-300"
        >
          ← Ana səhifəyə qayıt
        </a>

        <div className="mt-12 mb-12">
          <p className="text-cyan-400 text-sm tracking-widest mb-4">
            CYBERNEST ACADEMY
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Tədbirlər və fəaliyyətlər
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl">
            Görüşlərimiz, seminarlarımız, təlimlərimiz və
            akademiyamızın fəaliyyətindən görüntülər.
          </p>
        </div>

        <div className="border border-white/10 rounded-2xl p-10 text-center">
          <h2 className="text-2xl font-semibold mb-3">
            Tədbirlərimiz tezliklə burada
          </h2>

          <p className="text-gray-400">
            CyberNest Academy-nin real tədbir və seminar
            fotoları bu bölmədə paylaşılacaq.
          </p>
        </div>
      </div>
    </main>
  );
}
