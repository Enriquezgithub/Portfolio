import bgImage from "../img/bg-1.jpg";
import img from "../img/work-1.png";
import image from "../img/ojt.png";
import Image from "next/image";

import ContactForm from "./contact-form";

export default function SectionContent() {
  return (
    <div>
      {/* About */}
      <section
        id="about"
        className=" w-full h-[720px] flex items-center scroll-mt-16"
      >
        {/* Background Image */}
        <Image
          src={bgImage}
          alt="Background"
          fill
          priority
          className="object-cover -z-10"
        />

        {/* Content */}
        <div className="relative z-10 max-w-2xl bg-white/70 p-6 rounded-xl shadow-lg ml-30">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">About Me</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Hi, I’m Charles, an IT graduate with a passion for technology and
            problem-solving. I enjoy learning new tools and applying my skills
            to create efficient, user-friendly solutions that make a real
            impact.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-20 scroll-mt-16 h-[705px]">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Projects</h2>
        <div className="grid md:grid-cols-2 gap-14 mt-20">
          {/* Project One */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition">
            {/* Image */}
            <div className="relative w-full h-48">
              <Image
                src={img} // ✅ imported image
                alt="Project One"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800">
                Mother and Child: Web-based Hospital Record System
              </h3>
              <p className="text-gray-600 mt-2">
                Mother and Child: Web-based Hospital Record System is a digital
                platform designed to streamline patient information management,
                focusing on maternal and child healthcare services. It enhances
                efficiency by centralizing records, improving accessibility for
                healthcare providers, and ensuring accurate, secure data
                handling.
              </p>

              {/* Button */}
              <a
                href="https://yourwebsite.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Visit Website
              </a>
            </div>
          </div>

          {/* Project Two */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition">
            {/* Image */}
            <div className="relative w-full h-48">
              <Image
                src={image} // ✅ imported image
                alt="Project One"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800">
                Boheco One {"OJT PROJECT"}
              </h3>
              <p className="text-gray-600 mt-2">
                Our team of five developed a system during our OJT at BOHECO ONE
                to assist in streamlining operations and improving data
                management within the company. The project allowed us to apply
                our IT knowledge in a real-world environment, enhancing
                efficiency and providing practical solutions for the electric
                cooperative.
              </p>

              {/* Button */}
              <a
                href="https://yourwebsite.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Visit Website
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className=" scroll-mt-10 h-[500px] px-20">
        <h2 className="text-3xl font-bold mb-4 text-gray-900">Contact</h2>
        <div className="flex gap-10 justify-center">
          <div className="flex justify-center">
            <p className="text-gray-700">
              Feel free to reach out via email:{" "}
              <a
                href="mailto:your@email.com"
                className="text-blue-600 font-medium hover:underline"
              >
                charlesvincentenriquez5@gmail.com
              </a>
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
