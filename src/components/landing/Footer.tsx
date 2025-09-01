"use client";

/**
 * Footer component - Site footer with links and info
 * @returns {JSX.Element} Footer with navigation and contact info
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: "Fonctionnalités", href: "#features" },
      { label: "Tarifs", href: "#pricing" },
      { label: "Démo", href: "#demo" },
      { label: "FAQ", href: "#faq" }
    ],
    company: [
      { label: "À propos", href: "#about" },
      { label: "Équipe", href: "#team" },
      { label: "Blog", href: "#blog" },
      { label: "Contact", href: "#contact" }
    ],
    resources: [
      { label: "Documentation", href: "#docs" },
      { label: "Tutoriels", href: "#tutorials" },
      { label: "Support", href: "#support" },
      { label: "API", href: "#api" }
    ],
    legal: [
      { label: "Confidentialité", href: "#privacy" },
      { label: "CGU", href: "#terms" },
      { label: "Cookies", href: "#cookies" },
      { label: "Licence", href: "#license" }
    ]
  };

  return (
    <footer 
      className="py-12"
      style={{ 
        background: "#1a1a2e",
        color: "white"
      }}
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-1">
            <h3 
              className="text-2xl font-bold mb-4"
              style={{ 
                fontFamily: "var(--font-heading)",
                color: "var(--color-peachy-orange)"
              }}
            >
              KidCrafter
            </h3>
            <p className="opacity-80 text-sm">
              La plateforme ludique pour 
              apprendre à coder dès le plus 
              jeune âge.
            </p>
            <div className="flex gap-4 mt-4">
              {["📧", "🐦", "📱", "💬"].map((icon, i) => (
                <button
                  key={i}
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(255, 255, 255, 0.1)",
                    transition: "var(--transition-fast)"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--color-peachy-orange)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3 opacity-90">Produit</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link, i) => (
                <li key={i}>
                  <a 
                    href={link.href}
                    className="opacity-70 hover:opacity-100 text-sm"
                    style={{ transition: "var(--transition-fast)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 opacity-90">Entreprise</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, i) => (
                <li key={i}>
                  <a 
                    href={link.href}
                    className="opacity-70 hover:opacity-100 text-sm"
                    style={{ transition: "var(--transition-fast)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 opacity-90">Ressources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, i) => (
                <li key={i}>
                  <a 
                    href={link.href}
                    className="opacity-70 hover:opacity-100 text-sm"
                    style={{ transition: "var(--transition-fast)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 opacity-90">Légal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, i) => (
                <li key={i}>
                  <a 
                    href={link.href}
                    className="opacity-70 hover:opacity-100 text-sm"
                    style={{ transition: "var(--transition-fast)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div 
          className="pt-8 mt-8 text-center opacity-70 text-sm"
          style={{ 
            borderTop: "1px solid rgba(255, 255, 255, 0.1)"
          }}
        >
          <p>
            © {currentYear} KidCrafter - Projet Epitech. 
            Tous droits réservés.
          </p>
          <p className="mt-2">
            Développé avec passion par l'équipe KidCrafter 
          </p>
        </div>
      </div>
    </footer>
  );
}