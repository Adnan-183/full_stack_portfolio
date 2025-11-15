import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    title: 'Senior Full-Stack Developer',
    company: 'Tech Solutions Inc.',
    period: '2022 - Present',
    description: 'Leading development of enterprise applications using React, NestJS, and Flutter. Architecting scalable microservices and mentoring junior developers.',
    technologies: ['React', 'NestJS', 'Flutter', 'PostgreSQL', 'Docker', 'AWS'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Full-Stack Developer',
    company: 'Digital Innovations Ltd.',
    period: '2020 - 2022',
    description: 'Developed cross-platform mobile and web applications. Implemented RESTful APIs and integrated third-party services for various client projects.',
    technologies: ['Flutter', 'Node.js', '.NET', 'MongoDB', 'Firebase'],
    color: 'from-emerald-500 to-teal-500'
  },
  {
    title: 'Mobile App Developer',
    company: 'AppCraft Studios',
    period: '2019 - 2020',
    description: 'Specialized in Flutter development, creating beautiful and performant mobile applications for iOS and Android platforms.',
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'Provider'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Junior Developer',
    company: 'StartUp Hub',
    period: '2018 - 2019',
    description: 'Started career in full-stack development, contributing to various projects and learning modern development practices.',
    technologies: ['JavaScript', 'React', 'Node.js', 'MySQL', 'Git'],
    color: 'from-orange-500 to-red-500'
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Professional Journey
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mb-6"></div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Building innovative solutions and growing expertise over the years
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 via-emerald-500 to-purple-500"></div>

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto md:text-left'
              } md:w-1/2`}
            >
              <div className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/20 ml-8 md:ml-0">
                <div className={`absolute left-0 md:left-auto ${index % 2 === 0 ? 'md:right-0 md:-mr-4' : 'md:-ml-4'} top-6 w-8 h-8 rounded-full bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-lg -ml-12 md:ml-0`}>
                  <Briefcase className="w-4 h-4 text-white" />
                </div>

                <div
  className={`flex items-center gap-2 text-slate-400 text-sm mb-3 
  ${index % 2 === 1 ? "md:justify-end" : "md:justify-start"}`}
>
  <Calendar className="w-4 h-4" />
  <span>{exp.period}</span>
</div>


                <h3 className="text-2xl font-bold text-white mb-2">
                  {exp.title}
                </h3>

                <p className={`text-lg font-medium mb-4 bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                  {exp.company}
                </p>

                <p className="text-slate-400 leading-relaxed mb-4">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-lg text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
