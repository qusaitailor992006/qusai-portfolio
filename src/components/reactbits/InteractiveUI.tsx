import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderOpen } from 'lucide-react';
import { ProjectFolderItem } from '../../data/portfolioData';

/**
 * Architectural 3D-Flap Folder Card.
 * Quiet carbon surfaces, 1px hairline borders, zero colored glows or neon blobs.
 */
export const FolderCard: React.FC<{
  project: ProjectFolderItem;
  onInspect: (p: ProjectFolderItem) => void;
}> = ({ project, onInspect }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => onInspect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect(project);
        }
      }}
      className="relative cursor-pointer group pt-7 focus:outline-none"
    >
      {/* Folder Tab */}
      <div className="absolute top-0 left-0 w-36 h-7 rounded-t-lg border border-b-0 border-white/[0.08] bg-[#111114] px-3 flex items-center gap-2 transition-colors group-hover:border-white/[0.16]">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
        <span className="font-mono text-[11px] text-zinc-400">{project.name}</span>
      </div>

      {/* Main Folder Body */}
      <div className="relative h-56 rounded-xl rounded-tl-none border border-white/[0.08] bg-[#111114] p-5 flex flex-col justify-between transition-colors duration-200 group-hover:border-white/[0.16]">
        {/* Fanned Internal Architecture Spec Cards */}
        <div className="relative h-24">
          {project.cards.map((c, idx) => {
            const xOffset = (idx - 1) * (open ? 12 : 3);
            const yOffset = open ? -20 - idx * 4 : idx * 2;
            const rot = (idx - 1) * (open ? 3 : 0.8);
            return (
              <motion.div
                key={c.title}
                animate={{ x: xOffset, y: yOffset, rotate: rot }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-1 rounded-lg border border-white/[0.08] bg-[#18181c] p-3"
                style={{ zIndex: 10 + idx }}
              >
                <div className="font-mono text-[11px] font-medium text-zinc-200">{c.title}</div>
                <p className="text-xs text-zinc-400 line-clamp-2 mt-1 leading-relaxed">{c.summary}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Front Glass Flap */}
        <div
          className="relative z-30 rounded-lg bg-[#16161a]/95 backdrop-blur-md border border-white/[0.09] p-4 transition-transform duration-200"
          style={{
            transform: open ? 'perspective(700px) rotateX(-8deg) translateY(4px)' : 'none',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-zinc-400 flex-shrink-0" strokeWidth={1.5} />
                <h3 className="font-display font-medium text-base text-zinc-50 tracking-tight">
                  {project.name}
                </h3>
              </div>
              <p className="text-xs text-zinc-400 mt-1 line-clamp-1">{project.subtitle}</p>
            </div>
            <ArrowUpRight
              className="w-4 h-4 text-zinc-500 group-hover:text-zinc-100 transition-colors flex-shrink-0 mt-0.5"
              strokeWidth={1.5}
            />
          </div>

          <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono tabular-nums">
            <span className="text-zinc-300">{project.badge}</span>
            <span className="text-sky-400">Inspect</span>
          </div>
        </div>
      </div>
    </div>
  );
};
