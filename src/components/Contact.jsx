import { FaEnvelope, FaPhoneAlt, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-36 bg-gradient-to-b from-black to-gray-950"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* HEADING */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
          Contact Details
        </h2>

        <p className="text-gray-400 mb-16">
          Feel free to reach out for opportunities, collaborations, or queries.
        </p>

        {/* CONTACT CARD */}
        <div
          className="bg-white/5 backdrop-blur border border-white/10
          rounded-3xl p-14 shadow-xl"
        >
          <div className="grid gap-10 text-left md:grid-cols-2">

            {/* EMAIL */}
            <div className="flex items-start gap-5">
              <FaEnvelope className="text-indigo-400 text-2xl mt-1" />
              <div>
                <p className="text-white font-semibold text-lg">Email</p>
                <a
                  href="mailto:sanketgajbhiye22@email.com"
                  className="text-gray-400 hover:text-white transition"
                >
                  sanketgajbhiye22@email.com
                </a>
              </div>
            </div>

            {/* PHONE */}
            <div className="flex items-start gap-5">
              <FaPhoneAlt className="text-indigo-400 text-2xl mt-1" />
              <div>
                <p className="text-white font-semibold text-lg">Phone</p>
                <a
                  href="tel:+919999999999"
                  className="text-gray-400 hover:text-white transition"
                >
                  +91 99999 99999
                </a>
              </div>
            </div>

            {/* LOCATION */}
            <div className="flex items-start gap-5">
              <FaMapMarkerAlt className="text-indigo-400 text-2xl mt-1" />
              <div>
                <p className="text-white font-semibold text-lg">Location</p>
                <p className="text-gray-400">
                  Nagpur, Maharashtra, India
                </p>
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <div className="flex items-start gap-5">
              <FaGithub className="text-indigo-400 text-2xl mt-1" />
              <div>
                <p className="text-white font-semibold text-lg">Profiles</p>
                <div className="flex gap-6 mt-1">
                  <a
                    href="https://github.com/Sanket93s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sanket-gajbhiye"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
