import { GraduationCap, Calendar } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Education = () => {
  const { ref, isVisible } = useScrollReveal();

  const education = [
    {
      degree: 'Bachelor of Engineering',
      field: 'Computer Science and Engineering',
      institution: 'Madras Institute of Technology, Anna University',
      period: '2022 - 2026',
    },
    {
      degree: 'High School',
      field: 'Computer Science',
      institution: 'Chettinad Vidya Mandir',
      period: '2020 - 2022',
    },
  ];

  return (
    <section id="education" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Education</h2>
        <div className="space-y-6" ref={ref}>
          {education.map((edu, index) => (
            <div
              key={index}
              className={`bg-slate-800/50 rounded-xl p-8 border border-slate-700 hover:border-teal-500/50 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="bg-teal-500/10 p-2 rounded-lg mt-1">
                      <GraduationCap className="text-teal-400" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                      <p className="text-teal-400 font-medium mb-2">{edu.field}</p>
                      <p className="text-gray-300">{edu.institution}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Calendar size={16} />
                  <span>{edu.period}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
