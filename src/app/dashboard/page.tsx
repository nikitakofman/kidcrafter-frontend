"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Button3D from "@/components/ui/Button3D";
import Link from "next/link";

// Données fictives basées sur le cahier des charges
const DUMMY_CHILDREN = [
  {
    id: "1",
    name: "Emma",
    age: 8,
    avatar: "👧",
    avatarAccessories: ["🎀", "👓", "🎨"],
    level: 5,
    xp: 450,
    xpToNext: 600,
    streak: 7,
    badges: ["🌟 Première boucle", "🚀 10 défis", "💎 Créateur"],
    recentActivity: "A terminé le puzzle des boucles dans le Monde Aventure",
    lastActive: "Il y a 2 heures",
    weeklyProgress: [20, 45, 30, 60, 80, 90, 75],
    favoriteWorld: "Monde Aventure",
    currentJob: "Pompier",
    totalTime: "12h cette semaine",
    languagesProgress: {
      html: 75,
      css: 60,
      javascript: 35
    },
    completedGames: 23,
    totalGames: 50,
    rewards: ["Chapeau de pirate", "Cape magique", "Bottes de vitesse"],
    subscription: "Mensuel"
  },
  {
    id: "2",
    name: "Lucas",
    age: 10,
    avatar: "👦",
    avatarAccessories: ["⚽", "🧢"],
    level: 3,
    xp: 280,
    xpToNext: 400,
    streak: 3,
    badges: ["⭐ Débutant", "🎯 Précision"],
    recentActivity: "Explore le métier de Vétérinaire dans le Monde des Métiers",
    lastActive: "Hier",
    weeklyProgress: [40, 35, 50, 45, 70, 60, 80],
    favoriteWorld: "Monde des Métiers",
    currentJob: "Vétérinaire",
    totalTime: "8h cette semaine",
    languagesProgress: {
      html: 45,
      css: 30,
      javascript: 15
    },
    completedGames: 15,
    totalGames: 50,
    rewards: ["Lunettes cool", "T-shirt codeur"],
    subscription: "Annuel"
  },
];

// Données des mondes selon le cahier des charges
const WORLDS_DATA = {
  metiers: {
    name: "Monde des Métiers",
    icon: "🏙️",
    description: "Découvre différents métiers en codant",
    jobs: ["Professeur", "Vétérinaire", "Plombier", "Cuisinier", "Pompier"],
    color: "from-blue-400 to-purple-500"
  },
  aventure: {
    name: "Monde Aventure",
    icon: "🗺️",
    description: "Résous des énigmes et vis des aventures",
    challenges: ["Labyrinthe", "Vaisseau spatial", "Radeau volcan", "Énigmes"],
    color: "from-green-400 to-blue-500"
  }
};

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selectedChild, setSelectedChild] = useState(DUMMY_CHILDREN[0]);
  const [activeTab, setActiveTab] = useState("progression");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/signin");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
          <p className="mt-3 text-sm text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const progressPercentage = (selectedChild.xp / selectedChild.xpToNext) * 100;
  const maxProgress = Math.max(...selectedChild.weeklyProgress);
  const gamesCompletedPercentage = (selectedChild.completedGames / selectedChild.totalGames) * 100;

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
      {/* Header */}
      <nav className="bg-white/95 backdrop-blur shadow-lg px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <img src="/logo.png" alt="KidCrafter" className="h-8 w-auto" />
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent" 
                  style={{ fontFamily: "var(--font-heading)" }}>
              Espace Parents
            </span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-1 bg-purple-100 rounded-full">
              <span className="text-sm font-medium" style={{ color: "var(--color-lilac)" }}>
                Abonnement: {selectedChild.subscription}
              </span>
            </div>
            <span style={{ fontFamily: "var(--font-body)", color: "#4b5563" }}>
              👋 {session.user?.name || "Parent"}
            </span>
            <Button3D 
              onClick={() => signOut({ callbackUrl: "/" })}
              variant="secondary"
              size="small"
            >
              Déconnexion
            </Button3D>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Sélecteur d'enfants */}
        <div className="mb-8">
          <h2 className="text-white text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Vos enfants
          </h2>
          <div className="flex gap-4 flex-wrap">
            {DUMMY_CHILDREN.map((child) => (
              <button
                key={child.id}
                onClick={() => setSelectedChild(child)}
                className={`p-4 rounded-2xl transition-all transform hover:scale-105 ${
                  selectedChild.id === child.id
                    ? "bg-white shadow-xl scale-105"
                    : "bg-white/80 hover:bg-white/90"
                }`}
              >
                <div className="text-4xl mb-2 relative">
                  {child.avatar}
                  <div className="absolute -top-2 -right-2 flex gap-1">
                    {child.avatarAccessories.slice(0, 2).map((acc, i) => (
                      <span key={i} className="text-xs">{acc}</span>
                    ))}
                  </div>
                </div>
                <div className="font-semibold" style={{ color: "#111827" }}>{child.name}</div>
                <div className="text-sm" style={{ color: "#6b7280" }}>
                  {child.age} ans • Niveau {child.level}
                </div>
              </button>
            ))}
            <button className="p-4 rounded-2xl bg-white/50 border-2 border-dashed border-white hover:bg-white/60 transition-all">
              <div className="text-4xl mb-2">➕</div>
              <div className="font-semibold text-white">Ajouter</div>
              <div className="text-xs text-white/80">un enfant</div>
            </button>
          </div>
        </div>

        {/* Onglets de navigation */}
        <div className="flex gap-2 mb-6">
          {["progression", "mondes", "recompenses", "activite"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab
                  ? "bg-white text-purple-600 shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              {tab === "progression" && "📊 Progression"}
              {tab === "mondes" && "🌍 Mondes"}
              {tab === "recompenses" && "🏆 Récompenses"}
              {tab === "activite" && "📝 Activité"}
            </button>
          ))}
        </div>

        {/* Contenu principal selon l'onglet */}
        {activeTab === "progression" && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Carte de progression principale */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold" style={{ color: "#111827", fontFamily: "var(--font-heading)" }}>
                  Progression de {selectedChild.name}
                </h3>
                <span className="text-3xl">{selectedChild.avatar}</span>
              </div>

              {/* Niveau et XP */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold" style={{ color: "#111827" }}>
                    Niveau {selectedChild.level}
                  </span>
                  <span className="text-sm" style={{ color: "#6b7280" }}>
                    {selectedChild.xp} / {selectedChild.xpToNext} XP
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* Progression par langage */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3" style={{ color: "#111827" }}>
                  Compétences en programmation 💻
                </h4>
                <div className="space-y-3">
                  {Object.entries(selectedChild.languagesProgress).map(([lang, progress]) => (
                    <div key={lang}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium capitalize" style={{ color: "#4b5563" }}>
                          {lang.toUpperCase()}
                        </span>
                        <span className="text-sm" style={{ color: "#6b7280" }}>{progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            lang === "html" ? "bg-orange-500" :
                            lang === "css" ? "bg-blue-500" : "bg-yellow-500"
                          }`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Graphique d'activité hebdomadaire */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3" style={{ color: "#111827" }}>
                  Activité cette semaine 📊
                </h4>
                <div className="flex items-end justify-between h-32 gap-2">
                  {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((day, index) => (
                    <div key={day} className="flex-1 flex flex-col items-center">
                      <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: "100px" }}>
                        <div
                          className="absolute bottom-0 w-full bg-gradient-to-t from-purple-500 to-purple-400 rounded-t-lg transition-all duration-500"
                          style={{ height: `${(selectedChild.weeklyProgress[index] / maxProgress) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs mt-1" style={{ color: "#6b7280" }}>{day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progression des jeux */}
              <div className="border-t pt-4">
                <h4 className="font-semibold mb-3" style={{ color: "#111827" }}>
                  Défis complétés 🎮
                </h4>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm" style={{ color: "#6b7280" }}>
                    {selectedChild.completedGames} / {selectedChild.totalGames} jeux terminés
                  </span>
                  <span className="font-bold" style={{ color: "var(--color-lilac)" }}>
                    {Math.round(gamesCompletedPercentage)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full transition-all duration-500"
                    style={{ width: `${gamesCompletedPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Cartes de stats */}
            <div className="space-y-6">
              {/* Série en cours */}
              <div className="bg-white rounded-3xl shadow-xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold" style={{ color: "#111827" }}>Série en cours</h4>
                  <span className="text-3xl">🔥</span>
                </div>
                <div className="text-4xl font-bold" style={{ color: "var(--color-peachy-orange)" }}>
                  {selectedChild.streak} jours
                </div>
                <p className="text-sm mt-2" style={{ color: "#6b7280" }}>
                  Continue comme ça !
                </p>
              </div>

              {/* Temps de jeu */}
              <div className="bg-white rounded-3xl shadow-xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold" style={{ color: "#111827" }}>Temps de jeu</h4>
                  <span className="text-3xl">⏰</span>
                </div>
                <div className="text-2xl font-bold" style={{ color: "var(--color-lilac)" }}>
                  {selectedChild.totalTime}
                </div>
                <p className="text-sm mt-2" style={{ color: "#6b7280" }}>
                  Moyenne : 1h30/jour
                </p>
              </div>

              {/* Monde favori */}
              <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl shadow-xl p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold">Monde préféré</h4>
                  <span className="text-3xl">
                    {selectedChild.favoriteWorld === "Monde Aventure" ? "🗺️" : "🏙️"}
                  </span>
                </div>
                <div className="text-xl font-bold">
                  {selectedChild.favoriteWorld}
                </div>
                <div className="text-sm mt-1 opacity-90">
                  Métier actuel : {selectedChild.currentJob}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "mondes" && (
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(WORLDS_DATA).map(([key, world]) => (
              <div key={key} className="bg-white rounded-3xl shadow-xl p-6">
                <div className={`bg-gradient-to-r ${world.color} rounded-2xl p-4 mb-4`}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">
                      {world.name}
                    </h3>
                    <span className="text-4xl">{world.icon}</span>
                  </div>
                  <p className="text-white/90 mt-2">{world.description}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3" style={{ color: "#111827" }}>
                    {key === "metiers" ? "Métiers disponibles" : "Défis disponibles"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(key === "metiers" ? world.jobs : world.challenges).map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 bg-gray-100 rounded-full text-sm"
                        style={{ color: "#4b5563" }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "recompenses" && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Badges */}
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <h3 className="text-xl font-bold mb-4" style={{ color: "#111827" }}>
                Badges obtenus 🏆
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {selectedChild.badges.map((badge, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl mb-2 p-4 bg-yellow-50 rounded-lg">
                      {badge.split(" ")[0]}
                    </div>
                    <p className="text-xs" style={{ color: "#6b7280" }}>
                      {badge.substring(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Accessoires débloqués */}
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <h3 className="text-xl font-bold mb-4" style={{ color: "#111827" }}>
                Accessoires débloqués 🎁
              </h3>
              <div className="space-y-3">
                {selectedChild.rewards.map((reward, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                    <span className="font-medium" style={{ color: "#111827" }}>
                      {reward}
                    </span>
                    <span className="text-sm px-2 py-1 bg-green-100 rounded-full" style={{ color: "#059669" }}>
                      Débloqué
                    </span>
                  </div>
                ))}
              </div>
              <button className="mt-4 w-full p-3 border-2 border-dashed border-purple-300 rounded-lg text-purple-600 hover:bg-purple-50 transition-all">
                + Voir la boutique d'accessoires
              </button>
            </div>
          </div>
        )}

        {activeTab === "activite" && (
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h3 className="text-xl font-bold mb-4" style={{ color: "#111827", fontFamily: "var(--font-heading)" }}>
              Activité récente 📝
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="font-medium" style={{ color: "#111827" }}>{selectedChild.recentActivity}</p>
                    <p className="text-sm" style={{ color: "#6b7280" }}>{selectedChild.lastActive}</p>
                  </div>
                </div>
                <span className="text-green-500 font-semibold">+50 XP</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <p className="font-medium" style={{ color: "#111827" }}>A débloqué un nouvel accessoire</p>
                    <p className="text-sm" style={{ color: "#6b7280" }}>Il y a 1 jour</p>
                  </div>
                </div>
                <span className="text-purple-500 font-semibold">Récompense!</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🏃</span>
                  <div>
                    <p className="font-medium" style={{ color: "#111827" }}>A commencé le métier de Pompier</p>
                    <p className="text-sm" style={{ color: "#6b7280" }}>Il y a 2 jours</p>
                  </div>
                </div>
                <span className="text-blue-500 font-semibold">Nouveau défi</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💻</span>
                  <div>
                    <p className="font-medium" style={{ color: "#111827" }}>A appris les boucles en JavaScript</p>
                    <p className="text-sm" style={{ color: "#6b7280" }}>Il y a 3 jours</p>
                  </div>
                </div>
                <span className="text-yellow-500 font-semibold">Concept maîtrisé</span>
              </div>
            </div>
          </div>
        )}

        {/* Actions rapides */}
        <div className="mt-6 flex gap-4 flex-wrap">
          <Button3D variant="primary" size="medium">
            📊 Rapport détaillé
          </Button3D>
          <Button3D variant="secondary" size="medium">
            ⚙️ Gérer l'abonnement
          </Button3D>
          <Button3D variant="secondary" size="medium">
            👨‍🏫 Contact enseignant
          </Button3D>
          <Button3D variant="secondary" size="medium">
            🎮 Lancer le jeu
          </Button3D>
        </div>
      </div>
    </div>
  );
}