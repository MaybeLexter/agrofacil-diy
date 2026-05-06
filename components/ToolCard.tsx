"use client";

import {
  Droplets,
  Leaf,
  Thermometer,
  Sprout,
  Bug,
  CloudRain,
  Layers,
  Wind,
  Ruler,
  Volume2,
  Clock,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { Tool, difficultyConfig } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  Droplets,
  Leaf,
  Thermometer,
  Sprout,
  Bug,
  CloudRain,
  Layers,
  Wind,
  Ruler,
  Volume2,
};

interface ToolCardProps {
  tool: Tool;
  index: number;
  onSelect: (tool: Tool) => void;
}

export default function ToolCard({ tool, index, onSelect }: ToolCardProps) {
  const Icon = iconMap[tool.iconName] ?? Sprout;
  const diff = difficultyConfig[tool.difficulty];

  return (
    <article
      className="group relative flex flex-col bg-white rounded-2xl border border-cream-200 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden"
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={() => onSelect(tool)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onSelect(tool)}
      aria-label={`Ver tutorial: ${tool.title}`}
    >
      {/* Top accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-forest-600 to-forest-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Icon + category */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-forest-50 border border-forest-100 group-hover:bg-forest-100 group-hover:border-forest-200 transition-colors duration-200">
            <Icon className="w-6 h-6 text-forest-600" strokeWidth={1.8} />
          </div>
          <span className="text-[10px] font-semibold text-bark-400 uppercase tracking-widest bg-cream-100 px-2 py-1 rounded-md border border-cream-200">
            {tool.category}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-base sm:text-[17px] font-bold text-forest-900 mb-2 leading-snug group-hover:text-forest-700 transition-colors"
          style={{ fontFamily: "var(--font-playfair, serif)" }}
        >
          {tool.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-bark-500 leading-relaxed flex-1 mb-4">
          {tool.shortDescription}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-2 mb-4">
          {/* Difficulty badge */}
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${diff.color} ${diff.bg} ${diff.border}`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                tool.difficulty === "Fácil"
                  ? "bg-forest-500"
                  : tool.difficulty === "Médio"
                  ? "bg-amber-500"
                  : "bg-terra-500"
              }`}
            />
            {diff.label}
          </span>

          {/* Time */}
          <span className="inline-flex items-center gap-1 text-xs text-bark-400 font-medium">
            <Clock className="w-3 h-3" />
            {tool.estimatedTime}
          </span>
        </div>

        {/* CTA button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(tool);
          }}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-forest-700 hover:bg-forest-800 active:bg-forest-900 text-white text-sm font-semibold rounded-xl transition-colors duration-150 group/btn"
        >
          Ver Tutorial
          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </article>
  );
}
