import React, { useState } from 'react';
import { Grid3x3, List, X, Calendar, Tag } from 'lucide-react';
import { mockPortfolioData } from '../mock';
import { cn } from '../lib/utils';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

const ProjectsWindow = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(mockPortfolioData.projects.map(p => p.category))];
  const filteredProjects = selectedCategory === 'All' 
    ? mockPortfolioData.projects 
    : mockPortfolioData.projects.filter(p => p.category === selectedCategory);

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-52 border-r border-white/10 p-4" style={{ background: 'rgba(0, 0, 0, 0.2)' }}>
        <div className="space-y-1">
          <h3 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-4">Projects</h3>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all",
                selectedCategory === category
                  ? "bg-blue-600/90 text-white shadow-lg shadow-blue-600/30"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="h-12 border-b border-white/10 flex items-center justify-between px-5" style={{ background: 'rgba(0, 0, 0, 0.15)' }}>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 rounded-lg transition-all",
                viewMode === 'grid' ? "bg-white/15 text-white" : "text-white/60 hover:bg-white/10 hover:text-white"
              )}
            >
              <Grid3x3 className="w-4 h-4" strokeWidth={2} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                "p-2 rounded-lg transition-all",
                viewMode === 'list' ? "bg-white/15 text-white" : "text-white/60 hover:bg-white/10 hover:text-white"
              )}
            >
              <List className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
          <span className="text-sm text-white/60 font-medium">{filteredProjects.length} projects</span>
        </div>

        {/* Projects Grid/List */}
        <ScrollArea className="flex-1">
          <div className={cn(
            "p-4",
            viewMode === 'grid' ? "grid grid-cols-2 gap-4" : "space-y-2"
          )}>
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={cn(
                  "cursor-pointer transition-all duration-200",
                  viewMode === 'grid'
                    ? "aspect-square rounded-lg overflow-hidden hover:scale-105 hover:shadow-xl"
                    : "flex items-center gap-4 p-3 rounded-lg hover:bg-zinc-800/50"
                )}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className={cn(
                    "object-cover",
                    viewMode === 'grid' ? "w-full h-full" : "w-20 h-20 rounded-lg"
                  )}
                />
                {viewMode === 'list' && (
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-white">{project.name}</h4>
                    <p className="text-xs text-zinc-400 mt-1">{project.category}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Project Detail Panel */}
      {selectedProject && (
        <div className="w-96 bg-zinc-900/50 border-l border-zinc-700/50 flex flex-col">
          <div className="h-12 bg-zinc-900/30 border-b border-zinc-700/50 flex items-center justify-between px-4">
            <h3 className="text-sm font-semibold text-white">Details</h3>
            <button
              onClick={() => setSelectedProject(null)}
              className="p-1 hover:bg-zinc-800/50 rounded transition-colors"
            >
              <X className="w-4 h-4 text-zinc-400" />
            </button>
          </div>
          <ScrollArea className="flex-1 p-4">
            <img
              src={selectedProject.image}
              alt={selectedProject.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h2 className="text-xl font-bold text-white mb-2">{selectedProject.name}</h2>
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="secondary" className="bg-blue-600/20 text-blue-400 border-blue-600/30">
                {selectedProject.category}
              </Badge>
              <span className="text-xs text-zinc-500">{selectedProject.date}</span>
            </div>
            <p className="text-sm text-zinc-400 mb-4">{selectedProject.description}</p>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-semibold text-zinc-500 uppercase mb-2 flex items-center gap-2">
                  <Tag className="w-3 h-3" />
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs border-zinc-700 text-zinc-300">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-xs font-semibold text-zinc-500 uppercase mb-2">Highlights</h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-sm text-zinc-400 flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
};

export default ProjectsWindow;
