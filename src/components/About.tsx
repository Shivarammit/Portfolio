import { useScrollReveal } from '../hooks/useScrollReveal';

const About = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">About</h2>
        <div
          ref={ref}
          className={`bg-slate-800/50 rounded-2xl p-8 md:p-10 border border-slate-700 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            I am a dedicated Computer Science student with a strong foundation in programming, data structures,
            and algorithms. My technical expertise spans across Java, Python, and full-stack web development,
            complemented by proficiency in databases including SQLite, MySQL, and Oracle.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            With hands-on experience in API development, deployment workflows, and version control systems
            like Git and GitHub, I specialize in building efficient solutions to real-world problems.
            My approach combines analytical thinking with adaptability to deliver scalable, production-ready software.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            I am passionate about contributing to dynamic engineering teams where I can leverage my skills
            in problem-solving, system design, and modern development practices to create impactful solutions
            that drive business value.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
