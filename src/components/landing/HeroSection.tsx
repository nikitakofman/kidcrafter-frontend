"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Button3D from "@/components/ui/Button3D";

const IslandCanvas = dynamic(() => import("@/components/three/FinalIsland"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
        <p className="mt-3 text-sm text-gray-600">Chargement de l'île 3D...</p>
      </div>
    </div>
  ),
});

export default function HeroSection() {
  return (
    <div
      className="relative min-h-screen"
      style={{
        background: "var(--color-soft-peach)",
      }}
    >
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 mx-auto" style={{ background: "var(--color-soft-peach)" }}>
        <div className="flex items-center space-x-2">
          <img 
            src="/logo.png" 
            alt="KidCrafter" 
            className="h-8 w-auto"
          />
        </div>

        <div
          className="hidden md:flex items-center"
          style={{ gap: "var(--gap-card-related)" }}
        >
          <a
            href="#"
            className="hover:opacity-80"
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: "var(--font-medium)",
              color: "#374151",
              transition: "var(--transition-fast)",
            }}
          >
            Comment ça marche
          </a>
          <a
            href="#"
            className="hover:opacity-80 flex items-center"
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: "var(--font-medium)",
              color: "#374151",
              transition: "var(--transition-fast)",
              gap: "var(--spacing-xs)",
            }}
          >
            <span style={{ color: "var(--color-lilac)" }}>🎮</span>
            <span>Les jeux</span>
          </a>
          <a
            href="#"
            className="hover:opacity-80"
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: "var(--font-medium)",
              color: "#374151",
              transition: "var(--transition-fast)",
            }}
          >
            Pour les parents
          </a>
          <a
            href="#"
            className="hover:opacity-80"
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: "var(--font-regular)",
              color: "#9ca3af",
              transition: "var(--transition-fast)",
            }}
          >
            Tarifs
          </a>
          <Link href="/signin">
            <Button3D variant="secondary" size="small">
              Connexion
            </Button3D>
          </Link>
        </div>
      </nav>

      <div
        className="relative z-10 mx-auto pl-12 pt-32 pb-12 flex items-center"
        style={{ 
          overflow: "visible",
          minHeight: "calc(100vh - 80px)" // Accounting for fixed header height
        }}
      >
        <div
          className="flex items-center justify-between w-full"
          style={{ overflow: "visible" }}
        >
          <div className="max-w-2xl flex-1">
            <div className="mb-8">
              <h1 className="heading-xl" style={{ color: "#111827" }}>
                Apprendre à coder
              </h1>
              <h1 className="heading-xl" style={{ color: "#111827" }}>
                devient un
              </h1>
              <h1
                className="heading-xl"
                style={{
                  background: `linear-gradient(90deg, var(--color-peachy-orange), var(--color-button-primary-hover))`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                jeu d'enfant
              </h1>
            </div>

            <p
              className="mb-8 leading-relaxed max-w-lg"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(var(--text-body-min), 2.5vw, 1.25rem)",
                color: "#4b5563",
              }}
            >
              Découvre le monde magique de la programmation à travers des
              aventures captivantes, des puzzles amusants et des défis créatifs
              adaptés à ton âge.
            </p>

            <div className="mb-8">
              <Button3D variant="primary" size="large">
                Commencer l'aventure →
              </Button3D>
            </div>
          </div>

          <div
            className="hidden lg:flex items-center justify-center absolute right-0 w-1/2"
            style={{
              background: "var(--color-lavender-mist)",
              borderTopLeftRadius: "60px",
              borderBottomLeftRadius: "60px",
              overflow: "hidden",
              top: "calc(80px + 2.5rem)", // Header height + gap
              bottom: "2.5rem",
            }}
          >
            <IslandCanvas />
          </div>
        </div>
      </div>
    </div>
  );
}
