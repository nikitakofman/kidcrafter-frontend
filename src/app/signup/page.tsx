"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Button3D from "@/components/ui/Button3D";
import { signIn } from "next-auth/react";

const IslandCanvas = dynamic(() => import("@/components/three/FinalIsland"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
        <p className="mt-3 text-sm text-gray-600">Chargement de l'île 3D...</p>
      </div>
    </div>
  ),
});

export default function SignUp() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas!");
      return;
    }
    
    if (formData.password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères");
      return;
    }
    
    if (!formData.acceptTerms) {
      setError("Veuillez accepter les conditions d'utilisation");
      return;
    }
    
    setLoading(true);
    
    try {
      // For dummy signup: automatically sign in after "creating" account
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (!result?.error) {
        // Successful signup and login - redirect to dashboard
        router.push("/dashboard");
      } else {
        setError("Une erreur est survenue. Veuillez réessayer.");
      }
    } catch (error) {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - 3D Island */}
      <div
        className="hidden lg:flex w-1/2 relative items-center justify-center"
        style={{
          background: "var(--color-lavender-mist)",
        }}
      >
        <div className="absolute top-6 left-6 z-10">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <img src="/logo.png" alt="KidCrafter" className="h-8 w-auto" />
          </Link>
        </div>
        
        <div className="w-full h-full">
          <IslandCanvas />
        </div>
      </div>

      {/* Right side - Form */}
      <div
        className="w-full lg:w-1/2 flex items-center justify-center px-8 lg:px-16 py-12 relative"
        style={{
          background: "white",
        }}
      >
        <div className="absolute top-6 left-6">
          <Link 
            href="/" 
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.875rem",
            }}
          >
            <svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M15 19l-7-7 7-7" 
              />
            </svg>
            <span>Retour</span>
          </Link>
        </div>

        <div className="w-full max-w-md space-y-6">
          <div className="text-center">
            <h2
              className="text-3xl font-bold"
              style={{
                fontFamily: "var(--font-heading)",
                color: "#111827",
                marginBottom: "0.5rem",
              }}
            >
              Bienvenue ! 🚀
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                color: "#4b5563",
                fontSize: "var(--text-body)",
              }}
            >
              Crée ton compte pour commencer l'aventure
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200">
              <p className="text-sm text-red-600 text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium mb-2"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "#111827",
                }}
              >
                Nom complet
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                style={{
                  borderColor: "#e5e7eb",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-body)",
                  color: "#111827",
                  transition: "var(--transition-fast)",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-lilac)";
                  e.currentTarget.style.boxShadow = `0 0 0 3px rgba(167, 139, 250, 0.1)`;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e5e7eb";
                  e.currentTarget.style.boxShadow = "none";
                }}
                placeholder="Jean Dupont"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "#111827",
                }}
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                style={{
                  borderColor: "#e5e7eb",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-body)",
                  color: "#111827",
                  transition: "var(--transition-fast)",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-lilac)";
                  e.currentTarget.style.boxShadow = `0 0 0 3px rgba(167, 139, 250, 0.1)`;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e5e7eb";
                  e.currentTarget.style.boxShadow = "none";
                }}
                placeholder="email@exemple.com"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-2"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "#111827",
                }}
              >
                Mot de passe
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                style={{
                  borderColor: "#e5e7eb",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-body)",
                  color: "#111827",
                  transition: "var(--transition-fast)",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-lilac)";
                  e.currentTarget.style.boxShadow = `0 0 0 3px rgba(167, 139, 250, 0.1)`;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e5e7eb";
                  e.currentTarget.style.boxShadow = "none";
                }}
                placeholder="••••••••"
              />
              <p
                className="mt-1 text-xs"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "#6b7280",
                }}
              >
                Minimum 8 caractères
              </p>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium mb-2"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "#111827",
                }}
              >
                Confirme ton mot de passe
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2"
                style={{
                  borderColor: "#e5e7eb",
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-body)",
                  color: "#111827",
                  transition: "var(--transition-fast)",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-lilac)";
                  e.currentTarget.style.boxShadow = `0 0 0 3px rgba(167, 139, 250, 0.1)`;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#e5e7eb";
                  e.currentTarget.style.boxShadow = "none";
                }}
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-start">
              <input
                id="acceptTerms"
                name="acceptTerms"
                type="checkbox"
                checked={formData.acceptTerms}
                onChange={handleChange}
                required
                className="mt-1 rounded"
                style={{
                  borderColor: "#e5e7eb",
                  marginRight: "0.5rem",
                }}
              />
              <label
                htmlFor="acceptTerms"
                className="text-sm"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "#4b5563",
                }}
              >
                J'accepte les{" "}
                <a
                  href="#"
                  className="hover:underline"
                  style={{
                    color: "var(--color-lilac)",
                  }}
                >
                  conditions d'utilisation
                </a>{" "}
                et la{" "}
                <a
                  href="#"
                  className="hover:underline"
                  style={{
                    color: "var(--color-lilac)",
                  }}
                >
                  politique de confidentialité
                </a>
              </label>
            </div>

            <div style={{ marginTop: "1.5rem" }}>
              <Button3D type="submit" variant="primary" fullWidth disabled={loading}>
                {loading ? "Création..." : "Créer mon compte"}
              </Button3D>
            </div>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" style={{ borderColor: "#e5e7eb" }}></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span
                className="px-4 bg-white"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "#6b7280",
                }}
              >
                Ou inscris-toi avec
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              className="flex items-center justify-center py-2.5 border rounded-lg hover:bg-gray-50"
              style={{
                borderColor: "#e5e7eb",
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
                transition: "var(--transition-fast)",
              }}
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </button>
            <button
              className="flex items-center justify-center py-2.5 border rounded-lg hover:bg-gray-50"
              style={{
                borderColor: "#e5e7eb",
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
                transition: "var(--transition-fast)",
              }}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.164 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              GitHub
            </button>
          </div>

          <p
            className="text-center"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.875rem",
              color: "#374151",
            }}
          >
            Déjà un compte?{" "}
            <Link
              href="/signin"
              className="font-semibold hover:underline"
              style={{
                color: "var(--color-lilac)",
                transition: "var(--transition-fast)",
              }}
            >
              Connecte-toi
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}