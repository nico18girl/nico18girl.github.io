// ─────────────────────────────────────────────────────────────
//  YOUR SITE SETTINGS — the one file for "who I am"
//  Change these and the header, footer, home page, and browser
//  tab titles all update. (Your bio lives in src/content/pages/about.md)
// ─────────────────────────────────────────────────────────────

export const site = {
  // Shown in the header, footer, and browser tab
  name: "Nicollette Dunn",

  // The big line on the home page. One sentence about what you make.
  tagline: "An artist making things worth looking at.",

  // A short paragraph under the tagline
  intro:
    "Student at the University of Colorado Boulder for Immersive Media Practices | Aspiring film producer and media creator.",

  // Used by search engines and when your link is shared (keep it under ~160 characters)
  description: "Portfolio of Nicollette Dunn — selected media and production work.",

  // Shown in the footer. Delete the line if you'd rather not show an email.
  email: "",

  // Top navigation. Add a page to src/pages/, then add a line here to link to it.
  nav: [
    { label: "Films", href: "/work" },
    { label: "Photographs", href: "/photographs" },
    { label: "Social Media", href: "/social-media" },
    { label: "About", href: "/about" },
  ],

  // Footer links. Add, remove, or rename freely.
  social: [
    
    
  ] as { label: string; url: string }[],
};
