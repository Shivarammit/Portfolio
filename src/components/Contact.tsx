import { Mail, Linkedin, Github, Phone } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Contact = () => {
  const { ref, isVisible } = useScrollReveal();

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'shivaramcvm@yahoo.in',
      href: 'mailto:shivaraamcvm@yahoo.in',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9345901750',
      href: 'tel:+919345901750',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/shivaram-m',
      href: 'https://www.linkedin.com/in/shivaram-m-57a12b292/',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/Shivarammit',
      href: 'https://github.com/Shivarammit',
    },
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
          Get In Touch
        </h2>
        <p className="text-gray-300 text-center mb-12 text-lg max-w-2xl mx-auto">
          I'm currently open to new opportunities and collaborations.
          Feel free to reach out if you'd like to discuss software engineering, projects, or potential roles.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" ref={ref}>
          {contactInfo.map((contact, index) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-teal-500/50 transition-all duration-700 hover:shadow-lg hover:shadow-teal-500/10 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
            >
              <div className="flex items-center gap-4">
                <div className="bg-teal-500/10 p-3 rounded-lg group-hover:bg-teal-500/20 transition-colors">
                  <contact.icon className="text-teal-400" size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">{contact.label}</p>
                  <p className="text-white font-medium group-hover:text-teal-400 transition-colors">
                    {contact.value}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
