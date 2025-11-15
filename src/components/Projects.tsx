import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-featured e-commerce application with real-time inventory management, payment processing, and admin dashboard.',
    tags: ['React', 'NestJS', 'PostgreSQL', 'Stripe', 'Docker'],
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    demo: '#',
    gradient: 'from-blue-600 to-cyan-600'
  },
  {
    title: 'Mobile Fitness Tracker',
    description: 'Cross-platform fitness app with workout tracking, nutrition logging, and social features for sharing progress.',
    tags: ['Flutter', 'Firebase', 'Node.js', 'MongoDB', 'REST API'],
    image: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    demo: '#',
    gradient: 'from-emerald-600 to-teal-600'
  },
  {
    title: 'Project Management System',
    description: 'Enterprise-grade project management tool with team collaboration, task tracking, and advanced reporting.',
    tags: ['.NET', 'React', 'SQL Server', 'SignalR', 'Azure'],
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    demo: '#',
    gradient: 'from-purple-600 to-pink-600'
  },
  {
    title: 'Real-Time Chat Application',
    description: 'Scalable messaging platform with end-to-end encryption, group chats, file sharing, and video calls.',
    tags: ['React', 'Node.js', 'WebSocket', 'Redis', 'Supabase'],
    image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    demo: '#',
    gradient: 'from-orange-600 to-red-600'
  },
  {
    title: 'Food Delivery App',
    description: 'Complete food ordering system with real-time tracking, payment integration, and restaurant management.',
    tags: ['Flutter', 'NestJS', 'PostgreSQL', 'Google Maps', 'Stripe'],
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    demo: '#',
    gradient: 'from-green-600 to-emerald-600'
  },
  {
    title: 'Learning Management System',
    description: 'Educational platform with course management, video streaming, quizzes, and student progress analytics.',
    tags: ['React', '.NET', 'SQL Server', 'AWS S3', 'TypeScript'],
    image: 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    demo: '#',
    gradient: 'from-indigo-600 to-blue-600'
  },
  {
    title: 'GPS Tracking & Fleet Monitoring System',
    description: 'A complete, real-time GPS tracking and trip management system featuring live location streaming, routes, polylines, geofencing, trip history playback, device status logic, and integration with the Traccar API. Includes custom Google Map widgets, trip reporting, and document management.',
    tags: [
  "Flutter",
  "GetX",
  "Live Tracking",
  "Geofence",
  "Trip History",
  "Navigation",
  "Logistics",
  "Traccar API"
]
,
    image: 'https://t4.ftcdn.net/jpg/09/49/89/13/360_F_949891383_PdZuYPt3jkjeK4s3GIr7RZxXmoQpFMq0.jpg',
    github: '#',
    demo: '#',
    gradient: 'from-indigo-600 to-gray-600'
  },
  
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mb-6"></div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Transforming ideas into scalable, production-ready applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/20 hover:scale-105"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-60 group-hover:opacity-40 transition-opacity duration-300`}></div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-slate-400 mb-4 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-lg text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors duration-200 text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
