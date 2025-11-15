import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-slate-950 to-emerald-900/20"></div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-500 bg-clip-text text-transparent">
            Muhammad Adnan
          </h1>
          <div className="h-1 w-32 mx-auto bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full mb-8"></div>
        </div>

        <p className="text-2xl md:text-4xl text-slate-300 font-light mb-6">
          Full-Stack Developer
        </p>

        <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
          Crafting seamless digital experiences across mobile and web platforms.
          Specialized in <span className="text-blue-400 font-medium">Flutter</span>, <span className="text-emerald-400 font-medium">React</span>, <span className="text-green-400 font-medium">Node.js</span>, <span className="text-purple-400 font-medium">NestJS</span>, and <span className="text-indigo-400 font-medium">.NET</span>
        </p>

        <div className="flex gap-6 justify-center mb-16">
          <a
            href="https://github.com/Dani-183"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50"
          >
            <Github className="w-6 h-6 text-slate-300" />
          </a>
          <a
            href="https://www.linkedin.com/in/adnan-mobdev/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50"
          >
            <Linkedin className="w-6 h-6 text-slate-300" />
          </a>
          <a
            href="mailto:adnanmoeen183@gmail.com"
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-emerald-500/50"
          >
            <Mail className="w-6 h-6 text-slate-300" />
          </a>
        </div>

        <a
          href="#skills"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105"
        >
          Explore My Work
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-slate-600 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
