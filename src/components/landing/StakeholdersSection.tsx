"use client";

import { useState } from "react";

/**
 * Stakeholder tab component
 * @param {object} props - Component props
 * @param {string} props.title - Tab title
 * @param {string} props.icon - Tab icon
 * @param {string} props.description - Tab description
 * @param {string[]} props.points - Key points list
 * @param {string} props.color - Accent color
 * @returns {JSX.Element} Stakeholder tab content
 */
function StakeholderTab({ 
  title, 
  icon, 
  description, 
  points, 
  color 
}: { 
  title: string; 
  icon: string; 
  description: string; 
  points: string[]; 
  color: string; 
}) {
  return (
    <div className="animate-fadeIn">
      <div className="flex items-center gap-4 mb-6">
        <div 
          className="text-5xl p-4 rounded-full"
          style={{ 
            background: `${color}20`,
            border: `2px solid ${color}`
          }}
        >
          {icon}
        </div>
        <div>
          <h3 
            className="text-2xl font-bold"
            style={{ color }}
          >
            {title}
          </h3>
          <p style={{ color: "#4a5568" }}>{description}</p>
        </div>
      </div>
      
      <ul className="space-y-3">
        {points.map((point, index) => (
          <li 
            key={index} 
            className="flex items-start gap-3"
          >
            <span 
              className="mt-1"
              style={{ color }}
            >
              ✓
            </span>
            <span style={{ color: "#4a5568", lineHeight: "1.6" }}>
              {point}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * StakeholdersSection component - Displays different user groups
 * @returns {JSX.Element} Stakeholders section with tabs
 */
export default function StakeholdersSection() {
  const [activeTab, setActiveTab] = useState(0);

  const stakeholders = [
    {
      title: "Enfants",
      icon: "👦",
      description: "Les utilisateurs principaux de KidCrafter",
      points: [
        "Apprentissage interactif et amusant du codage",
        "Développement de la logique et créativité",
        "Progression adaptée à leur rythme",
        "Environnement sécurisé et bienveillant"
      ],
      color: "var(--color-peachy-orange)"
    },
    {
      title: "Enseignants",
      icon: "👩‍🏫",
      description: "Des outils pédagogiques adaptés",
      points: [
        "Intégration facile dans les programmes scolaires",
        "Tableaux de bord pour suivre la progression",
        "Ressources pédagogiques complètes",
        "Support pour créer des cours personnalisés"
      ],
      color: "var(--color-periwinkle-blue)"
    },
    {
      title: "Parents",
      icon: "👨‍👩‍👧",
      description: "Accompagner l'apprentissage à la maison",
      points: [
        "Suivi détaillé des progrès de l'enfant",
        "Contrôle parental et sécurité",
        "Rapports d'activité réguliers",
        "Ressources pour aider leurs enfants"
      ],
      color: "var(--color-lilac)"
    },
    {
      title: "Écoles",
      icon: "🏫",
      description: "Solution éducative complète",
      points: [
        "Licences établissement flexibles",
        "Formation des enseignants incluse",
        "Support technique dédié",
        "Intégration avec les systèmes existants"
      ],
      color: "var(--color-sage-green)"
    }
  ];

  return (
    <section 
      className="py-20"
      style={{ background: "var(--color-soft-peach)" }}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "var(--color-periwinkle-blue)" }}
          >
            Pour Qui Est KidCrafter ?
          </h2>
          <p 
            className="text-lg max-w-3xl mx-auto"
            style={{ color: "#4a5568" }}
          >
            Une plateforme pensée pour tous les acteurs de l'éducation 
            au numérique des enfants.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div 
            className="flex flex-wrap justify-center gap-2 mb-8"
            style={{ gap: "var(--gap-form)" }}
          >
            {stakeholders.map((stakeholder, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className="px-6 py-3 font-medium transition-all"
                style={{
                  borderRadius: "var(--radius-button)",
                  background: activeTab === index 
                    ? stakeholder.color 
                    : "white",
                  color: activeTab === index 
                    ? "white" 
                    : stakeholder.color,
                  border: `2px solid ${stakeholder.color}`,
                  transition: "var(--transition-fast)"
                }}
              >
                <span className="mr-2">{stakeholder.icon}</span>
                {stakeholder.title}
              </button>
            ))}
          </div>

          <div 
            className="card"
            style={{
              background: "white",
              borderRadius: "var(--radius-card-min)",
              padding: "var(--padding-card)",
              boxShadow: "var(--shadow-md)",
              minHeight: "300px"
            }}
          >
            <StakeholderTab
              title={stakeholders[activeTab].title}
              icon={stakeholders[activeTab].icon}
              description={stakeholders[activeTab].description}
              points={stakeholders[activeTab].points}
              color={stakeholders[activeTab].color}
            />
          </div>
        </div>
      </div>
    </section>
  );
}