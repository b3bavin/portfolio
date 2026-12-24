import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/nav";
import { LoadingScreen } from "@/components/portfolio/loading-screen";
import { Hero } from "@/components/portfolio/hero";
import {
  About, Education, Skills, Projects, Blog, Certifications, CodingProfiles, Experience, Contact, Footer,
} from "@/components/portfolio/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bavinbala B — Full Stack Developer & CSE Student" },
      { name: "description", content: "Portfolio of Bavinbala B, Full Stack Developer and 3rd-year B.E. CSE student at PSVPEC Chennai. Projects, skills, certifications and contact." },
      { property: "og:title", content: "Bavinbala B — Full Stack Developer" },
      { property: "og:description", content: "Full Stack Developer & CSE student at PSVPEC, Chennai. Building elegant, performant web experiences." },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { property: "og:locale", content: "en_US" },
      { property: "profile:first_name", content: "Bavinbala" },
      { property: "profile:last_name", content: "B" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Bavinbala B — Full Stack Developer" },
      { name: "twitter:description", content: "Full Stack Developer & CSE student at PSVPEC, Chennai. Projects, skills, certifications." },
      { name: "twitter:creator", content: "@bavinbala" },
      { name: "keywords", content: "Bavinbala B, Full Stack Developer, React, TypeScript, Python, Portfolio, PSVPEC, Chennai, CSE Student, Web Developer" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Bavinbala B",
          jobTitle: "Full Stack Developer",
          description: "Full Stack Developer and 3rd-year B.E. CSE student at PSVPEC, Chennai.",
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Prince Shri Venkateshwara Padmavathy Engineering College",
          },
          address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
          knowsAbout: ["Full Stack Development", "React", "TypeScript", "Python", "Data Structures", "Algorithms", "Cloud Computing"],
          sameAs: [
            "https://github.com/b3bavin",
            "https://www.linkedin.com/in/bavinbala-b-a31418330",
            "https://codolio.com/",
          ],
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            name: "Microsoft Azure Fundamentals (AZ-900)",
            credentialCategory: "certification",
            recognizedBy: { "@type": "Organization", name: "Microsoft" },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Bavinbala B — Portfolio",
          url: "/",
          author: { "@type": "Person", name: "Bavinbala B" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Projects",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              item: {
                "@type": "SoftwareApplication",
                name: "Expense Tracker",
                applicationCategory: "FinanceApplication",
                operatingSystem: "Windows, macOS, Linux",
                description: "Desktop expense-tracking application with data visualization and analytics.",
                programmingLanguage: ["Python"],
              },
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "/" },
            { "@type": "ListItem", position: 2, name: "About", item: "/#about" },
            { "@type": "ListItem", position: 3, name: "Skills", item: "/#skills" },
            { "@type": "ListItem", position: 4, name: "Projects", item: "/#projects" },
            { "@type": "ListItem", position: 5, name: "Certifications", item: "/#certifications" },
            { "@type": "ListItem", position: 6, name: "Contact", item: "/#contact" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Bavinbala B",
          url: "/#contact",
          mainEntity: {
            "@type": "Person",
            name: "Bavinbala B",
            email: "bavinbala2006@outlook.com",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <LoadingScreen />
      <Nav />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Blog />
        <Certifications />
        <CodingProfiles />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
