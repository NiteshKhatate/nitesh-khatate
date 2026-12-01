# Build Plan --- Nitesh Khatate Resume Website

## 1. Objective

Create a responsive, single-page resume/portfolio website using Next.js
and TypeScript. The page will present the supplied resume through a
retractable left dashboard and content sections. Resume content will be
stored in local JSON files and rendered on the server.

## 2. Confirmed requirements

  Area                Decision
  ------------------- ----------------------------------
  Framework           Next.js
  Language            TypeScript
  Routing             One page (`/`)
  Rendering           Server-side rendering
  Navigation          Retractable left dashboard
  Content source      Local JSON files
  Backend             None
  Database            None
  Authentication      None
  Content structure   Based on the supplied resume PDF

The app should feel like a single-page portfolio. It will use one
Next.js page with in-page section navigation, not multiple page routes.

## 3. Resume sections and navigation

Recommended navigation order:

1.  Home
2.  Summary
3.  Experience
4.  Projects
5.  Skills
6.  Education
7.  Personal Details

The labels can be adjusted during visual design, but all resume
information should remain represented.

### Section content

-   **Home:** Name, professional title, concise introduction, and
    primary contact/profile actions.
-   **Summary:** Professional summary and core competencies.
-   **Experience:** MND Solutions and Studysid Edutech Solutions, with
    titles, dates, locations, and resume bullets.
-   **Projects:** Holocene, Aionios Alpha System, Bread Payments,
    Studysid, Petcare, Student's Book Depot, My Next Developer, and
    Splitly.
-   **Skills:** All nine skill categories from the resume.
-   **Education:** B.Sc. Computer Science and MCA.
-   **Personal Details:** Professional contact details and LinkedIn.
    Display only fields enabled for public presentation; do not show the
    full residential address by default.

## 4. Suggested implementation phases

### Phase 0 --- Project setup

Tasks: - \[ \] Create a Next.js project using the App Router. - \[ \]
Enable TypeScript strict mode. - \[ \] Establish the chosen package
manager and basic scripts. - \[ \] Create the initial `src/` structure
(or follow the existing repository convention). - \[ \] Add the project
instruction and design documents to the repository. - \[ \] Confirm the
development server and production build work.

Deliverable: A clean, working Next.js TypeScript foundation.

### Phase 1 --- Resume content modelling

Tasks: - \[ \] Define TypeScript interfaces for personal information,
summary, experience, projects, skills, and education. - \[ \] Create
`personal.json`. - \[ \] Create `summary.json`. - \[ \] Create
`experience.json`. - \[ \] Create `projects.json` with all eight
projects. - \[ \] Create `skills.json` with all resume skill groups. -
\[ \] Create `education.json`. - \[ \] Add a server-side data access
module that imports/reads the local JSON files. - \[ \] Check that all
resume facts and project-to-technology associations are accurate.

Deliverable: Complete, typed, locally stored resume content.

### Phase 2 --- Application shell and visual foundation

Tasks: - \[ \] Implement the root layout and page metadata. - \[ \]
Establish typography, spacing, colour tokens, backgrounds, and
responsive breakpoints. - \[ \] Build the page shell with a left
navigation region and main content region. - \[ \] Define reusable
section heading, card, badge/tag, and content layout patterns where
useful. - \[ \] Establish a clear visual hierarchy and consistent
spacing.

Deliverable: A responsive application shell ready for resume sections.

### Phase 3 --- Retractable dashboard

Tasks: - \[ \] Build the sidebar navigation as a focused Client
Component. - \[ \] Add desktop expand/collapse behaviour. - \[ \] Add a
compact/mobile drawer behaviour. - \[ \] Add accessible button labels
and appropriate ARIA attributes. - \[ \] Link each navigation item to
its matching section ID. - \[ \] Close the mobile drawer after a section
is selected. - \[ \] Add an active-section indication if it can be
implemented without unnecessary complexity. - \[ \] Support keyboard use
and reduced-motion preferences.

Deliverable: Working, accessible, retractable navigation.

### Phase 4 --- Resume sections

Implement the page sections using server-rendered components and JSON
props/data.

Tasks: - \[ \] Build Home. - \[ \] Build Summary. - \[ \] Build
Experience. - \[ \] Build Projects. - \[ \] Build Skills. - \[ \] Build
Education. - \[ \] Build Personal Details/Contact. - \[ \] Ensure each
section uses the matching JSON data rather than hardcoded resume text. -
\[ \] Ensure every navigation anchor resolves to exactly one section.

Deliverable: Complete resume website content.

### Phase 5 --- Responsive behaviour and polish

Tasks: - \[ \] Refine desktop layout with expanded and collapsed sidebar
states. - \[ \] Refine tablet layout. - \[ \] Refine mobile layout and
drawer interactions. - \[ \] Check long project descriptions and
technology lists for readability. - \[ \] Add subtle transitions only
where they improve usability. - \[ \] Verify contrast, focus states, and
touch target sizes. - \[ \] Verify the site remains usable with reduced
motion enabled.

Deliverable: Polished desktop, tablet, and mobile experience.

### Phase 6 --- Verification and release readiness

Tasks: - \[ \] Run TypeScript checks. - \[ \] Run linting. - \[ \] Run a
production build. - \[ \] Verify that the initial page HTML contains
resume content (SSR). - \[ \] Verify that the page works without any
backend or API service. - \[ \] Verify all eight project entries and all
skill groups. - \[ \] Test every sidebar link. - \[ \] Test
collapse/expand and mobile drawer behaviour. - \[ \] Test keyboard
navigation. - \[ \] Check page metadata and basic SEO. - \[ \] Check
that private residential address details are not displayed.

Deliverable: A production-buildable, verified single-page resume
website.

## 5. Suggested JSON files

``` text
src/data/
├── personal.json
├── summary.json
├── experience.json
├── projects.json
├── skills.json
└── education.json
```

Keep each file focused on one resume section. The JSON files are the
content source of truth; components should only be responsible for
presentation.

## 6. Suggested component inventory

``` text
src/components/
├── layout/
│   ├── PageShell.tsx
│   └── Sidebar.tsx
├── sections/
│   ├── HomeSection.tsx
│   ├── SummarySection.tsx
│   ├── ExperienceSection.tsx
│   ├── ProjectsSection.tsx
│   ├── SkillsSection.tsx
│   ├── EducationSection.tsx
│   └── ContactSection.tsx
└── ui/
    ├── SectionHeading.tsx
    ├── ProjectCard.tsx
    ├── ExperienceItem.tsx
    └── SkillGroup.tsx
```

This is a suggested inventory, not a requirement to create a component
for every small element. Keep the component tree proportionate to the
UI.

## 7. Acceptance criteria

The first release is acceptable when all of the following are true:

-   [ ] The project uses Next.js App Router and TypeScript.
-   [ ] The website has one main route and all resume sections appear on
    it.
-   [ ] A retractable left dashboard navigates to Home, Summary,
    Experience, Projects, Skills, Education, and Personal Details.
-   [ ] All content is sourced from local JSON files.
-   [ ] Resume content is server-rendered on initial request.
-   [ ] Client-side code is limited to necessary interactions.
-   [ ] No backend, database, API server, authentication, or remote
    content service exists.
-   [ ] All eight projects from the resume are included.
-   [ ] All skill categories and both education entries are included.
-   [ ] The layout works on desktop, tablet, and mobile.
-   [ ] Contact details are configurable and the full residential
    address is not exposed by default.
-   [ ] The application passes lint, type checking, and production
    build.

## 8. Out of scope for the initial release

Do not implement these unless requested later:

-   Admin dashboard or content editor.
-   Backend or database.
-   Authentication or user accounts.
-   Contact form requiring server-side submission.
-   Blog, CMS, or multiple portfolio routes.
-   Analytics or visitor tracking.
-   Resume upload processing at runtime.
-   Automatic content synchronisation with LinkedIn.
-   Unverified project screenshots, testimonials, certifications, or
    external links.

## 9. Implementation order

Complete the phases in order. Do not begin detailed visual polish before
the content model and page structure are stable. Keep the first release
focused on accurate resume presentation, navigation, SSR, accessibility,
and responsive behaviour.
