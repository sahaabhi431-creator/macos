import React from 'react';
import { mockPortfolioData } from '../mock';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Briefcase, GraduationCap, Code, Server, Shield, Wrench } from 'lucide-react';

const ResumeWindow = () => {
  const { personal, experience, education, skills } = mockPortfolioData;

  const skillCategories = [
    { title: 'Languages', icon: Code, items: skills.languages, color: 'text-blue-400' },
    { title: 'Frameworks', icon: Server, items: skills.frameworks, color: 'text-green-400' },
    { title: 'Databases & Messaging', icon: Server, items: skills.databases, color: 'text-purple-400' },
    { title: 'DevOps & Cloud', icon: Wrench, items: skills.devops, color: 'text-orange-400' },
    { title: 'Security', icon: Shield, items: skills.security, color: 'text-red-400' },
    { title: 'Testing & Observability', icon: Code, items: skills.testing, color: 'text-cyan-400' },
  ];

  return (
    <ScrollArea className="h-full">
      <div className="max-w-4xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">{personal.name}</h1>
          <p className="text-xl text-blue-400 mb-4">{personal.title}</p>
          <p className="text-zinc-400 leading-relaxed">{personal.bio}</p>
        </div>

        {/* Experience */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-blue-400" />
            Experience
          </h2>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id} className="bg-zinc-900/50 border border-zinc-700/50 rounded-lg p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{exp.title}</h3>
                    <p className="text-blue-400">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-zinc-500">{exp.period}</span>
                    {exp.current && (
                      <Badge className="ml-2 bg-green-600/20 text-green-400 border-green-600/30">Current</Badge>
                    )}
                  </div>
                </div>
                <ul className="space-y-2">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="text-sm text-zinc-400 flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Code className="w-6 h-6 text-blue-400" />
            Technical Skills
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {skillCategories.map((category, idx) => (
              <div key={idx} className="bg-zinc-900/50 border border-zinc-700/50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <category.icon className={`w-4 h-4 ${category.color}`} />
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, itemIdx) => (
                    <Badge 
                      key={itemIdx} 
                      variant="outline" 
                      className="text-xs border-zinc-700 text-zinc-300 bg-zinc-800/30"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-blue-400" />
            Education
          </h2>
          <div className="bg-zinc-900/50 border border-zinc-700/50 rounded-lg p-5">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-lg font-semibold text-white">{education.degree}</h3>
                <p className="text-blue-400">{education.institution}</p>
              </div>
              <span className="text-sm text-zinc-500">{education.period}</span>
            </div>
            <p className="text-sm text-zinc-400">{education.focus}</p>
          </div>
        </section>
      </div>
    </ScrollArea>
  );
};

export default ResumeWindow;
