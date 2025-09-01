"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface FeatureRowProps {
  title: string;
  subtitle: string;
  description: string;
  isReversed?: boolean;
  color: string;
  delay?: number;
}

function FeatureRow({ title, subtitle, description, isReversed, color, delay = 0 }: FeatureRowProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const textContent = (
    <motion.div 
      className="flex-1 flex flex-col justify-center"
      initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      <motion.h3
        className="text-lg mb-2"
        style={{
          color: color,
          fontFamily: "var(--font-body)",
          fontWeight: "var(--font-semibold)",
          textTransform: "uppercase",
          letterSpacing: "1px",
        }}
      >
        {subtitle}
      </motion.h3>
      
      <motion.h2
        className="heading-lg mb-6"
        style={{
          fontFamily: "var(--font-baloo)",
          background: `linear-gradient(90deg, ${color}, var(--color-button-primary-hover))`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {title}
      </motion.h2>
      
      <motion.p
        className="text-lg"
        style={{
          color: "#4b5563",
          fontFamily: "var(--font-body)",
          lineHeight: "1.8",
          fontSize: "1.125rem",
        }}
      >
        {description}
      </motion.p>
    </motion.div>
  );

  const modelPlaceholder = (
    <motion.div
      className="flex-1 flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: delay + 0.2 }}
    >
      <div
        className="w-full h-96 rounded-3xl flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${color}20, ${color}10)`,
          border: `2px dashed ${color}40`,
        }}
      >
        <motion.div
          className="text-center"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="text-6xl mb-4">🎮</div>
          <p style={{ color: color, fontFamily: "var(--font-body)" }}>
            3D Model Coming Soon
          </p>
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <div 
      ref={ref}
      className={`flex flex-col lg:flex-row items-center gap-16 mb-32 ${
        isReversed ? "lg:flex-row-reverse" : ""
      }`}
    >
      {textContent}
      {modelPlaceholder}
    </div>
  );
}

export default function FeaturesSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const features = [
    {
      subtitle: "Apprendre en s'amusant",
      title: "Code comme tu joues !",
      description: "Imagine créer tes propres jeux vidéo, animer des personnages rigolos et résoudre des puzzles magiques ! Avec KidCrafter, chaque ligne de code devient une nouvelle aventure. Tu vas adorer voir tes idées prendre vie à l'écran !",
      color: "var(--color-peachy-orange)",
    },
    {
      subtitle: "Créativité sans limites",
      title: "Ton imagination au pouvoir !",
      description: "Construis des châteaux volants, programme des robots danseurs ou invente des mondes fantastiques ! Ici, tu es le chef de ton univers digital. Chaque projet est une chance de montrer ta créativité unique.",
      color: "var(--color-lilac)",
    },
    {
      subtitle: "Progresser ensemble",
      title: "Deviens un champion du code !",
      description: "Collectionne des badges dorés, débloquer des super-pouvoirs et partage tes créations avec tes amis ! Plus tu apprends, plus tu deviens fort. Rejoins notre communauté de jeunes codeurs et montre ce que tu sais faire !",
      color: "var(--color-periwinkle-blue)",
    },
  ];

  return (
    <section 
      className="relative py-24 overflow-hidden"
      style={{ background: "var(--color-soft-peach)" }}
      ref={containerRef}
    >
      <div className="container mx-auto px-12">
        {features.map((feature, index) => (
          <FeatureRow
            key={index}
            subtitle={feature.subtitle}
            title={feature.title}
            description={feature.description}
            color={feature.color}
            isReversed={index % 2 === 1}
            delay={index * 0.2}
          />
        ))}

        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.button
            className="btn btn-large"
            style={{
              background: `linear-gradient(135deg, var(--color-peachy-orange), var(--color-button-primary-hover))`,
              color: "white",
              fontFamily: "var(--font-body)",
              fontWeight: "var(--font-semibold)",
              padding: "16px 40px",
              borderRadius: "50px",
              fontSize: "1.125rem",
              boxShadow: "var(--shadow-lg)",
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            Rejoins l'aventure ! 🎮
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}