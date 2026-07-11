/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, MapPin, User, ChevronRight, RefreshCw, Sparkles, Building } from 'lucide-react';
import { Project } from '../types';

interface ProjectsPageProps {
  projects: Project[];
  onNavigate: (page: string, extra?: any) => void;
}

export default function Projects({ projects, onNavigate }: ProjectsPageProps) {
  // Track toggle states of "Before / After" images for each project ID
  const [showAfterMap, setShowAfterMap] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    projects.forEach((p) => {
      initial[p.id] = true; // Default to after image
    });
    return initial;
  });

  const toggleBeforeAfter = (projectId: string) => {
    setShowAfterMap((prev) => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-12 animate-fade-in" id="projects-page">
      {/* 1. Header */}
      <div className="flex flex-col gap-2 max-w-xl" id="projects-header">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600 font-display">Proven Execution</span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
          Our Completed Installations
        </h1>
        <p className="font-sans text-xs text-slate-500 leading-relaxed">
          Take a look at how we retrofit leaky, vibrating wooden and cheap aluminum windows with premium architectural uPVC double-glazing systems. Use the "Before & After" toggle on each card to see the transformation!
        </p>
      </div>

      {/* 2. Projects Grid */}
      <div className="flex flex-col gap-16" id="projects-list-container">
        {projects.map((proj, index) => {
          const isShowingAfter = showAfterMap[proj.id] !== false;
          const hasBefore = !!proj.beforeImageUrl;
          const currentImage = (isShowingAfter || !hasBefore) ? proj.afterImageUrl : proj.beforeImageUrl;

          return (
            <div
              key={proj.id}
              className={`flex flex-col lg:flex-row items-stretch gap-8 bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 p-6 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
              id={`project-row-${proj.id}`}
            >
              {/* Media Segment with Before/After Slider toggle */}
              <div className="lg:w-1/2 relative aspect-video sm:aspect-[16/10] lg:aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shrink-0 shadow-inner border border-slate-200/50">
                <img
                  src={currentImage}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-all duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Tag overlay */}
                <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white font-sans text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 z-10 shadow-md">
                  <Building className="w-3 h-3 text-blue-400" /> {proj.projectType} Project
                </span>

                {/* Before/After Toggle Pill */}
                {hasBefore && (
                  <button
                    onClick={() => toggleBeforeAfter(proj.id)}
                    className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-sans text-[10px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-lg shadow-blue-500/25 transition-all z-10 cursor-pointer border border-blue-400/20"
                  >
                    <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
                    Viewing: <span className="underline font-extrabold uppercase">{isShowingAfter ? 'After' : 'Before'}</span>
                  </button>
                )}

                {/* Image State indicator overlay */}
                <div className="absolute bottom-4 left-4 pointer-events-none select-none z-10">
                  <span className={`px-2.5 py-1 text-[9px] font-bold uppercase rounded-md text-white ${
                    isShowingAfter ? 'bg-emerald-600/90' : 'bg-amber-600/90'
                  }`}>
                    {isShowingAfter ? 'After Retrofit' : 'Old Wooden Frame'}
                  </span>
                </div>
              </div>

              {/* Text / Details Segment */}
              <div className="lg:w-1/2 flex flex-col justify-between p-2">
                <div className="flex flex-col gap-4">
                  {/* Title & Metadata row */}
                  <div className="flex flex-col gap-1">
                    <h2 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">
                      {proj.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs font-sans text-slate-500 mt-1">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-600" /> {proj.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" /> Finished: {proj.completionDate}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Client and stats card */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/50 grid grid-cols-2 gap-4 text-xs font-sans mt-2">
                    <div>
                      <span className="text-slate-400 block font-medium">Client Reference:</span>
                      <span className="text-slate-700 font-bold flex items-center gap-1 mt-0.5">
                        <User className="w-3.5 h-3.5 text-blue-500" /> {proj.clientName}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-medium">Installation Level:</span>
                      <span className="text-emerald-600 font-extrabold flex items-center gap-1 mt-0.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" /> 100% Weatherproofed
                      </span>
                    </div>
                  </div>
                </div>

                {/* Call to action */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4 mt-6 lg:mt-0">
                  <span className="font-mono text-[10px] text-slate-400">
                    Project Reference: LA-{proj.id.toUpperCase()}
                  </span>
                  <button
                    onClick={() => onNavigate('quote', { selectedProduct: proj.title })}
                    className="inline-flex items-center gap-1 font-sans font-bold text-xs text-blue-600 hover:text-blue-800 transition-colors cursor-pointer group"
                  >
                    Discuss Similar Project <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
