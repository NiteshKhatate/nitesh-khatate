# System Design --- Nitesh Khatate Resume Website

## 1. Overview

The application is a single-page personal resume/portfolio website built
with Next.js and TypeScript.

It presents the content of the supplied resume PDF in a modern web
layout. A retractable dashboard on the left provides in-page navigation.
Each content section is populated from a dedicated local JSON file.

There is no backend, database, authentication system, or external
content API.

## 2. Goals and constraints

### Goals

-   Present the complete resume in a clear, scannable format.
-   Provide persistent, easy-to-use section navigation.
-   Support desktop, tablet, and mobile layouts.
-   Render initial content on the server.
-   Keep content easy to maintain through JSON files.
-   Keep client-side JavaScript small and purposeful.

### Constraints

-   One public route: `/`.
-   Next.js App Router.
-   TypeScript.
-   Local JSON data only.
-   No backend or database.
-   No runtime calls to external content APIs.

## 3. High-level architecture

``` text
Browser
  |
  | GET /
  v
Next.js App Router
  |
  +--> Root Layout (Server Component)
  |
  +--> Home Page (Server Component)
         |
         +--> Resume Data Access (server-side)
         |      |
         |      +--> personal.json
         |      +--> summary.json
         |      +--> experience.json
         |      +--> projects.json
         |      +--> skills.json
         |      +--> education.json
         |
         +--> Page Shell (Server Component)
                |
                +--> Sidebar (Client Component)
                |      +--> collapse / expand
                |      +--> mobile drawer
                |      +--> in-page anchor navigation
                |
                +--> Resume Sections (Server Components)
                       +--> Home
                       +--> Summary
                       +--> Experience
                       +--> Projects
                       +--> Skills
                       +--> Education
                       +--> Personal Details / Contact
```

The server loads local JSON and renders the resume sections into the
initial HTML. The sidebar is interactive and hydrates on the client. The
resume content itself does not need client-side fetching.

## 4. Technology design

  Concern        Choice
  -------------- --------------------------------------------
  Framework      Next.js App Router
  Language       TypeScript
  UI             React
  Rendering      Server Components / SSR
  Data storage   Local JSON files
  Styling        CSS Modules or global CSS
  Navigation     In-page anchor links
  Backend        Not used
  Database       Not used
  API routes     Not used
  Deployment     Compatible with a Next.js hosting platform

Use the current stable project-compatible versions when the repository
is created. Avoid adding dependencies unless they provide a clear
benefit.

## 5. Rendering strategy

### Server-rendered content

The root page should remain a Server Component. It imports or reads the
local JSON data on the server and passes the relevant data to section
components.

Conceptual example:

``` tsx
// src/app/page.tsx
import { getResumeData } from "@/lib/resume";

export default function HomePage() {
  const resume = getResumeData();

  return (
    <PageShell>
      <HomeSection data={resume.personal} />
      <SummarySection data={resume.summary} />
      <ExperienceSection data={resume.experience} />
      <ProjectsSection data={resume.projects} />
      <SkillsSection data={resume.skills} />
      <EducationSection data={resume.education} />
      <ContactSection data={resume.personal} />
    </PageShell>
  );
}
```

The example illustrates the intended composition; adapt the
implementation to the actual data types and component interfaces. If the
data access function is asynchronous, await it in the page.

### Client-side components

Only components that need browser interaction should be Client
Components.

Expected client-side responsibilities: - Sidebar open/closed state. -
Mobile drawer visibility. - Optional active-section tracking. - Optional
smooth-scroll enhancement.

Do not fetch JSON from `useEffect`, and do not convert the full page to
a Client Component.

### SSR and caching note

The content is local and changes through code deployments. It does not
require live revalidation from a backend. A normal Next.js server render
using local imports or server-side file reads is sufficient. If the
deployment platform statically optimizes the route, configure the route
for dynamic rendering when request-time SSR is a strict requirement.
Confirm the resulting behaviour in the production build/deployment
environment.

## 6. Data design

### File layout

``` text
src/data/
├── personal.json
├── summary.json
├── experience.json
├── projects.json
├── skills.json
└── education.json
```

### `personal.json`

Suggested shape:

``` json
{
  "name": "Nitesh Nitin Khatate",
  "professionalTitle": "Senior Fullstack Developer",
  "location": "Virar, Maharashtra, India",
  "email": "nnkhatate@gmail.com",
  "phone": "9137348804",
  "linkedin": "https://www.linkedin.com/in/nitesh-khatate-5b874278/",
  "publicContact": {
    "showEmail": true,
    "showPhone": true,
    "showLocation": true,
    "showLinkedIn": true
  }
}
```

Do not add the full residential address to the public-facing data by
default. Contact visibility should be controlled through the
`publicContact` configuration.

### `summary.json`

Suggested shape:

``` json
{
  "description": "Senior Fullstack Developer with 8+ years of experience building scalable web applications using React, Next.js, TypeScript and modern frontend architectures. Experienced in developing enterprise SaaS products, financial platforms and logistics systems while collaborating across frontend, backend and DevOps teams. Passionate about performance optimisation, reusable component design and delivering intuitive user experiences.",
  "coreCompetencies": [
    "React",
    "Next.js",
    "TypeScript",
    "REST APIs",
    "Frontend Architecture",
    "Responsive UI",
    "Performance Optimization"
  ]
}
```

### `experience.json`

Suggested shape:

``` json
[
  {
    "id": "mnd-solutions",
    "company": "MND Solutions",
    "role": "Fullstack Developer",
    "location": "Mumbai",
    "startDate": "May 2022",
    "endDate": "Present",
    "highlights": [
      "Developed enterprise web applications using React, Next.js and TypeScript.",
      "Collaborated with backend engineers using NestJS and Supabase."
    ]
  },
  {
    "id": "studysid-edutech-solutions",
    "company": "Studysid Edutech Solutions",
    "role": "Software Developer",
    "location": "Mumbai",
    "startDate": "December 2017",
    "endDate": "April 2022",
    "highlights": [
      "Developed and maintained the company's flagship education platform, contributing to both frontend and backend development.",
      "Worked with PHP, CodeIgniter, MySQL, JavaScript, HTML, CSS, and Bootstrap to build scalable web applications.",
      "Implemented new features, resolved production issues, and enhanced existing modules based on business requirements."
    ]
  }
]
```

### `projects.json`

Suggested shape:

``` json
[
  {
    "id": "holocene",
    "name": "Holocene",
    "description": "Developing a web application that automates cross-border supply chain operations in the shipping industry. The platform offers real-time shipment tracking and streamlines delivery documentation, significantly improving delivery speed and efficiency.",
    "highlights": [
      "Contributed to the development of an enterprise logistics platform for cross-border shipment management.",
      "Built reusable React components, reducing duplicate UI implementation across multiple modules.",
      "Integrated backend APIs using NestJS.",
      "Worked with Prisma ORM and Supabase.",
      "Simplified shipment documentation workflow, reducing manual processing steps."
    ],
    "technologies": [
      "React",
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Frontegg",
      "Cursor AI",
      "JavaScript",
      "TypeScript",
      "React Query",
      "Formik",
      "Tailwind CSS"
    ]
  }
]
```

Use the same structure for all eight projects. The example above is only
one entry; populate the remaining seven using the PDF, retaining each
project's own description, highlights, and technologies.

### `skills.json`

Suggested shape:

``` json
[
  {
    "category": "Programming",
    "items": ["JavaScript", "TypeScript", "PHP"]
  },
  {
    "category": "Frontend",
    "items": ["React", "Next.js", "Tailwind CSS", "Material UI", "Bootstrap", "HTML5", "CSS3"]
  },
  {
    "category": "Backend",
    "items": ["NestJS", "Node.js", "Express.js", "CodeIgniter"]
  },
  {
    "category": "Databases",
    "items": ["PostgreSQL", "MySQL", "Supabase", "MongoDB"]
  },
  {
    "category": "ORM",
    "items": ["Prisma"]
  },
  {
    "category": "DevOps & Deployment",
    "items": ["Docker", "CI/CD", "Render", "Vercel"]
  },
  {
    "category": "AI Tools",
    "items": ["Claude AI", "Cursor AI", "GPT"]
  },
  {
    "category": "Methodologies",
    "items": ["Agile", "Scrum"]
  },
  {
    "category": "Developer Tools",
    "items": ["Git", "GitHub", "Postman", "Figma", "Jira"]
  }
]
```

### `education.json`

Suggested shape:

``` json
[
  {
    "id": "mumbai-university-bsc",
    "institution": "Mumbai University",
    "qualification": "B.Sc. Computer Science",
    "location": "Mumbai",
    "startYear": "2009",
    "endYear": "2012"
  },
  {
    "id": "pune-university-mca",
    "institution": "Pune University",
    "qualification": "MCA",
    "location": "Pune",
    "startYear": "2013",
    "endYear": "2015"
  }
]
```

These schemas are implementation guidance. Keep the final data faithful
to the PDF and adjust types if needed to preserve its exact information.

## 7. Type definitions and data access

Create shared TypeScript types in `src/types/resume.ts`.

Recommended types: - `PersonalInfo` - `PublicContactSettings` -
`ResumeSummary` - `ExperienceItem` - `Project` - `SkillGroup` -
`EducationItem` - `ResumeData`

Create `src/lib/resume.ts` as the single access point for resume data.
It should import the JSON files or read them on the server and return a
typed object.

Prefer static JSON imports for a small, bundled resume dataset. This
avoids runtime filesystem assumptions and works well across common
Next.js deployment environments. If server-side file reads are chosen
instead, keep them in server-only code and verify the deployment
includes the JSON files.

No API route is needed. The page consumes the data module directly.

## 8. Component design

### Page shell

Responsibilities: - Define the overall two-column layout. - Place the
sidebar and main content. - Provide the responsive layout behaviour. -
Avoid owning detailed resume content.

### Sidebar

Responsibilities: - Render the navigation links. - Toggle
expanded/collapsed state on desktop. - Open and close the drawer on
mobile. - Provide accessible labels and state attributes. - Navigate to
section anchors. - Optionally reflect the currently visible section.

Suggested navigation model:

``` ts
const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Summary", href: "#summary" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Personal Details", href: "#personal-details" }
];
```

### Resume sections

Each section: - Receives typed data as props. - Renders semantic HTML. -
Has a stable section ID. - Does not fetch data in the browser. - Does
not contain duplicated canonical resume text.

Projects should use a consistent card or article layout. Experience
should use a timeline or clearly separated role entries. Skills should
be grouped by category. Education should show qualification,
institution, and dates.

## 9. Navigation and interaction behaviour

-   Sidebar links point to IDs on the same page.
-   Use CSS `scroll-behavior: smooth` only when motion preferences allow
    it, or implement reduced-motion-aware scrolling.
-   Use `scroll-margin-top` on sections if a sticky header or fixed
    layout requires it.
-   On mobile, the sidebar should open as a drawer or overlay and close
    after selecting a destination.
-   Ensure the main content remains reachable when the sidebar is
    collapsed.
-   If active-section tracking is implemented, use a lightweight browser
    observer such as `IntersectionObserver` inside the sidebar/client
    navigation component. Do not make the entire resume page
    client-rendered for this feature.

## 10. Responsive layout

### Desktop

-   Sidebar sits on the left and may be fixed or sticky.
-   Main content occupies the remaining width.
-   Collapsed sidebar shows compact navigation affordances.
-   Expanded sidebar shows labels and optional section
    descriptions/icons.

### Tablet

-   Use a compact sidebar by default where appropriate.
-   Maintain readable content width and spacing.

### Mobile

-   Sidebar becomes a drawer or slide-over panel.
-   Provide an obvious menu control.
-   Main content uses the available viewport width.
-   Avoid horizontal scrolling.
-   Ensure cards, lists, and long technology groups wrap naturally.

## 11. Styling and visual direction

The visual system should feel professional, modern, and readable rather
than like a literal PDF reproduction.

Recommended principles: - Strong typographic hierarchy. - Comfortable
line length for long descriptions. - Consistent spacing between
sections. - Subtle borders, surfaces, and shadows. - Clear distinction
between section headings, role titles, dates, and supporting details. -
Technology tags should remain secondary to project descriptions. - Use
restrained transitions and decorative effects. - Do not sacrifice
contrast or accessibility for visual effects.

Specific brand colours, fonts, icons, and imagery can be chosen during
UI implementation; do not assume assets exist unless supplied or
approved.

## 12. SEO and metadata

Set metadata in the root layout: - Title:
`Nitesh Khatate | Senior Fullstack Developer` - Description: A concise
summary based on the resume. - Appropriate Open Graph title and
description.

Use one clear `h1` for the page identity and logical `h2` headings for
the resume sections. Avoid inventing social preview images.

## 13. Security and privacy

-   No secrets or credentials are required.
-   Do not add environment variables for nonexistent backend services.
-   Do not expose a full residential address by default.
-   Contact details should be controlled by JSON visibility flags.
-   Use safe external-link attributes when opening LinkedIn or other
    external sites in a new tab.
-   Do not add tracking scripts unless explicitly requested.

## 14. Deployment considerations

The application can be deployed to a platform that supports Next.js.
Since resume content is bundled locally, no database provisioning or
backend deployment is required.

Before release: - Run a production build. - Confirm the hosting platform
supports the selected Next.js rendering mode. - Confirm the homepage
returns rendered content in the initial response. - Verify local JSON
imports are included in the deployed application. - Verify responsive
behaviour on real viewport sizes.

## 15. Non-goals

The initial system does not include: - Backend services. - Database
persistence. - Authentication. - Admin or content management UI. -
Contact form submission processing. - External resume data
synchronisation. - Multiple content routes. - Blog or article
publishing.

## 16. Key architectural decisions summary

1.  One Next.js route renders the entire resume.
2.  The page and resume sections are Server Components.
3.  The sidebar is a small Client Component for interaction.
4.  Local JSON files are the sole content source.
5.  A typed data-access module provides data to the page.
6.  No API, backend, database, or authentication is introduced.
7.  Public contact visibility is configurable, and the full home address
    is omitted by default.
