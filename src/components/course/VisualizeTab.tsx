'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { Course } from '../../types';

interface VisualizeTabProps {
  course: Course;
}

export function VisualizeTab({ course }: VisualizeTabProps) {
  const { visualization } = course;
  const [selectedId, setSelectedId] = useState<string>(visualization.nodes[0]?.id ?? '');
  const selectedNode =
    visualization.nodes.find((node) => node.id === selectedId) ?? visualization.nodes[0];

  return (
    <div className="space-y-10">
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Interactive Diagram</span>
        </div>
        <h3 className="mt-3 font-display text-3xl font-light text-white sm:text-4xl">
          {visualization.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#AAA6B0]">{visualization.subtitle}</p>
      </div>

      {/* Interactive Node Flow */}
      <div className="veliam-glass overflow-hidden p-6 sm:p-10">
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-4 md:gap-3">
          {visualization.nodes.map((node, index) => {
            const isSelected = node.id === selectedNode?.id;
            return (
              <div key={node.id} className="relative flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`group flex h-full w-full flex-col justify-between border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-[#C6B16F] bg-[#21172F]/80 shadow-[0_0_40px_rgba(198,177,111,0.12)]'
                      : 'border-white/10 bg-[#0A080F]/75 hover:border-[#C6B16F]/40 hover:bg-[#140E1D]/70'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] tracking-[0.2em] ${
                        isSelected ? 'text-[#C6B16F]' : 'text-[#6F6B76]'
                      }`}
                    >
                      {node.shortCode}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? 'bg-[#C6B16F]' : 'bg-white/15 group-hover:bg-[#C6B16F]/50'
                      }`}
                    />
                  </div>
                  <p className="mt-6 font-display text-xl font-light text-white">{node.label}</p>
                </button>

                {index < visualization.nodes.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden h-4 w-4 shrink-0 text-[#C6B16F]/50 md:block"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Node Inspector */}
        {selectedNode && (
          <div className="mt-8 border-t border-[#C6B16F]/20 pt-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
                  Stage {selectedNode.shortCode} — Selected Component
                </p>
                <h4 className="mt-2 font-display text-3xl font-light text-white">
                  {selectedNode.label}
                </h4>
                <p className="mt-3 text-[15px] leading-relaxed text-[#D2CFD7]">
                  {selectedNode.summary}
                </p>
                {selectedNode.equationOrRule && (
                  <div className="mt-5 inline-block border-l-2 border-[#C6B16F]/60 bg-[#08080A]/80 px-4 py-3 font-mono text-sm text-[#DDD0A0]">
                    {selectedNode.equationOrRule}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-8">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#AAA6B0]">
                  Key Mechanics
                </p>
                <ul className="mt-4 space-y-3">
                  {selectedNode.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#D2CFD7]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C6B16F]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
