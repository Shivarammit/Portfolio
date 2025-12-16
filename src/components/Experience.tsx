import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Experience = () => {
  const { ref, isVisible } = useScrollReveal();

  const experiences = [
    {
      role: 'Technology Summer Intern',
      company: 'Barclays',
      period: 'Jun 2025 - Jul 2025',
      location: 'Pune, India',
      achievements: [
        'Built Angular-based dashboards and Flask REST APIs for internal process optimization',
        'Integrated multi-source data from SQLite and SPDW, ensuring reliable and efficient data flow',
        'Collaborated cross-functionally within Agile sprints to deliver features on time',
        'Supported the Global Technology team\'s automation and workflow improvement initiatives',
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Experience</h2>
        <div className="space-y-8" ref={ref}>
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`bg-slate-800/50 rounded-xl p-8 border border-slate-700 hover:border-teal-500/50 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                  <p className="text-xl text-teal-400 font-medium mb-3">{exp.company}</p>
                </div>
                <div className="flex flex-col gap-2 text-gray-400 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>
              <ul className="space-y-3">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <span className="text-teal-400 mt-1.5 flex-shrink-0">
                      <Briefcase size={16} />
                    </span>
                    <span className="leading-relaxed">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
