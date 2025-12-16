import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-6">
      <div className="max-w-6xl w-full">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-teal-500/20 rounded-full blur-2xl"></div>
              <img
                src="/whatsapp_image_2025-12-15_at_15.20.35_5f0863d1.jpg"
                alt="Shivaram M"
                className="relative w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-2 border-slate-700 shadow-2xl"
              />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              Shivaram M
            </h1>
            <p className="text-xl md:text-2xl text-teal-400 mb-6 font-medium">
              Computer Science Engineer
            </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Building scalable, production-ready software solutions with expertise in full-stack development,
              data structures, and machine learning. Focused on solving complex engineering problems.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                href="https://www.linkedin.com/in/shivaram-m-57a12b292/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium transition-all hover:shadow-lg hover:shadow-teal-500/50"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a
                href="https://github.com/Shivarammit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-medium transition-all border border-slate-700 hover:border-slate-600"
              >
                <Github size={20} />
                GitHub
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-medium transition-all border border-slate-700 hover:border-slate-600"
              >
                <Mail size={20} />
                Contact
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
