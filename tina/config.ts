import { defineConfig } from "tinacms";

export default defineConfig({
  branch: process.env.GITHUB_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || "main",
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  build: { outputFolder: "admin", publicFolder: "public" },
  media: { tina: { mediaRoot: "uploads", publicFolder: "public" } },
  schema: {
    collections: [
      {
        name: "siteSettings", label: "Site settings", path: "content/settings", format: "json",
        fields: [
          { type: "string", name: "siteTitle", label: "Site title" },
          { type: "image", name: "logo", label: "Approved logo asset" },
          { type: "string", name: "contactEmail", label: "Verified public email" },
          { type: "string", name: "socialLinks", label: "Verified social links", list: true },
          { type: "string", name: "footerText", label: "Footer text", ui: { component: "textarea" } },
          { type: "boolean", name: "approved", label: "Approved for publication" }
        ]
      },
      {
        name: "home", label: "Homepage", path: "content/home", format: "json",
        fields: [
          { type: "string", name: "language", label: "Language", options: ["en", "bn"] },
          { type: "string", name: "eyebrow", label: "Eyebrow" },
          { type: "string", name: "title", label: "Hero title", required: true, ui: { component: "textarea" } },
          { type: "string", name: "summary", label: "Hero summary", required: true, ui: { component: "textarea" } },
          { type: "string", name: "archiveTitle", label: "Archive heading" },
          { type: "string", name: "archiveIntro", label: "Archive introduction", ui: { component: "textarea" } },
          { type: "string", name: "aboutTitle", label: "About heading" },
          { type: "string", name: "aboutText", label: "About text", ui: { component: "textarea" } },
          { type: "image", name: "aboutImage", label: "About section photo" },
          { type: "string", name: "aboutImageAlt", label: "About photo alternative text" },
          { type: "string", name: "aboutImageCaption", label: "About photo caption" },
          { type: "string", name: "contactTitle", label: "Contact heading" },
          { type: "string", name: "contactText", label: "Contact text", ui: { component: "textarea" } },
          { type: "object", name: "photos", label: "Archive photographs", list: true, fields: [
            { type: "string", name: "index", label: "Archive index" },
            { type: "string", name: "title", label: "Caption", required: true },
            { type: "string", name: "detail", label: "Description" },
            { type: "image", name: "image", label: "Photo", required: true },
            { type: "string", name: "alt", label: "Alternative text", required: true },
            { type: "string", name: "kind", label: "Layout", options: ["lead", "wide", "standard", "offset"] }
          ] }
        ]
      },
      {
        name: "page", label: "Pages", path: "content/pages", format: "json", fields: [
          { type: "string", name: "title", label: "Page title", required: true },
          { type: "string", name: "slug", label: "Route slug", required: true },
          { type: "string", name: "language", label: "Language", options: ["en", "bn"] },
          { type: "string", name: "eyebrow", label: "Section label" },
          { type: "string", name: "intro", label: "Introduction", ui: { component: "textarea" } },
          { type: "string", name: "body", label: "Page copy", ui: { component: "textarea" } },
          { type: "image", name: "heroImage", label: "Hero image" },
          { type: "string", name: "heroImageAlt", label: "Hero image alternative text" },
          { type: "object", name: "sections", label: "Page sections", list: true, fields: [
            { type: "string", name: "heading", label: "Section heading" },
            { type: "string", name: "body", label: "Section copy", ui: { component: "textarea" } },
            { type: "image", name: "image", label: "Section image" },
            { type: "string", name: "imageAlt", label: "Image alternative text" },
            { type: "string", name: "caption", label: "Image caption" }
          ] },
          { type: "object", name: "records", label: "Editorial records", list: true, fields: [
            { type: "string", name: "slug", label: "Optional record key" },
            { type: "string", name: "label", label: "Record title", required: true },
            { type: "string", name: "detail", label: "Record text", ui: { component: "textarea" } },
            { type: "string", name: "status", label: "Internal note (not shown publicly)" },
            { type: "string", name: "href", label: "Optional link URL" }
          ] },
          { type: "object", name: "photos", label: "Page photo grid", list: true, fields: [
            { type: "string", name: "index", label: "Photo index" },
            { type: "image", name: "image", label: "Photo", required: true },
            { type: "string", name: "alt", label: "Alternative text", required: true },
            { type: "string", name: "caption", label: "Caption" }
          ] },
          { type: "object", name: "links", label: "Page links", list: true, fields: [
            { type: "string", name: "label", label: "Link label", required: true },
            { type: "string", name: "href", label: "Link path or URL", description: "Start internal paths with /. External links may use https://, mailto:, or tel:.", required: true }
          ] },
          { type: "string", name: "status", label: "Optional page note (not shown publicly)" },
          { type: "string", name: "seoTitle", label: "SEO title" },
          { type: "string", name: "seoDescription", label: "SEO description", ui: { component: "textarea" } },
          { type: "string", name: "reviewStatus", label: "Review status", options: ["Draft", "In Review", "Approved", "Published", "Archived"] },
          { type: "boolean", name: "approved", label: "Approved for public release" }
        ]
      },
      {
        name: "activity", label: "Activities & Projects", path: "content/activities", format: "md", fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "slug", label: "Slug", required: true },
          { type: "string", name: "year", label: "Year" },
          { type: "datetime", name: "startDate", label: "Start date" },
          { type: "datetime", name: "endDate", label: "End date" },
          { type: "string", name: "location", label: "Location" },
          { type: "string", name: "category", label: "Category", options: ["Eid project", "Training", "Community activity", "Other"] },
          { type: "string", name: "summary", label: "Summary", ui: { component: "textarea" } },
          { type: "object", name: "gallery", label: "Photos", list: true, fields: [
            { type: "image", name: "image", label: "Photo" }, { type: "string", name: "alt", label: "Alternative text" }, { type: "string", name: "caption", label: "Caption" }, { type: "boolean", name: "consentApproved", label: "Photo permission confirmed" }
          ] },
          { type: "string", name: "reviewStatus", label: "Review status", options: ["Draft", "In Review", "Approved", "Published", "Archived"] },
          { type: "boolean", name: "approved", label: "Approved for public release" }
        ]
      },
      {
        name: "galleryItem", label: "Gallery items", path: "content/gallery", format: "md", fields: [
          { type: "image", name: "image", label: "Image", required: true },
          { type: "string", name: "alt", label: "Descriptive alternative text", required: true },
          { type: "string", name: "caption", label: "Caption", required: true },
          { type: "string", name: "activity", label: "Related activity" },
          { type: "datetime", name: "date", label: "Verified date" },
          { type: "string", name: "source", label: "Photographer or source" },
          { type: "boolean", name: "consentApproved", label: "Photo permission confirmed" },
          { type: "string", name: "reviewStatus", label: "Review status", options: ["Draft", "In Review", "Approved", "Published", "Archived"] },
          { type: "boolean", name: "approved", label: "Approved for public release" }
        ]
      },
      {
        name: "leadershipEntry", label: "Youth Leaders’ Honour Board", path: "content/leadership", format: "md", fields: [
          { type: "string", name: "slug", label: "Profile URL slug", required: true },
          { type: "number", name: "sortOrder", label: "Board order", required: true },
          { type: "string", name: "displayName", label: "Name as approved for publication", required: true },
          { type: "string", name: "roleTitle", label: "Role / board label", required: true },
          { type: "string", name: "termStart", label: "Service start date (verified text)" },
          { type: "string", name: "termEnd", label: "Service end date (verified text)" },
          { type: "boolean", name: "currentTerm", label: "Current leadership term", description: "Set only after the current roster and term are formally confirmed." },
          { type: "string", name: "summary", label: "Board note", ui: { component: "textarea" } },
          { type: "string", name: "biography", label: "Approved leadership profile", ui: { component: "textarea" } },
          { type: "image", name: "portrait", label: "Portrait" },
          { type: "boolean", name: "nameApproved", label: "Name and leadership term verified" },
          { type: "boolean", name: "biographyConsent", label: "Biography consent confirmed" },
          { type: "boolean", name: "portraitConsent", label: "Portrait permission confirmed" },
          { type: "string", name: "reviewStatus", label: "Review status", options: ["Draft", "In Review", "Approved", "Published", "Archived"] },
          { type: "boolean", name: "approved", label: "Approved for public release" }
        ]
      },
      {
        name: "person", label: "People & Roles", path: "content/people", format: "md", fields: [
          { type: "string", name: "slug", label: "Profile route ID", required: true },
          { type: "string", name: "displayName", label: "Display name", required: true },
          { type: "string", name: "role", label: "Approved role" },
          { type: "string", name: "status", label: "Record type", options: ["Historical", "Current", "Senior volunteer"] },
          { type: "datetime", name: "termStart", label: "Term start" },
          { type: "datetime", name: "termEnd", label: "Term end" },
          { type: "string", name: "biography", label: "Approved biography", ui: { component: "textarea" } },
          { type: "image", name: "portrait", label: "Portrait" },
          { type: "boolean", name: "biographyConsent", label: "Biography consent confirmed" },
          { type: "boolean", name: "portraitConsent", label: "Portrait permission confirmed" },
          { type: "string", name: "reviewStatus", label: "Review status", options: ["Draft", "In Review", "Approved", "Published", "Archived"] },
          { type: "boolean", name: "approved", label: "Approved for public release" }
        ]
      },
      {
        name: "roleAssignment", label: "Committee role assignments", path: "content/role-assignments", format: "md", fields: [
          { type: "string", name: "term", label: "Committee term" },
          { type: "string", name: "roleTitle", label: "Approved role title", required: true },
          { type: "string", name: "person", label: "Related person record" },
          { type: "string", name: "department", label: "Department" },
          { type: "datetime", name: "startDate", label: "Start date" },
          { type: "datetime", name: "endDate", label: "End date" },
          { type: "string", name: "approvalReference", label: "Approval reference" },
          { type: "string", name: "reviewStatus", label: "Review status", options: ["Draft", "In Review", "Approved", "Published", "Archived"] },
          { type: "boolean", name: "approved", label: "Approved for public release" }
        ]
      },
      {
        name: "department", label: "Departments", path: "content/departments", format: "md", fields: [
          { type: "string", name: "name", label: "Approved department name", required: true },
          { type: "string", name: "abbreviation", label: "Approved abbreviation" },
          { type: "string", name: "description", label: "Public description", ui: { component: "textarea" } },
          { type: "number", name: "sortOrder", label: "Display order" },
          { type: "boolean", name: "active", label: "Active" },
          { type: "string", name: "reviewStatus", label: "Review status", options: ["Draft", "In Review", "Approved", "Published", "Archived"] },
          { type: "boolean", name: "approved", label: "Approved for public release" }
        ]
      },
      {
        name: "externalLink", label: "External links", path: "content/external-links", format: "md", fields: [
          { type: "string", name: "label", label: "Link label", required: true },
          { type: "string", name: "url", label: "URL", required: true },
          { type: "string", name: "destinationType", label: "Type", options: ["Social", "Report", "Partner", "Other"] },
          { type: "datetime", name: "lastChecked", label: "Last checked" },
          { type: "string", name: "reviewStatus", label: "Review status", options: ["Draft", "In Review", "Approved", "Published", "Archived"] },
          { type: "boolean", name: "approved", label: "Verified and approved" }
        ]
      },
      {
        name: "notice", label: "Notices & Youth Orders", path: "content/notices", format: "md", fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "reference", label: "Reference" },
          { type: "datetime", name: "date", label: "Publication date" },
          { type: "string", name: "summary", label: "Summary", ui: { component: "textarea" } },
          { type: "string", name: "file", label: "Public document path", description: "Path to the approved public document in the repository." },
          { type: "string", name: "reviewStatus", label: "Review status", options: ["Draft", "In Review", "Approved", "Published", "Archived"] },
          { type: "boolean", name: "approved", label: "Approved for publication", description: "Only approved notices should be linked publicly." }
        ]
      },
      {
        name: "governanceDocument", label: "Governance documents", path: "content/governance", format: "md", fields: [
          { type: "string", name: "title", label: "Document title", required: true },
          { type: "string", name: "documentType", label: "Document type", options: ["Governance manual", "SOP", "Rules", "Other"] },
          { type: "string", name: "version", label: "Version / effective date" },
          { type: "string", name: "file", label: "Approved public document path" },
          { type: "boolean", name: "publicReleaseApproved", label: "Public release authorized" },
          { type: "string", name: "reviewStatus", label: "Review status", options: ["Draft", "In Review", "Approved", "Published", "Archived"] },
          { type: "boolean", name: "approved", label: "Approved for publication" }
        ]
      }
    ]
  }
});
