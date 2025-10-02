import Link from "next/link";
import { PC } from "./types";
import pcsData from "../data/pcs.json";

export default function Home() {
  const pcs: PC[] = pcsData;

  return (
    <div className="min-h-screen bg-zinc-950 relative overflow-hidden">
      {/* Artistic Background Elements */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-96 h-96 bg-zinc-800 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-zinc-800 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      <div className="relative z-10">
        {/* Minimalist Header */}
        <header className="border-b border-zinc-800 backdrop-blur-sm bg-zinc-950/80">
          <div className="max-w-7xl mx-auto px-8 py-12">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-0.5 bg-white"></div>
              <span className="text-zinc-500 text-sm font-light tracking-widest uppercase">Collection</span>
            </div>
            <h1 className="text-6xl font-light text-white tracking-tight mb-4">
              Premium Systems
            </h1>
            <p className="text-zinc-400 text-lg font-light max-w-2xl">
              Configuration haute performance pour professionnels exigeants
            </p>
          </div>
        </header>

        {/* Main Gallery */}
        <main className="max-w-7xl mx-auto px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {pcs.map((pc, index) => (
              <article 
                key={pc.id}
                className="group relative"
              >
                {/* Card Container */}
                <div className="relative bg-zinc-900/50 backdrop-blur border border-zinc-800 hover:border-zinc-700 transition-all duration-500 overflow-hidden">
                  {/* Hover Gradient Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-zinc-800/20 via-transparent to-transparent"></div>
                  
                  {/* Content */}
                  <div className="relative p-10">
                    {/* Index Number */}
                    <div className="absolute top-8 right-8 text-7xl font-light text-zinc-800 group-hover:text-zinc-700 transition-colors">
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    {/* Title Section */}
                    <div className="mb-8 relative z-10">
                      <h2 className="text-3xl font-light text-white mb-4 leading-tight pr-20">
                        {pc.title}
                      </h2>
                      <div className="w-16 h-px bg-zinc-700 group-hover:w-32 transition-all duration-500"></div>
                    </div>

                    {/* Description */}
                    <p className="text-zinc-400 text-base leading-relaxed mb-12 font-light max-w-lg">
                      {pc.description}
                    </p>

                    {/* Footer Section */}
                    <div className="flex items-end justify-between">
                      {/* Price */}
                      <div>
                        <span className="block text-zinc-600 text-xs tracking-widest uppercase mb-2 font-light">
                          Tarif
                        </span>
                        <span className="text-5xl font-light text-white tracking-tight">
                          {pc.price}
                          <span className="text-2xl text-zinc-500 ml-1">€</span>
                        </span>
                      </div>

                      {/* CTA Button */}
                      <Link
                        href={`/pc/${pc.id}`}
                        className="group/btn relative inline-flex items-center gap-3 px-8 py-4 bg-white text-zinc-950 font-light tracking-wide overflow-hidden transition-all duration-300 hover:gap-5"
                      >
                        <span className="relative z-10 text-sm uppercase">Explorer</span>
                        <svg 
                          className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                        
                        {/* Button Hover Effect */}
                        <div className="absolute inset-0 bg-zinc-100 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></div>
                      </Link>
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute bottom-0 left-0 w-24 h-24 border-l border-b border-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {pcs.length === 0 && (
            <div className="text-center py-32">
              <div className="w-px h-24 bg-zinc-800 mx-auto mb-8"></div>
              <h3 className="text-2xl font-light text-zinc-400 mb-3">Collection vide</h3>
              <p className="text-zinc-600 font-light">Aucune configuration disponible actuellement</p>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-zinc-800 mt-24">
          <div className="max-w-7xl mx-auto px-8 py-8">
            <p className="text-zinc-600 text-sm font-light tracking-wide">
              © {new Date().getFullYear()} — Premium Systems Collection
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}