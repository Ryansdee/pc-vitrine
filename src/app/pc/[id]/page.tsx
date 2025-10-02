"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { PC } from "../../types";
import pcsData from "../../../data/pcs.json";

export default function ProductPage() {
  const { id } = useParams();
  const pcs: PC[] = pcsData;
  const pc: PC | undefined = pcs.find((p) => p.id === id);

  if (!pc) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-px h-32 bg-zinc-800 mx-auto mb-8"></div>
          <h2 className="text-3xl font-light text-zinc-400 mb-4">Configuration introuvable</h2>
          <p className="text-zinc-600 font-light mb-8">Cette r&eacute;f&eacute;rence n&apos;existe pas dans notre collection</p>
          <Link 
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-zinc-950 text-sm uppercase tracking-wide font-light hover:bg-zinc-100 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen² bg-zinc-950 relative overflow-hidden">
      {/* Artistic Background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute top-40 right-20 w-96 h-96 bg-zinc-800 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-zinc-800 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Pattern */}
      <div className="fixed inset-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="border-b border-zinc-800 backdrop-blur-sm bg-zinc-950/80">
          <div className="max-w-7xl mx-auto px-8 py-6">
            <Link 
              href="/"
              className="inline-flex items-center gap-3 text-zinc-400 hover:text-white transition-colors font-light text-sm uppercase tracking-widest group"
            >
              <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Collection
            </Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-8 py-16">
          {/* Header Section */}
          <header className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-0.5 bg-zinc-700"></div>
              <span className="text-zinc-600 text-xs tracking-widest uppercase font-light">Sp&eacute;cifications d&eacute;taill&eacute;es</span>
            </div>
            
            <h1 className="text-6xl font-light text-white tracking-tight mb-8 leading-tight max-w-4xl">
              {pc.title}
            </h1>

            <div className="flex items-baseline gap-8 mb-8">
              <div>
                <span className="block text-zinc-600 text-xs tracking-widest uppercase mb-2 font-light">
                  Tarif
                </span>
                <span className="text-5xl font-light text-white tracking-tight">
                  {pc.price}
                  <span className="text-2xl text-zinc-500 ml-1">€</span>
                </span>
              </div>
            </div>

            <p className="text-zinc-400 text-lg leading-relaxed font-light max-w-3xl border-l-2 border-zinc-800 pl-6">
              {pc.description}
            </p>
          </header>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Left Column - Specifications */}
            <div className="space-y-12">
              {/* Configuration */}
              {pc.configuration && pc.configuration.length > 0 && (
                <section>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-zinc-600 text-xs tracking-widest uppercase font-light">Configuration</span>
                    <div className="flex-1 h-px bg-zinc-800"></div>
                  </div>
                  <div className="space-y-3">
                    {pc.configuration.map((spec, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-4 text-zinc-400 font-light border-l-2 border-zinc-800 pl-4 py-2 hover:border-zinc-600 transition-colors"
                      >
                        <span className="text-zinc-600 text-xs mt-1">{String(index + 1).padStart(2, '0')}</span>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Performance */}
              {pc.performance && pc.performance.length > 0 && (
                <section>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-zinc-600 text-xs tracking-widest uppercase font-light">Performance</span>
                    <div className="flex-1 h-px bg-zinc-800"></div>
                  </div>
                  <div className="space-y-3">
                    {pc.performance.map((perf, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-4 text-zinc-400 font-light border-l-2 border-zinc-800 pl-4 py-2 hover:border-zinc-600 transition-colors"
                      >
                        <span className="text-zinc-600 text-xs mt-1">{String(index + 1).padStart(2, '0')}</span>
                        <span>{perf}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Advantages */}
              {pc.advantages && pc.advantages.length > 0 && (
                <section>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-zinc-600 text-xs tracking-widest uppercase font-light">Avantages</span>
                    <div className="flex-1 h-px bg-zinc-800"></div>
                  </div>
                  <div className="space-y-3">
                    {pc.advantages.map((adv, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-4 text-zinc-400 font-light border-l-2 border-zinc-800 pl-4 py-2 hover:border-zinc-600 transition-colors"
                      >
                        <span className="text-zinc-600 text-xs mt-1">{String(index + 1).padStart(2, '0')}</span>
                        <span>{adv}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Column - Media */}
            <div className="space-y-8">
              {/* Video Section */}
              {pc.video && (
                <section>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-zinc-600 text-xs tracking-widest uppercase font-light">Pr&eacute;sentation vid&eacute;o</span>
                    <div className="flex-1 h-px bg-zinc-800"></div>
                  </div>
                  
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 opacity-0 group-hover:opacity-100 blur transition-opacity duration-500"></div>
                    <div className="relative bg-zinc-900 border border-zinc-800 overflow-hidden">
                      <video 
                        controls 
                        className="w-full aspect-video bg-black"
                      >
                        <source src={pc.video} type="video/mp4" />
                        Votre navigateur ne supporte pas la lecture vid&eacute;o.
                      </video>
                    </div>
                  </div>
                </section>
              )}

              {/* Images Gallery */}
              {pc.images && pc.images.length > 0 && (
                <section>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-zinc-600 text-xs tracking-widest uppercase font-light">Galerie visuelle</span>
                    <div className="flex-1 h-px bg-zinc-800"></div>
                    <span className="text-zinc-600 text-xs font-light">{pc.images.length} {pc.images.length === 1 ? 'image' : 'images'}</span>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    {pc.images.map((img, index) => (
                      <div 
                        key={index}
                        className="group relative aspect-square overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all duration-500"
                      >
                        {/* Image Number Overlay */}
                        <div className="absolute top-4 right-4 z-10 text-5xl font-light text-zinc-800 group-hover:text-zinc-700 transition-colors">
                          {String(index + 1).padStart(2, '0')}
                        </div>

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>

                        {/* Image */}
                        <img
                          src={img}
                          alt={`${pc.title} - Vue ${index + 1}`}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Decorative Corner */}
                        <div className="absolute bottom-0 left-0 w-16 h-16 border-l border-b border-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* Contact Section */}
          <section className="border-t border-zinc-800 pt-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-light text-white mb-6">Int&eacute;ress&eacute; par cette configuration ?</h2>
              <p className="text-zinc-400 font-light leading-relaxed mb-8">
                Contactez-nous pour obtenir plus d&apos;informations, planifier une d&eacute;monstration ou discuter de vos besoins sp&eacute;cifiques.
              </p>
                <button
                onClick={() => {
                    const subject = encodeURIComponent(`Demande d'information : ${pc.title}`);
                    const body = encodeURIComponent(
                    `Bonjour Premium Systems,%0D%0A%0D%0A` +
                    `Je suis int&eacute;ress&eacute; par la configuration suivante :%0D%0A` +
                    `Titre : ${pc.title}%0D%0A` +
                    `ID : ${pc.id}%0D%0A` +
                    `Prix : ${pc.price} €%0D%0A%0D%0A` +
                    `Configuration :%0D%0A- ${pc.configuration?.join('%0D%0A- ')}%0D%0A%0D%0A` +
                    `Performance :%0D%0A- ${pc.performance?.join('%0D%0A- ')}%0D%0A%0D%0A` +
                    `Avantages :%0D%0A- ${pc.advantages?.join('%0D%0A- ')}%0D%0A%0D%0A` +
                    `Pourriez-vous me fournir plus d'informations ou un devis ?%0D%0A%0D%0A` +
                    `Merci d'avance.`
                    );

                    window.location.href = `mailto:contact@premium-systems.com?subject=${subject}&body=${body}`;
                }}
                className="group/btn relative inline-flex items-center gap-3 px-8 py-4 bg-white text-zinc-950 font-light tracking-wide overflow-hidden transition-all duration-300 hover:gap-5"
                >
                <span className="relative z-10 text-sm uppercase">Nous contacter</span>
                <svg 
                    className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
                <div className="absolute inset-0 bg-zinc-100 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
            </div>
          </section>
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