import { Code2, Smartphone, Server, Database, Cloud, Blocks } from 'lucide-react';

const skillCategories = [
  {
    title: 'Mobile Development',
    icon: Smartphone,
    color: 'from-blue-500 to-cyan-500',
    skills: ['Flutter', 'Dart', 'iOS', 'Android', 'Firebase', 'Provider', 'Bloc', 'GetX']
  },
  {
    title: 'Frontend Development',
    icon: Code2,
    color: 'from-emerald-500 to-teal-500',
    skills: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Vite', 'Next.js']
  },
  {
    title: 'Backend Development',
    icon: Server,
    color: 'from-green-500 to-emerald-600',
    skills: ['Node.js', 'NestJS', 'Express', '.NET', 'C#', 'RESTful APIs', 'GraphQL', 'Microservices']
  },
  {
    title: 'Database & Storage',
    icon: Database,
    color: 'from-purple-500 to-pink-500',
    skills: ['PostgreSQL', 'MongoDB', 'Supabase', 'SQL Server', 'Redis', 'Prisma', 'Entity Framework']
  },
  {
    title: 'DevOps & Cloud',
    icon: Cloud,
    color: 'from-orange-500 to-red-500',
    skills: ['Docker', 'AWS', 'Azure', 'Git', 'CI/CD', 'Linux', 'Nginx', 'GitHub Actions']
  },
  {
    title: 'Architecture & Tools',
    icon: Blocks,
    color: 'from-indigo-500 to-purple-500',
    skills: ['Clean Architecture', 'SOLID', 'Design Patterns', 'Agile', 'TDD', 'Jest', 'Postman', 'Figma']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Technical Expertise
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mb-6"></div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive skill set covering the entire development lifecycle
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/20 hover:scale-105"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 bg-slate-700/50 text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
