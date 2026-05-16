"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function ServicesPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeLargeTitles"
        background="circleGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        { name: "Home", id: "/" },
        { name: "Services", id: "/services" },
        { name: "Portfolio", id: "/portfolio" },
        { name: "Contact", id: "/contact" },
      ]}
      brandName="CREATIQ"
      button={{ text: "Contact", href: "/contact" }}
    />
  </div>

  <div id="feature" data-section="feature">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      title="Nos Services"
      description="Solutions numériques complètes pour propulser votre entreprise."
      features={[
        { title: "Front-end Design", description: "Interfaces utilisateur modernes et intuitives.", imageSrc: "http://img.b2bpic.net/free-photo/3d-render-modern-particle-flow-background-with-cyber-dots_1048-15365.jpg" },
        { title: "Back-end Coding", description: "Développement robuste et scalable pour vos applications.", imageSrc: "http://img.b2bpic.net/free-photo/3d-digital-background-with-connecting-lines-dots_1048-11639.jpg" },
        { title: "E-commerce Integration", description: "Solutions de vente en ligne performantes et sécurisées.", imageSrc: "http://img.b2bpic.net/free-photo/cyber-intelligence-secure-operations-center-with-usa-flag-big-screen_482257-105777.jpg?_wi=2" },
        { title: "SEO Optimization", description: "Amélioration de votre visibilité sur les moteurs de recherche.", imageSrc: "http://img.b2bpic.net/free-photo/abstract-formed-by-color-dissolving-water_1112-1924.jpg?_wi=2" },
        { title: "Site Maintenance", description: "Assistance continue pour garantir la performance et la sécurité.", imageSrc: "http://img.b2bpic.net/free-photo/brutalist-inspiration-architecture-background_23-2149162901.jpg?_wi=2" },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Processus"
      description={[
        "Chaque projet suit une méthodologie rigoureuse.",        "De la conception au déploiement, nous accompagnons chaque étape." 
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        { items: [{ label: "Services", href: "/services" }, { label: "Portfolio", href: "/portfolio" }, { label: "Contact", href: "/contact" }] },
        { items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }] },
      ]}
      logoText="CREATIQ"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}