"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, CheckCircle, Shield } from "lucide-react";

export default function LandingPage() {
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
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Services",
          id: "/services",
        },
        {
          name: "Portfolio",
          id: "/portfolio",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="CREATIQ"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="On ne fait pas des sites, on fait des marques / We don't build websites, we build brands."
      description="Agence web à Montréal spécialisée pour les entreprises locales. Votre vision, notre code / Montreal web agency specialized for local businesses. Your vision, our code."
      buttons={[
        {
          text: "Voir nos projets / See our work",
          href: "/portfolio",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/brutalist-inspiration-architecture-background_23-2149162901.jpg"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Votre vision, notre code."
      description={[
        "Creatiq est une agence basée à Montréal dédiée à la transformation numérique des entreprises locales.",
        "We combine high-end aesthetic with robust code to help Montreal businesses dominate their niche.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Web Development",
          description: "High-performance coding.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-futuristic-illustration-with-flowing-cyber-dots_1048-11939.jpg",
        },
        {
          title: "Brand Strategy",
          description: "Building identities.",
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-intelligence-secure-operations-center-with-usa-flag-big-screen_482257-105777.jpg",
        },
        {
          title: "UX/UI Design",
          description: "Minimalist digital experiences.",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-formed-by-color-dissolving-water_1112-1924.jpg",
        },
      ]}
      title="Expertises"
      description="Des solutions sur mesure pour chaque type d'entreprise."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "100%",
          title: "Satisfaction",
          description: "Client success rates.",
          icon: CheckCircle,
        },
        {
          id: "m2",
          value: "50+",
          title: "Mockups",
          description: "Design concepts created.",
          icon: Award,
        },
        {
          id: "m3",
          value: "6",
          title: "Sectors",
          description: "Industries served.",
          icon: Shield,
        },
      ]}
      title="Nos résultats"
      description="Des chiffres qui témoignent de notre savoir-faire local."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "Owner",
          company: "Plumbing Co.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-businesswoman-office_23-2148452664.jpg",
        },
        {
          id: "2",
          name: "Marc L.",
          role: "CEO",
          company: "Restaurant Inc.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-attractive-caucasian-man-white-wall_176420-7271.jpg",
        },
        {
          id: "3",
          name: "Chloe T.",
          role: "Manager",
          company: "Boutique",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-modern-apartment-with-elegant-interior-design-generated-by-ai_188544-33483.jpg",
        },
        {
          id: "4",
          name: "David G.",
          role: "Owner",
          company: "Gym Montreal",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-posing-black-white-side-view_23-2149411422.jpg",
        },
        {
          id: "5",
          name: "Julie B.",
          role: "Founder",
          company: "Salon Luxe",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-thinking-about-business-while-holding-hand-chin-isolated-dark-background_613910-6611.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "50+",
          label: "Projects",
        },
        {
          value: "100%",
          label: "Quality",
        },
        {
          value: "6+",
          label: "Industries",
        },
      ]}
      title="Ils nous font confiance"
      description="Une satisfaction garantie pour tous nos clients."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Services",
              href: "/services",
            },
            {
              label: "Portfolio",
              href: "/portfolio",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="CREATIQ"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
