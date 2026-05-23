import React, { useState } from 'react';
import { PROJECTS } from '../data';
import { ProjectItem } from '../types';
import { ExternalLink, Check, MapPin, Building2, Eye } from 'lucide-react';

export default function ProjectGallery() {
  const [activeTab, setActiveTab] = useState<'All' | 'Commercial' | 'Industrial' | 'Specialty'>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories: Array<'All' | 'Commercial' | 'Industrial' | 'Specialty'> = ['All', 'Commercial', 'Industrial', 'Specialty'];

  const filteredProjects = activeTab === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.sector === activeTab);

  return (
    <div className="space-y-8">
      {/* Category selector */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              activeTab === cat
                ? 'bg-orange-accent text-white shadow-md'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/60'
            }`}
            id={`gallery-tab-${cat.toLowerCase()}`}
          >
            {cat} Projects
          </button>
        ))}
      </div>

      {/* Grid items */}
      <div 
        className="projects-grid gallery-grid project-cards-container" 
        style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '20px', margin: '0', listStyle: 'none' }}
      >
        {filteredProjects.map((proj) => (
          <div 
            key={proj.id}
            className="project-card gallery-card project-item group border border-slate-100 flex flex-col justify-between transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{ margin: '0', padding: '0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', background: 'white', width: '100%' }}
          >
            {/* Image layer */}
            <div className="relative overflow-hidden bg-slate-100 shrink-0">
              <img 
                src={proj.title === "Lake Country Winery Processing Facility" ? "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800" : proj.image} 
                alt={proj.title}
                referrerPolicy="no-referrer"
                className="group-hover:scale-105 transition-transform duration-500"
                style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block', margin: '0', padding: '0' }}
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-slate-900/70 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur-xs">
                {proj.sector}
              </div>
              
              {/* Overlay with trigger view */}
              <div className="absolute inset-0 bg-navy-deep/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button
                  onClick={() => setSelectedProject(proj)}
                  className="p-3 bg-white rounded-full text-navy-deep hover:bg-orange-accent hover:text-white transition-colors duration-200 shadow shadow-slate-900/20 cursor-pointer"
                  title="View detailed statistics"
                  id={`view-proj-detail-${proj.id}`}
                >
                  <Eye className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Bottom info label */}
            <div 
              className="project-card-body gallery-card-body project-info flex-1 flex flex-col justify-between space-y-3.5"
              style={{ padding: '16px', margin: '0', background: 'white' }}
            >
              <div>
                <p className="flex items-center gap-1 text-[11px] text-orange-accent font-semibold tracking-wider uppercase">
                  <MapPin className="w-3 h-3" />
                  {proj.location}
                </p>
                <h4 className="text-base font-bold text-slate-800 leading-snug mt-1 group-hover:text-orange-accent transition-colors">
                  {proj.title}
                </h4>
              </div>
              <p className="text-xs text-slate-500 font-medium leading-relaxed font-inter line-clamp-2">
                {proj.stats}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Popup Detail */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setSelectedProject(null)}
          />
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-10 p-6 space-y-4">
            <h3 className="text-xl font-bold text-slate-900">{selectedProject.title} Specs</h3>
            <img 
              src={selectedProject.image} 
              alt={selectedProject.title}
              referrerPolicy="no-referrer"
              className="w-full h-44 object-cover rounded-xl"
            />
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-500">Service Sector:</span>
                <span className="font-semibold text-orange-accent">{selectedProject.sector}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-slate-500">Facility Location:</span>
                <span className="font-semibold text-slate-800">{selectedProject.location}</span>
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 block">Mechanical Installation Details:</span>
                <p className="text-xs bg-slate-50 p-2.5 rounded border text-slate-700 leading-relaxed font-inter">
                  {selectedProject.stats}. Includes automated digital Direct Digital Control systems (DDC), custom carbon tracking telemetry, air change ratios complying with BC standards, and high coefficient cooling.
                </p>
              </div>
            </div>
            <div className="flex justify-end pt-3">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2 bg-navy-deep hover:bg-slate-800 text-white text-xs font-semibold rounded-lg cursor-pointer transition-colors"
                id="close-gallery-project-modal"
              >
                Close Spec Panel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
