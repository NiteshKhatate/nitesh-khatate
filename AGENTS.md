# AGENTS.md

## Project: Nitesh Khatate --- Resume Website

This document defines the rules for AI coding agents and developers
working in this repository. Follow these instructions unless the user
explicitly changes a requirement.

## 1. Product goals

Build a polished, responsive, single-page personal portfolio/resume
website for Nitesh Khatate, based on the supplied five-page resume PDF.

The website must: - Present the resume as a navigable, single-page
experience. - Include a retractable left-side dashboard/sidebar. -
Provide navigation to the resume sections: Home, Summary, Experience,
Projects, Skills, Education, and Personal Details/Contact. - Render page
content with Next.js server-side rendering. - Keep all resume content in
local JSON files. - Work without a backend, database, authentication, or
external content API.

Do not invent experience, dates, achievements, metrics, qualifications,
or technologies. Preserve the meaning of the supplied resume. Content
improvements for readability must not change factual claims.

## 2. Required technology

-   Next.js using the App Router.
-   TypeScript with strict type checking.
-   React Server Components by default.
-   Client Components only where browser interaction is required.
-   CSS Modules, global CSS, or the styling system explicitly selected
    by the project owner. Do not add a UI framework without approval.
-   Local JSON files as the source of resume content.

Use the package manager and versions already established in the
repository. Do not replace package managers or perform broad dependency
upgrades without approval.

## 3. Architecture rules

### Rendering

-   The page must be rendered on the server by Next.js.
-   Prefer Server Components for the page, section content, and data
    loading.
-   The sidebar may be a Client Component because it needs open/close
    state and mobile interaction.
-   Keep client-side JavaScript limited to interactions such as sidebar
    toggling, active-section indication, and smooth navigation.
-   Do not add `"use client"` to the root page or layout merely to
    support the sidebar.
-   Do not use `useEffect` to fetch the resume JSON. Load local JSON on
    the server.
-   Do not describe a client-side-only static SPA as SSR.

### Data

-   JSON files are the canonical source of all resume content.
-   Keep data separate from presentation components.
-   Use typed data models/interfaces for the JSON structures.
-   Validate or safely handle missing optional values. Do not silently
    fabricate replacement content.
-   Do not duplicate resume text in components when it belongs in JSON.
-   Do not create API routes or route handlers to serve local JSON.
-   Do not introduce a database, CMS, backend service, or remote data
    dependency.

### Single-page navigation

-   Use one primary route (`/`) containing all resume sections.
-   Give each section a stable, unique `id`.
-   Sidebar links should navigate to section anchors on the same page.
-   Support keyboard navigation and visible focus states.
-   On narrow screens, the sidebar should behave as an accessible drawer
    or collapsible panel.
-   Closing the mobile drawer after a navigation selection is expected.
-   Do not create separate routes for Projects, Skills, Experience, or
    other resume sections.

## 4. Resume content source of truth

Use the supplied resume PDF as the content authority. Its sections and
information are:

### Identity and profile

-   Name: Nitesh Nitin Khatate
-   Professional profile: Senior Fullstack Developer
-   Experience statement: 8+ years
-   LinkedIn: `https://www.linkedin.com/in/nitesh-khatate-5b874278/`
-   Email and phone are present in the supplied PDF. Keep them in the
    data file, but make the public display configurable.
-   For public display, prefer city/region-level location (Virar,
    Maharashtra, India) rather than publishing a full residential street
    address by default.

### Summary

Use the resume's professional summary and Core Competencies. Do not
upgrade the experience statement or add unsubstantiated claims.

### Experience

-   MND Solutions --- Fullstack Developer --- May 2022 to Present ---
    Mumbai.
-   Studysid Edutech Solutions --- Software Developer --- December 2017
    to April 2022 --- Mumbai.

Preserve the role descriptions and bullet points from the PDF.

### Projects

Include all projects appearing in the PDF: 1. Holocene 2. Aionios Alpha
System 3. Bread Payments 4. Studysid 5. Petcare 6. Student's Book Depot
7. My Next Developer 8. Splitly

Keep each project's description, contribution bullets, and technology
list associated with the correct project. The resume uses a mixture of
present and past tense; do not change project status in a way that
changes its meaning.

### Skills

Preserve the resume's skill groupings: - Programming - Frontend -
Backend - Databases - ORM - DevOps & Deployment - AI Tools -
Methodologies - Developer Tools

### Education

-   Mumbai University --- B.Sc. Computer Science --- 2009--2012 ---
    Mumbai.
-   Pune University --- MCA --- 2013--2015 --- Pune.

### Personal details/contact

Present professional contact methods (email, phone, LinkedIn) only when
enabled in the content data. Do not expose a full home address by
default.

## 5. Suggested repository structure

Keep the repository straightforward. The exact structure may be adjusted
if the existing project already has a sound equivalent.

``` text
.
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   └── PageShell.tsx
│   │   ├── sections/
│   │   │   ├── HomeSection.tsx
│   │   │   ├── SummarySection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   ├── EducationSection.tsx
│   │   │   └── ContactSection.tsx
│   │   └── ui/
│   ├── data/
│   │   ├── personal.json
│   │   ├── summary.json
│   │   ├── experience.json
│   │   ├── projects.json
│   │   ├── skills.json
│   │   └── education.json
│   ├── lib/
│   │   └── resume.ts
│   └── types/
│       └── resume.ts
├── AGENTS.md
├── Build_plan.md
├── system-design.md
└── ...
```

If the repository uses a root-level `app/` directory rather than
`src/app/`, keep that convention consistently.

## 6. Code quality

-   Use TypeScript; avoid `any`.
-   Prefer small, focused components with clear props.
-   Use semantic HTML (`header`, `nav`, `main`, `section`, `article`,
    `footer`).
-   Use stable keys when rendering arrays.
-   Keep data access in a small server-side data module.
-   Avoid unnecessary abstractions and premature generalisation.
-   Keep dependencies minimal.
-   Avoid inline styles for large styling systems; use the project's
    chosen styling approach consistently.
-   Ensure the application builds without TypeScript or lint errors.

## 7. Accessibility and responsive design

-   Sidebar controls must be real buttons with accessible names and
    `aria-expanded`/`aria-controls` where appropriate.
-   Navigation must use links to section IDs.
-   Provide visible keyboard focus.
-   Ensure text/background contrast is sufficient.
-   Respect reduced-motion preferences.
-   Do not rely on colour alone to convey active navigation.
-   The layout must work on desktop, tablet, and mobile.
-   Prevent the sidebar from obscuring content or trapping keyboard
    focus.

## 8. Performance and SEO

-   Use server rendering for initial page content.
-   Avoid unnecessary client-side state and hydration.
-   Use optimized local assets if images are introduced.
-   Set a meaningful page title and metadata.
-   Use a logical heading hierarchy and descriptive section labels.
-   Do not load large animation or icon libraries for minor UI details.

## 9. Content and privacy safeguards

-   The supplied PDF is the authority for resume facts.
-   Do not invent project links, employer links, certifications, profile
    photos, social accounts, or quantified outcomes.
-   Do not publish the full residential address by default.
-   Keep personal contact fields configurable in JSON so the owner can
    choose what to publish.
-   Do not add a contact form that implies backend submission. A
    `mailto:` link is acceptable.

## 10. Definition of done

A change is complete when: - The app starts and builds successfully. -
The homepage renders all intended resume sections from local JSON. -
Initial page content is server-rendered. - Sidebar collapse/expand works
on desktop and mobile. - Sidebar navigation scrolls to the correct
section. - The interface is keyboard accessible and responsive. - No
backend, database, API fetching, or authentication has been
introduced. - No unsupported resume claims have been added. - No
TypeScript, lint, or console errors remain.
