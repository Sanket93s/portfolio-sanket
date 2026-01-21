export default function Projects() {
  return (
    <section id="projects" className="py-36 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-24 text-white">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-16">

          {/* PROJECT 1 */}
          <div
            className="relative bg-white/5 backdrop-blur border border-white/10
            rounded-3xl p-12 shadow-xl
            hover:border-indigo-500 hover:shadow-indigo-500/20
            transition-all duration-300"
          >
            <span className="absolute top-0 left-0 h-full w-1.5 bg-indigo-500 rounded-l-3xl"></span>

            <h3 className="text-2xl md:text-3xl font-semibold mb-6 text-white">
              AI-based Crop Disease Prediction
            </h3>

            <p className="text-gray-400 text-base md:text-lg mb-8">
              CNN-powered smart farming platform that detects crop diseases and
              provides market price & weather insights.
            </p>

            <div className="flex gap-4 text-sm md:text-base text-indigo-400 font-medium">
              <span>React</span>
              <span>Python</span>
              <span>CNN</span>
            </div>
          </div>

          {/* PROJECT 2 */}
          <div
            className="relative bg-white/5 backdrop-blur border border-white/10
            rounded-3xl p-12 shadow-xl
            hover:border-pink-500 hover:shadow-pink-500/20
            transition-all duration-300"
          >
            <span className="absolute top-0 left-0 h-full w-1.5 bg-pink-500 rounded-l-3xl"></span>

            <h3 className="text-2xl md:text-3xl font-semibold mb-6 text-white">
              GST Billing System
            </h3>

            <p className="text-gray-400 text-base md:text-lg mb-8">
              GST-compliant billing application with invoice generation, PDF export,
              and automated tax calculations.
            </p>

            <div className="flex gap-4 text-sm md:text-base text-pink-400 font-medium">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>MySQL</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
