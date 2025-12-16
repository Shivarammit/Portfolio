import { ExternalLink, Github } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const TechBadge = ({ tech }: { tech: string }) => {
  const colorMap: { [key: string]: string } = {
    'Angular': 'bg-red-500/10 text-red-300 border-red-500/30',
    'Flask': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    'SQLite': 'bg-green-500/10 text-green-300 border-green-500/30',
    'Python': 'bg-yellow-500/10 text-yellow-300 border-yellow-500/30',
    'CNN-LSTM': 'bg-purple-500/10 text-purple-300 border-purple-500/30',
    'TensorFlow/PyTorch': 'bg-orange-500/10 text-orange-300 border-orange-500/30',
    'KITTI Dataset': 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    'Java (Tomcat)': 'bg-orange-500/10 text-orange-300 border-orange-500/30',
    'MySQL': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    'HTML/CSS': 'bg-orange-500/10 text-orange-300 border-orange-500/30',
    'JavaScript': 'bg-yellow-500/10 text-yellow-300 border-yellow-500/30',
    'Qiskit': 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    'Quantum Cryptography': 'bg-purple-500/10 text-purple-300 border-purple-500/30',
    'Statistical Analysis': 'bg-green-500/10 text-green-300 border-green-500/30',
    'PHP': 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
    'Data Warehouse': 'bg-teal-500/10 text-teal-300 border-teal-500/30',
  };

  const bgClass = colorMap[tech] || 'bg-slate-700/50 text-gray-300 border-slate-600';

  return (
    <span className={`px-3 py-1 text-xs rounded-lg border ${bgClass}`}>
      {tech}
    </span>
  );
};

const Projects = () => {
  const { ref, isVisible } = useScrollReveal();

  const projects = [
    {
      title: 'Operational Excellence Dashboard',
      year: '2025',
      description: 'Full-stack internal controls monitoring dashboard with automated data ingestion and real-time threshold breach detection.',
      problem: 'Need for real-time monitoring of operational controls and risk visibility across multiple data sources.',
      solution: 'Built automated data ingestion pipeline from Data Warehouse to SQLite, enabling real-time breach detection and faster data-driven decision-making.',
      techStack: ['Angular', 'Flask', 'SQLite', 'Data Warehouse'],
      github: 'https://github.com/Shivarammit',
    },
    {
      title: 'Secure BB84 Quantum Key Distribution with DecoyStates',
      year: '2025',
      description: 'Simulated BB84 Quantum Key Distribution protocol using Python and Qiskit to demonstrate secure key exchange and quantum cryptography principles.',
      problem: 'Traditional key distribution methods are vulnerable to interception; quantum cryptography offers theoretically unbreakable security.',
      solution: 'Implemented sender-receiver communication with basis selection and key sifting logic, demonstrating eavesdropping detection through statistical analysis of error rates and key mismatches.',
      techStack: ['Python', 'Qiskit', 'Quantum Cryptography', 'Statistical Analysis'],
      github: 'https://github.com/Shivarammit',
    },
    {
      title: 'Efficient Dual-Stream CNN-LSTM Model for Visual Odometry',
      year: '2025',
      description: 'Research project developing a dual-stream CNN-LSTM model for autonomous vehicle localization using stereo imagery.',
      problem: 'Autonomous vehicles need reliable localization when GPS signals are unavailable or unreliable.',
      solution: 'Developed deep learning-based motion prediction pipeline using KITTI dataset, enabling stable pose estimation during GPS-loss scenarios for robotic systems.',
      techStack: ['Python', 'CNN-LSTM', 'TensorFlow/PyTorch', 'KITTI Dataset'],
      github: 'https://github.com/Shivarammit',
    },
    {
      title: 'Customer Satisfaction Survey System',
      year: '2024',
      description: 'Online feedback collection platform for Gulf Petrochemical & Services Trading LLC, Muscat with automated reporting to management.',
      problem: 'Manual survey collection was inefficient and lacked real-time insights for management decision-making.',
      solution: 'Designed and implemented responsive survey application with PHP backend and MySQL database, enabling automatic report generation and delivery to stakeholders.',
      techStack: ['HTML/CSS', 'PHP', 'MySQL', 'JavaScript'],
      github: 'https://github.com/Shivarammit',
    },
    {
      title: 'ProHub',
      year: '2024',
      description: 'GitHub-style web application for repository management with version control capabilities.',
      problem: 'Need for collaborative repository management system with secure user authentication and file versioning.',
      solution: 'Built full-stack web app using Java backend with MySQL database, supporting user login, repository creation, file uploads, and version tracking with clean HTML/CSS frontend.',
      techStack: ['Java (Tomcat)', 'MySQL', 'HTML/CSS', 'JavaScript'],
      github: 'https://github.com/Shivarammit',
    },
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Projects</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" ref={ref}>
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-slate-800/50 rounded-xl p-8 border border-slate-700 hover:border-teal-500/50 transition-all duration-700 hover:shadow-lg hover:shadow-teal-500/10 flex flex-col ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                <span className="text-sm text-gray-400 bg-slate-700/50 px-3 py-1 rounded-full flex-shrink-0 ml-4">
                  {project.year}
                </span>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-teal-400 mb-2">Problem</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{project.problem}</p>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-teal-400 mb-2">Solution</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{project.solution}</p>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <TechBadge key={tech} tech={tech} />
                  ))}
                </div>
              </div>

              <div className="mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors font-medium text-sm"
                >
                  <Github size={16} />
                  View on GitHub
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
