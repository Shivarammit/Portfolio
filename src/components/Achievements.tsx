import { Award, Trophy, Code } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Achievements = () => {
  const { ref, isVisible } = useScrollReveal();

  const achievements = [
    {
      title: 'Notable Participant',
      event: 'FOSSEE Mapathon',
      organization: 'IIT Bombay',
      icon: Award,
    },
    {
      title: 'Winners',
      event: 'TechQuiz 2023',
      organization: 'Technical Competition',
      icon: Trophy,
    },
    {
      title: '100+ Problems Solved',
      event: 'Leetcode and Hackerrank',
      organization: 'Competitive Programming',
      icon: Code,
    },
  ];

  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Achievements
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" ref={ref}>
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-teal-500/50 transition-all duration-700 hover:shadow-lg hover:shadow-teal-500/10 text-center ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              <div className="inline-flex items-center justify-center bg-teal-500/10 p-4 rounded-full mb-4">
                <achievement.icon className="text-teal-400" size={32} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{achievement.title}</h3>
              <p className="text-teal-400 font-medium mb-1">{achievement.event}</p>
              <p className="text-gray-400 text-sm">{achievement.organization}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
