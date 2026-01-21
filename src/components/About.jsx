export default function About() {
  return (
    <section id="about" className="py-40 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className="bg-white/10 backdrop-blur border border-white/20
          rounded-3xl p-16 text-center shadow-xl"
        >
          {/* HEADING */}
          <h2 className="text-4xl md:text-5xl font-bold mb-10 text-white">
            About Me
          </h2>

          {/* DESCRIPTION */}
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-4xl mx-auto">
            I’m a Computer Science Engineering student passionate about building
            real-world applications using <span className="text-white font-semibold">Java</span>,
            <span className="text-white font-semibold"> React</span>, and modern web technologies.
            I enjoy solving problems, learning through hands-on projects, and creating
            scalable, user-friendly solutions with clean and maintainable code.
          </p>
        </div>
      </div>
    </section>
  );
}
