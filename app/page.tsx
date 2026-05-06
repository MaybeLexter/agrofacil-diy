"use client";

import { useState, useMemo } from "react";
import { Sprout, Search, SlidersHorizontal, BookOpen, Users, Leaf } from "lucide-react";
import Header from "@/components/Header";
import ToolCard from "@/components/ToolCard";
import ToolModal from "@/components/ToolModal";
import { tools, Tool, Difficulty } from "@/lib/data";

const ALL_CATEGORIES = "Todas";
const DIFFICULTIES: (Difficulty | typeof ALL_CATEGORIES)[] = [
  ALL_CATEGORIES,
  "Fácil",
  "Médio",
  "Difícil",
];

const difficultyDotColors: Record<string, string> = {
  Fácil: "bg-forest-500",
  Médio: "bg-amber-500",
  Difícil: "bg-terra-500",
};

export default function HomePage() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    Difficulty | typeof ALL_CATEGORIES
  >(ALL_CATEGORIES);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDifficulty =
        selectedDifficulty === ALL_CATEGORIES ||
        tool.difficulty === selectedDifficulty;

      return matchesSearch && matchesDifficulty;
    });
  }, [searchQuery, selectedDifficulty]);

  return (
    <div className="min-h-screen bg-cream-100">
      <Header />

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-forest-900">
        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-forest-800/50 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 w-80 h-80 rounded-full bg-forest-700/30 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-terra-600/10 blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl">
            {/* Eyebrow tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-forest-800 border border-forest-700 mb-5">
              <Leaf className="w-3.5 h-3.5 text-terra-400" />
              <span className="text-xs font-semibold text-forest-200 tracking-wide">
                Conhecimento prático para o campo
              </span>
            </div>

            {/* Main headline */}
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-100 leading-tight mb-4"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Construa mais{" "}
              <span className="italic text-terra-400">gastando menos</span>
              <br className="hidden sm:block" /> na sua propriedade
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-forest-200 leading-relaxed mb-8 max-w-xl">
              Tutoriais simples e práticos para pequenos produtores rurais
              construírem ferramentas com materiais acessíveis e de baixo custo.
              Do canteiro à horta, você mesmo faz.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-forest-800 border border-forest-700">
                  <BookOpen className="w-4 h-4 text-terra-400" />
                </div>
                <div>
                  <div className="text-sm font-bold text-cream-100">10 Tutoriais</div>
                  <div className="text-xs text-forest-400">Passo a passo completo</div>
                </div>
              </div>
              <div className="w-px h-8 bg-forest-700 hidden sm:block" />
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-forest-800 border border-forest-700">
                  <Users className="w-4 h-4 text-terra-400" />
                </div>
                <div>
                  <div className="text-sm font-bold text-cream-100">Para todos</div>
                  <div className="text-xs text-forest-400">Do iniciante ao experiente</div>
                </div>
              </div>
              <div className="w-px h-8 bg-forest-700 hidden sm:block" />
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-forest-800 border border-forest-700">
                  <Sprout className="w-4 h-4 text-terra-400" />
                </div>
                <div>
                  <div className="text-sm font-bold text-cream-100">Sustentável</div>
                  <div className="text-xs text-forest-400">Materiais recicláveis</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12" id="tutoriais">

        {/* Search & Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-bark-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Buscar ferramenta ou técnica..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-cream-200 rounded-xl text-sm text-forest-900 placeholder-bark-400 focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent shadow-sm transition-shadow"
            />
          </div>

          {/* Difficulty filter */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <div className="flex items-center gap-1.5 text-bark-400 flex-shrink-0">
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-xs font-medium hidden sm:inline">Filtrar:</span>
            </div>
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDifficulty(d)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-all duration-150 ${
                  selectedDifficulty === d
                    ? "bg-forest-700 text-white border-forest-700 shadow"
                    : "bg-white text-bark-500 border-cream-200 hover:border-cream-300 hover:text-bark-700"
                }`}
              >
                {d !== ALL_CATEGORIES && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      selectedDifficulty === d
                        ? "bg-white"
                        : difficultyDotColors[d]
                    }`}
                  />
                )}
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-bark-500">
            {filteredTools.length === tools.length ? (
              <>
                Mostrando{" "}
                <span className="font-semibold text-forest-700">
                  {tools.length}
                </span>{" "}
                tutoriais
              </>
            ) : (
              <>
                <span className="font-semibold text-forest-700">
                  {filteredTools.length}
                </span>{" "}
                de {tools.length} tutoriais encontrados
              </>
            )}
          </p>
          {(searchQuery || selectedDifficulty !== ALL_CATEGORIES) && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedDifficulty(ALL_CATEGORIES);
              }}
              className="text-xs text-terra-600 hover:text-terra-700 font-medium underline underline-offset-2"
            >
              Limpar filtros
            </button>
          )}
        </div>

        {/* Tools grid */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredTools.map((tool, index) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                index={index}
                onSelect={setSelectedTool}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-cream-200 flex items-center justify-center mb-4">
              <Search className="w-7 h-7 text-bark-300" />
            </div>
            <h3
              className="text-lg font-bold text-forest-800 mb-2"
              style={{ fontFamily: "var(--font-playfair, serif)" }}
            >
              Nenhum tutorial encontrado
            </h3>
            <p className="text-sm text-bark-500 max-w-xs">
              Tente buscar por outro termo ou remova os filtros para ver todos
              os tutoriais disponíveis.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedDifficulty(ALL_CATEGORIES);
              }}
              className="mt-4 px-4 py-2 bg-forest-700 text-white text-sm font-semibold rounded-lg hover:bg-forest-800 transition-colors"
            >
              Ver todos os tutoriais
            </button>
          </div>
        )}
      </main>

      {/* ── About Section ── */}
      <section
        id="sobre"
        className="border-t border-cream-200 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
          <div className="flex flex-col sm:flex-row items-start gap-8">
            <div className="flex-1">
              <h2
                className="text-2xl sm:text-3xl font-bold text-forest-900 mb-3"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                Por que o{" "}
                <span className="italic text-terra-500">AgroFácil DIY</span>?
              </h2>
              <p className="text-bark-600 leading-relaxed mb-4 text-sm sm:text-base">
                Muitas tecnologias agrícolas eficientes estão ao alcance de
                qualquer produtor, mas o conhecimento de como construí-las
                permanece disperso ou inacessível. O AgroFácil DIY reúne
                tutoriais práticos, testados e validados, focados em quem
                trabalha com as próprias mãos.
              </p>
              <p className="text-bark-600 leading-relaxed text-sm sm:text-base">
                Cada tutorial usa materiais de baixo custo, muitas vezes
                recicláveis, e foi pensado para ser executado sem ferramentas
                especializadas. Acredite: você já tem tudo o que precisa para
                começar hoje.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:w-64 w-full">
              {[
                { icon: "🌱", label: "Materiais acessíveis e reciclados" },
                { icon: "📋", label: "Passo a passo claro e ilustrado" },
                { icon: "⏱️", label: "Projetos de 15 min a 3 horas" },
                { icon: "💰", label: "Custo próximo de zero" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 bg-cream-50 border border-cream-200 rounded-xl"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm font-medium text-forest-800">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-forest-950 text-forest-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sprout className="w-4 h-4 text-forest-400" />
              <span
                className="text-sm font-semibold text-cream-200"
                style={{ fontFamily: "var(--font-playfair, serif)" }}
              >
                AgroFácil DIY
              </span>
            </div>
            <p className="text-xs text-forest-500 text-center">
              Feito com carinho para quem planta o futuro com as próprias mãos.
            </p>
            <p className="text-xs text-forest-600">
              MVP v0.1 · {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>

      {/* ── Tool Detail Modal ── */}
      <ToolModal tool={selectedTool} onClose={() => setSelectedTool(null)} />
    </div>
  );
}
