import { Code2, Wrench, Brain, Database, Cloud, Cpu } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const SkillBadge = ({ skill }: { skill: string }) => {
  const colorMap: { [key: string]: string } = {
    'Python': 'bg-yellow-500/10 text-yellow-300 border-yellow-500/30',
    'C': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    'Java': 'bg-orange-500/10 text-orange-300 border-orange-500/30',
    'SQL': 'bg-green-500/10 text-green-300 border-green-500/30',
    'JavaScript': 'bg-yellow-500/10 text-yellow-300 border-yellow-500/30',
    'React': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    'Angular': 'bg-red-500/10 text-red-300 border-red-500/30',
    'Node.js': 'bg-green-500/10 text-green-300 border-green-500/30',
    'Flask': 'bg-gray-500/10 text-gray-300 border-gray-500/30',
    'FastAPI': 'bg-green-500/10 text-green-300 border-green-500/30',
    'MySQL': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    'SQLite': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    'Oracle': 'bg-red-500/10 text-red-300 border-red-500/30',
    'SPDW': 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    'Docker': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    'Azure': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    'AWS': 'bg-orange-500/10 text-orange-300 border-orange-500/30',
    'Vercel': 'bg-black/30 text-gray-300 border-gray-500/30',
    'Git/GitHub': 'bg-gray-500/10 text-gray-300 border-gray-500/30',
    'Unix/Linux': 'bg-orange-500/10 text-orange-300 border-orange-500/30',
    'Postman': 'bg-orange-500/10 text-orange-300 border-orange-500/30',
    'Compiler Design': 'bg-purple-500/10 text-purple-300 border-purple-500/30',
    'DBMS': 'bg-green-500/10 text-green-300 border-green-500/30',
    'Data Structures & Algorithms': 'bg-purple-500/10 text-purple-300 border-purple-500/30',
    'Machine Learning': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    'Problem Solving': 'bg-green-500/10 text-green-300 border-green-500/30',
    'Analytical Thinking': 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    'Fast Learner': 'bg-teal-500/10 text-teal-300 border-teal-500/30',
  };

  const bgClass = colorMap[skill] || 'bg-slate-700/50 text-gray-300 border-slate-600';

  return (
    <span className={`px-3 py-1.5 text-sm rounded-lg border ${bgClass}`}>
      {skill}
    </span>
  );
};

const Skills = () => {
  const { ref, isVisible } = useScrollReveal();

  const skillCategories = [
    {
      title: 'Languages',
      icon: Code2,
      skills: ['Python', 'C', 'Java', 'SQL', 'JavaScript'],
    },
    {
      title: 'Frameworks & Libraries',
      icon: Cpu,
      skills: ['React', 'Angular', 'Node.js', 'Flask', 'FastAPI'],
    },
    {
      title: 'Databases',
      icon: Database,
      skills: ['MySQL', 'SQLite', 'Oracle', 'SPDW'],
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      skills: ['Docker', 'Azure', 'AWS', 'Vercel', 'Git/GitHub'],
    },
    {
      title: 'Tools & Platforms',
      icon: Wrench,
      skills: ['Unix/Linux', 'Postman', 'Compiler Design', 'DBMS'],
    },
    {
      title: 'Core Competencies',
      icon: Brain,
      skills: ['Data Structures & Algorithms', 'Machine Learning', 'Problem Solving', 'Analytical Thinking', 'Fast Learner'],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" ref={ref}>
          {skillCategories.map((category, idx) => (
            <div
              key={category.title}
              className={`bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-teal-500/50 transition-all duration-700 hover:shadow-lg hover:shadow-teal-500/10 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${idx * 100}ms` : '0ms',
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-teal-500/10 p-2 rounded-lg">
                  <category.icon className="text-teal-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
