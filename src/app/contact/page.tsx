"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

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

  <div id="contact-page-form" data-section="contact-page-form">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Prenons contact"
      description="Discutons de votre projet."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Nom / Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Votre message...",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/business-owner-working-their-strategy_23-2149241282.jpg"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Prêt à collaborer?"
      description={[
        "Montréal est notre terrain de jeu.",
        "Discutons de vos besoins spécifiques lors d'une première consultation gratuite.",
      ]}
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
