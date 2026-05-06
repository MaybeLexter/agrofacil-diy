"use client";

import { useEffect, useState, useCallback } from "react";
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
  X,
  Clock,
  Package,
  ListChecks,
  CheckSquare2,
  Square,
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

interface ToolModalProps {
  tool: Tool | null;
  onClose: () => void;
}

export default function ToolModal({ tool, onClose }: ToolModalProps) {
  const [checkedMaterials, setCheckedMaterials] = useState<
    Record<number, boolean>
  >({});
  const [activeStep, setActiveStep] = useState<number | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (tool) {
      document.body.classList.add("modal-open");
      setCheckedMaterials({});
      setActiveStep(null);
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => document.body.classList.remove("modal-open");
  }, [tool]);

  // Close on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const toggleMaterial = (index: number) => {
    setCheckedMaterials((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const checkedCount = Object.values(checkedMaterials).filter(Boolean).length;
  const totalMaterials = tool?.materials.length ?? 0;

  if (!tool) return null;

  const Icon = iconMap[tool.iconName] ?? Sprout;
  const diff = difficultyConfig[tool.difficulty];

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-forest-950/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none"
      >
        <div className="relative w-full sm:max-w-2xl max-h-[92dvh] sm:max-h-[88vh] bg-cream-50 rounded-t-3xl sm:rounded-2xl shadow-modal flex flex-col pointer-events-auto animate-slide-up overflow-hidden">
          {/* Drag handle (mobile) */}
          <div className="flex justify-center pt-3 pb-1 sm:hidden flex-shrink-0">
            <div className="w-10 h-1 rounded-full bg-bark-200" />
          </div>

          {/* Header */}
          <div className="flex-shrink-0 px-5 sm:px-7 pt-3 sm:pt-6 pb-4 border-b border-cream-200 bg-white">
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-forest-50 border border-forest-100">
                <Icon
                  className="w-6 h-6 sm:w-7 sm:h-7 text-forest-600"
                  strokeWidth={1.8}
                />
              </div>

              {/* Title & meta */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full border ${diff.color} ${diff.bg} ${diff.border}`}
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
                  <span className="inline-flex items-center gap-1 text-xs text-bark-400 font-medium">
                    <Clock className="w-3 h-3" />
                    {tool.estimatedTime}
                  </span>
                  <span className="text-xs text-bark-400 font-medium bg-cream-100 px-2 py-0.5 rounded-md border border-cream-200">
                    {tool.category}
                  </span>
                </div>
                <h2
                  id="modal-title"
                  className="text-lg sm:text-xl font-bold text-forest-900 leading-snug"
                  style={{ fontFamily: "var(--font-playfair, serif)" }}
                >
                  {tool.title}
                </h2>
              </div>

              {/* Close button */}
              <button
                onClick={onClose}
                className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-bark-400 hover:text-bark-600 hover:bg-cream-100 transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            <div className="px-5 sm:px-7 py-5 space-y-7">

              {/* ── Materials Section ── */}
              <section>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-terra-500" />
                    <h3 className="text-sm font-bold text-forest-900 uppercase tracking-wider">
                      Materiais Necessários
                    </h3>
                  </div>
                  {/* Progress pill */}
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${
                      checkedCount === totalMaterials && totalMaterials > 0
                        ? "bg-forest-100 text-forest-700 border border-forest-200"
                        : "bg-cream-100 text-bark-500 border border-cream-200"
                    }`}
                  >
                    {checkedCount}/{totalMaterials} reunidos
                  </span>
                </div>

                {/* Progress bar */}
                <div className="h-1.5 w-full bg-cream-200 rounded-full mb-4 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-forest-500 to-forest-400 rounded-full transition-all duration-500"
                    style={{
                      width: `${totalMaterials > 0 ? (checkedCount / totalMaterials) * 100 : 0}%`,
                    }}
                  />
                </div>

                <ul className="space-y-2">
                  {tool.materials.map((material, i) => (
                    <li key={i}>
                      <button
                        onClick={() => toggleMaterial(i)}
                        className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all duration-150 ${
                          checkedMaterials[i]
                            ? "bg-forest-50 border-forest-200"
                            : "bg-white border-cream-200 hover:border-cream-300 hover:bg-cream-50"
                        }`}
                        aria-pressed={!!checkedMaterials[i]}
                      >
                        <span className="flex-shrink-0 mt-0.5">
                          {checkedMaterials[i] ? (
                            <CheckSquare2 className="w-5 h-5 text-forest-500" />
                          ) : (
                            <Square className="w-5 h-5 text-bark-300" />
                          )}
                        </span>
                        <span
                          className={`text-sm leading-relaxed transition-colors ${
                            checkedMaterials[i]
                              ? "text-forest-700 line-through decoration-forest-300"
                              : "text-forest-900"
                          }`}
                        >
                          {material}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                {checkedCount === totalMaterials && totalMaterials > 0 && (
                  <div className="mt-3 flex items-center gap-2 p-3 bg-forest-50 border border-forest-200 rounded-xl">
                    <ListChecks className="w-4 h-4 text-forest-500 flex-shrink-0" />
                    <p className="text-sm font-medium text-forest-700">
                      Tudo reunido! Agora siga o passo a passo abaixo.
                    </p>
                  </div>
                )}
              </section>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-cream-200" />
                <span className="text-xs text-bark-300 font-medium uppercase tracking-widest">
                  Passo a Passo
                </span>
                <div className="flex-1 h-px bg-cream-200" />
              </div>

              {/* ── Steps Section ── */}
              <section>
                <ol className="space-y-3">
                  {tool.steps.map((step, i) => {
                    const isActive = activeStep === i;
                    return (
                      <li key={i}>
                        <button
                          onClick={() =>
                            setActiveStep((prev) => (prev === i ? null : i))
                          }
                          className={`w-full text-left rounded-xl border transition-all duration-200 overflow-hidden ${
                            isActive
                              ? "border-forest-300 bg-white shadow-sm"
                              : "border-cream-200 bg-white hover:border-cream-300"
                          }`}
                        >
                          {/* Step header */}
                          <div className="flex items-center gap-3 px-4 py-3.5">
                            {/* Step number */}
                            <div
                              className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-colors ${
                                isActive
                                  ? "bg-forest-700 text-white"
                                  : "bg-cream-100 text-bark-500 border border-cream-200"
                              }`}
                            >
                              {i + 1}
                            </div>
                            <span
                              className={`flex-1 text-sm font-semibold transition-colors ${
                                isActive ? "text-forest-800" : "text-forest-900"
                              }`}
                            >
                              {step.title}
                            </span>
                            <ChevronRight
                              className={`w-4 h-4 text-bark-300 flex-shrink-0 transition-transform duration-200 ${
                                isActive ? "rotate-90" : ""
                              }`}
                            />
                          </div>

                          {/* Expanded description */}
                          {isActive && (
                            <div className="px-4 pb-4 pt-0 border-t border-cream-100">
                              <p className="text-sm text-bark-600 leading-relaxed pt-3">
                                {step.description}
                              </p>
                            </div>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </section>

              {/* Bottom spacer */}
              <div className="h-2" />
            </div>
          </div>

          {/* Footer CTA */}
          <div className="flex-shrink-0 px-5 sm:px-7 py-4 border-t border-cream-200 bg-white">
            <button
              onClick={onClose}
              className="w-full py-3 px-6 bg-forest-800 hover:bg-forest-900 active:bg-forest-950 text-white text-sm font-semibold rounded-xl transition-colors duration-150"
            >
              Fechar Tutorial
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
