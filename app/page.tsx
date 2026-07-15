export default function Home() {
  return (
    <div className="min-h-[calc(50vh-4rem)]">
      <section className="relative overflow-hidden from-blue-50 via-white to-purple-50 p-8 md:p-16 mb-12 flex justify-center">
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Aprendiendo{" "}
            <span className="from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Next.js
            </span>
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl">
            Construyendo aplicaciones modernas con React, Server Components y
            más.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold px-8 py-3 rounded-xl transition-all hover:shadow-lg flex items-center gap-2"
            >
              Ir a documentación
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
