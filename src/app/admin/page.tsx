"use client";

import { useState } from "react";
import pcsData from "../../data/pcs.json";
import { PC } from "../../app/types";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [pcs, setPcs] = useState<PC[]>(pcsData);

  const [newPC, setNewPC] = useState<Partial<PC>>({
    id: "",
    title: "",
    price: 0,
    description: "",
    configuration: [],
    performance: [],
    advantages: [],
    video: "",
    images: []
  });



const handleLogin = async () => {
  try {
    const res = await fetch("/api/admin-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (!res.ok) {
      return alert("Erreur serveur, veuillez réessayer");
    }

    const data = await res.json(); // <-- ça fonctionne si l'API renvoie bien du JSON

    if (data.success) setAuthenticated(true);
    else alert("Mot de passe incorrect");
  } catch (err) {
    console.error(err);
    alert("Erreur lors de la connexion");
  }
};
    

const handleAdd = async () => {
  if (!newPC.id || !newPC.title) return alert("ID et titre obligatoires");

  try {
    const res = await fetch("/api/pcs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPC),
    });

    const data = await res.json();
    if (data.success) {
      setPcs([...pcs, newPC as PC]);
      setNewPC({
        id: "",
        title: "",
        price: 0,
        description: "",
        configuration: [],
        performance: [],
        advantages: [],
        video: "",
        images: [],
      });
      alert("PC ajouté et sauvegardé dans pcs.json !");
    } else {
      alert("Erreur : " + data.error);
    }
  } catch (err) {
    console.error(err);
    alert("Erreur lors de l'ajout de la configuration");
  }
};

const handleDelete = async (id: string) => {
  if (!confirm("Êtes-vous sûr de vouloir supprimer cette configuration ?")) return;

  try {
    const res = await fetch(`/api/pcs?id=${id}`, { method: "DELETE" });
    const data = await res.json();

    if (data.success) {
      setPcs(pcs.filter((p) => p.id !== id));
      alert("PC supprimé du state et de pcs.json !");
    } else {
      alert("Erreur : " + data.error);
    }
  } catch (err) {
    console.error(err);
    alert("Erreur lors de la suppression de la configuration");
  }
};
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center relative overflow-hidden">
        {/* Background Effects */}
        <div className="fixed inset-0 opacity-20">
          <div className="absolute top-40 left-40 w-96 h-96 bg-zinc-800 rounded-full blur-3xl"></div>
          <div className="absolute bottom-40 right-40 w-96 h-96 bg-zinc-800 rounded-full blur-3xl"></div>
        </div>

        {/* Grid Pattern */}
        <div className="fixed inset-0 opacity-10" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>

        {/* Login Form */}
        <div className="relative z-10 w-full max-w-md px-8">
          <div className="bg-zinc-900/50 backdrop-blur border border-zinc-800 p-12">
            <div className="mb-8">
              <div className="w-12 h-0.5 bg-zinc-700 mb-6"></div>
              <h1 className="text-4xl font-light text-white tracking-tight mb-2">Administration</h1>
              <p className="text-zinc-500 text-sm font-light tracking-wide">Accès sécurisé</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-zinc-600 text-xs tracking-widest uppercase mb-3 font-light">
                  Mot de passe
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-zinc-600 transition-colors font-light"
                />
              </div>

              <button
                onClick={handleLogin}
                className="w-full group/btn relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-zinc-950 font-light tracking-wide overflow-hidden transition-all duration-300"
              >
                <span className="relative z-10 text-sm uppercase">Se connecter</span>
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
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 relative overflow-hidden">
      {/* Background Effects */}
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
        {/* Header */}
        <header className="border-b border-zinc-800 backdrop-blur-sm bg-zinc-950/80">
          <div className="max-w-7xl mx-auto px-8 py-12">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-0.5 bg-white"></div>
                  <span className="text-zinc-500 text-xs font-light tracking-widest uppercase">Panel</span>
                </div>
                <h1 className="text-5xl font-light text-white tracking-tight">Administration</h1>
              </div>
              <button
                onClick={() => setAuthenticated(false)}
                className="text-zinc-500 hover:text-white text-sm uppercase tracking-widest font-light transition-colors"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-8 py-16">
          {/* Add New PC Section */}
          <section className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-zinc-600 text-xs tracking-widest uppercase font-light">Nouvelle configuration</span>
              <div className="flex-1 h-px bg-zinc-800"></div>
            </div>

            <div className="bg-zinc-900/50 backdrop-blur border border-zinc-800 p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* ID */}
                <div>
                  <label className="block text-zinc-600 text-xs tracking-widest uppercase mb-3 font-light">ID</label>
                  <input
                    type="text"
                    placeholder="1"
                    value={newPC.id}
                    onChange={(e) => setNewPC({ ...newPC, id: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-zinc-600 transition-colors font-light"
                  />
                </div>

                {/* Title */}
                <div>
                  <label className="block text-zinc-600 text-xs tracking-widest uppercase mb-3 font-light">Titre</label>
                  <input
                    type="text"
                    placeholder="PC Gamer Ryzen 5..."
                    value={newPC.title}
                    onChange={(e) => setNewPC({ ...newPC, title: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-zinc-600 transition-colors font-light"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-zinc-600 text-xs tracking-widest uppercase mb-3 font-light">Prix (€)</label>
                  <input
                    type="number"
                    placeholder="320"
                    value={newPC.price}
                    onChange={(e) => setNewPC({ ...newPC, price: Number(e.target.value) })}
                    className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-zinc-600 transition-colors font-light"
                  />
                </div>

                {/* Video URL */}
                <div className="md:col-span-2">
                    <label className="block text-zinc-600 text-xs tracking-widest uppercase mb-3 font-light">
                        Upload vidéo
                    </label>
                    <input
                        type="file"
                        accept="video/*"
                        onChange={async (e) => {
                        if (!e.target.files) return;
                        const file = e.target.files[0];
                        const formData = new FormData();
                        formData.append("file", file);
                        formData.append("type", "videos");
                        const res = await fetch("/api/upload", {
                            method: "POST",
                            body: formData,
                        });
                        const data = await res.json();
                        setNewPC({ ...newPC, video: data.url });
                        }}
                        className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-zinc-600 transition-colors font-light"
                    />
                    </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-zinc-600 text-xs tracking-widest uppercase mb-3 font-light">Description</label>
                  <textarea
                    placeholder="🚀 Prêt à jouer dès maintenant..."
                    value={newPC.description}
                    onChange={(e) => setNewPC({ ...newPC, description: e.target.value })}
                    rows={3}
                    className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-zinc-600 transition-colors font-light resize-none"
                  />
                </div>

                {/* Configuration */}
                <div className="md:col-span-2">
                  <label className="block text-zinc-600 text-xs tracking-widest uppercase mb-3 font-light">Configuration (une par ligne)</label>
                  <textarea
                    placeholder="CPU : AMD Ryzen 5 5600&#10;GPU : RX 580 8 Go&#10;RAM : 16 Go DDR4..."
                    value={newPC.configuration?.join("\n")}
                    onChange={(e) => setNewPC({ ...newPC, configuration: e.target.value.split("\n").filter(s => s.trim()) })}
                    rows={5}
                    className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-zinc-600 transition-colors font-light resize-none"
                  />
                </div>

                {/* Performance */}
                <div className="md:col-span-2">
                  <label className="block text-zinc-600 text-xs tracking-widest uppercase mb-3 font-light">Performance (une par ligne)</label>
                  <textarea
                    placeholder="Jeux compétitifs en 1080p → 100‑200 FPS&#10;Jeux AAA Full HD → 60 FPS..."
                    value={newPC.performance?.join("\n")}
                    onChange={(e) => setNewPC({ ...newPC, performance: e.target.value.split("\n").filter(s => s.trim()) })}
                    rows={3}
                    className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-zinc-600 transition-colors font-light resize-none"
                  />
                </div>

                {/* Advantages */}
                <div className="md:col-span-2">
                  <label className="block text-zinc-600 text-xs tracking-widest uppercase mb-3 font-light">Avantages (une par ligne)</label>
                  <textarea
                    placeholder="Mélange pièces neuves et d'occasion&#10;Testé et fonctionnel..."
                    value={newPC.advantages?.join("\n")}
                    onChange={(e) => setNewPC({ ...newPC, advantages: e.target.value.split("\n").filter(s => s.trim()) })}
                    rows={3}
                    className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-zinc-600 transition-colors font-light resize-none"
                  />
                </div>

                {/* Upload Images */}
                <div className="md:col-span-2">
                <label className="block text-zinc-600 text-xs tracking-widest uppercase mb-3 font-light">
                    Upload images
                </label>
                <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={async (e) => {
                    if (!e.target.files) return;
                    const files = Array.from(e.target.files);
                    const urls: string[] = [];
                    for (const file of files) {
                        const formData = new FormData();
                        formData.append("file", file);
                        formData.append("type", "images");
                        const res = await fetch("/api/upload", {
                        method: "POST",
                        body: formData,
                        });
                        const data = await res.json();
                        urls.push(data.url);
                    }
                    setNewPC({ ...newPC, images: urls });
                    }}
                    className="w-full bg-zinc-900 border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-zinc-600 transition-colors font-light"
                />
                </div>

              <button
                onClick={handleAdd}
                className="mt-8 group/btn relative inline-flex items-center gap-3 px-8 py-4 bg-white text-zinc-950 font-light tracking-wide overflow-hidden transition-all duration-300 hover:gap-5"
              >
                <span className="relative z-10 text-sm uppercase">Ajouter la configuration</span>
                <svg 
                  className="w-4 h-4 relative z-10" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
                <div className="absolute inset-0 bg-zinc-100 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
            </div>
            </div>
          </section>

          {/* Existing PCs List */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-zinc-600 text-xs tracking-widest uppercase font-light">Configurations existantes</span>
              <div className="flex-1 h-px bg-zinc-800"></div>
              <span className="text-zinc-600 text-xs font-light">{pcs.length} {pcs.length === 1 ? 'configuration' : 'configurations'}</span>
            </div>

            <div className="space-y-4">
              {pcs.map((pc, index) => (
                <article 
                  key={pc.id}
                  className="bg-zinc-900/50 backdrop-blur border border-zinc-800 hover:border-zinc-700 transition-colors p-6"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-zinc-600 text-xs font-light">{String(index + 1).padStart(2, '0')}</span>
                        <h3 className="text-xl font-light text-white">{pc.title}</h3>
                      </div>
                      <p className="text-zinc-500 text-sm font-light mb-2">ID: {pc.id}</p>
                      <p className="text-2xl font-light text-white">
                        {pc.price}<span className="text-lg text-zinc-500 ml-1">€</span>
                      </p>
                    </div>

                    <button
                      onClick={() => handleDelete(pc.id)}
                      className="text-zinc-500 hover:text-red-400 transition-colors p-2"
                      title="Supprimer"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </article>
              ))}

              {pcs.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-px h-24 bg-zinc-800 mx-auto mb-8"></div>
                  <h3 className="text-2xl font-light text-zinc-400 mb-3">Aucune configuration</h3>
                  <p className="text-zinc-600 font-light">Commencez par ajouter votre première configuration</p>
                </div>
              )}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-zinc-800 mt-24">
          <div className="max-w-7xl mx-auto px-8 py-8">
            <p className="text-zinc-600 text-sm font-light tracking-wide">
              © {new Date().getFullYear()} — Premium Systems Administration
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}