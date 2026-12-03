# Multi-Country Government Benefits & Public Support Platform
## Technical Requirements Document (TRD)

**Project Type:** Multi-country public information and benefits discovery platform  
**Initial Countries:** United States, Canada, United Kingdom, Australia  
**Proposed Frontend:** Next.js App Router, React, TypeScript, MUI v7  
**Backend / Database:** Supabase (PostgreSQL, Auth, Storage, Row Level Security)  
**Rendering Strategy:** SSR + ISR + Static Generation  
**Document Version:** 1.0  
**Status:** Initial Technical Specification

---

# 1. Project Overview

## 1.1 Project Vision

The objective is to develop a centralized digital platform that helps people discover government benefits, public assistance programs, financial support, grants, discounts, concessions, and other government-backed opportunities across four countries.

The platform will organize information from official government sources and present it in a searchable, user-friendly format.

Users should be able to:

- Browse government benefits by country.
- Discover programs by category.
- Find support based on their state, province, territory, or region.
- Read eligibility requirements and application instructions.
- Find official application links.
- Discover recently announced or updated programs.
- Compare similar types of support across countries.
- Save useful programs to a personal account.
- Receive notifications when saved programs are updated (future phase).

## 1.2 Supported Countries

The initial release will support:

| Country | Coverage Structure |
|---|---|
| United States | Federal, State, Territory and selected local programs |
| Canada | Federal, Provincial and Territorial programs |
| United Kingdom | UK-wide, England, Scotland, Wales and Northern Ireland |
| Australia | Federal, State and Territory programs |

The platform must support additional countries without requiring major changes to its database architecture.

## 1.3 Product Positioning

The platform will operate as an independent information directory.

It will not:

- Represent itself as a government agency.
- Guarantee that a user qualifies for a benefit.
- Submit government applications on behalf of users.
- Guarantee approval or payment.
- Replace official government eligibility assessments.

Every benefit page must provide a direct link to its official source or application portal whenever available.

---

# 2. Product Scope

## 2.1 Main Information Categories

The system should support configurable categories rather than hardcoding category names in the application.

Initial categories:

1. Financial Assistance & Cash Benefits
2. Food & Nutrition Assistance
3. Housing & Rental Assistance
4. Utility Bills & Energy Support
5. Healthcare & Medical Assistance
6. Education & Student Support
7. Employment & Unemployment Support
8. Disability Support
9. Senior Citizens & Retirement
10. Family & Childcare Support
11. Internet & Mobile Phone Assistance
12. Business Grants & Startup Support
13. Tax Credits & Rebates
14. Transportation & Travel Concessions
15. Emergency & Disaster Assistance
16. Community & Local Support Programs

Each category can contain country-specific and region-specific programs.

## 2.2 Content Types

The content system must support the following entities:

- Government Benefit
- Financial Assistance Program
- Government Grant
- Discount or Concession
- Public Service
- Eligibility Guide
- Government Policy Update
- Application Guide
- News / Announcement
- Frequently Asked Question
- Official Government Agency

## 2.3 MVP Scope

The first release should include:

- Four country directories.
- Country and regional navigation.
- Category-based browsing.
- Search and filtering.
- Individual benefit detail pages.
- Official source and application links.
- Last-verified information.
- Admin content management.
- Editorial review and publishing workflow.
- SEO metadata and structured data.
- Basic analytics.
- User accounts and saved benefits as an optional MVP feature.

Advanced eligibility matching, automated government data synchronization, personalized alerts, and mobile applications should be planned for later releases.

---

# 3. User Roles & Permissions

## 3.1 Public Visitor

Permissions:

- Browse public pages.
- Search benefits.
- Filter by country and region.
- Read benefit information.
- Visit official application sources.

## 3.2 Registered User

Permissions:

- All public visitor permissions.
- Save or bookmark benefits.
- Manage saved programs.
- Select preferred country and region.
- Manage notification preferences.

## 3.3 Content Researcher

Permissions:

- Create draft benefits.
- Edit assigned content.
- Add official sources.
- Submit content for review.
- View verification history.

Researchers cannot publish directly unless granted additional permissions.

## 3.4 Editor

Permissions:

- Review submitted content.
- Correct and approve information.
- Reject inaccurate content.
- Schedule publication.
- Manage content verification.

## 3.5 Administrator

Permissions:

- Full content management.
- Manage countries and regions.
- Manage categories.
- Manage users and roles.
- Manage sources and editorial settings.
- Review audit logs.
- Configure platform settings.

---

# 4. Website Architecture

## 4.1 Recommended Technology Stack

### Frontend

- Next.js App Router
- React
- TypeScript
- Material UI v7
- React Hook Form
- Zod
- TanStack Table for admin data tables
- Next.js Metadata API

### Backend

- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage
- Supabase Row Level Security
- Next.js Route Handlers / Server Actions
- Scheduled background jobs for verification reminders

### Deployment & Infrastructure

- Vercel for frontend deployment
- Supabase for database and authentication
- Cloudflare for DNS, CDN and additional edge protection
- GitHub for source control and CI/CD

The application should use a modular architecture so that the frontend, database, content workflow and external data integrations can evolve independently.

## 4.2 High-Level Architecture

```text
                    PUBLIC USERS
                         |
                         v
                NEXT.JS FRONTEND
                (App Router + SSR)
                         |
             +-----------+-----------+
             |                       |
             v                       v
       PUBLIC PAGES             USER ACCOUNT
       Search / Browse          Saved Benefits
       Benefit Details          Preferences
             |                       |
             +-----------+-----------+
                         |
                         v
                 SERVER APPLICATION
               Route Handlers / Actions
                         |
             +-----------+-----------+
             |                       |
             v                       v
       SUPABASE DATABASE        SUPABASE AUTH
       PostgreSQL               User Sessions
       Content                  Roles
       Sources                  Permissions
       Categories
       Regions
             |
             v
       CONTENT MANAGEMENT
       Research / Review
       Approval / Publishing
             |
             v
       OFFICIAL GOVERNMENT SOURCES
       Government Portals
       Public Data / APIs
       Official Announcements
```

## 4.3 Static vs Dynamic Pages

### Static / ISR Pages

These pages have mostly stable content and should use static generation or Incremental Static Regeneration.

- Homepage
- About Us
- Contact
- Editorial Policy
- Privacy Policy
- Terms of Service
- Country landing pages
- Main category landing pages
- General help pages

### Dynamic / Server-Rendered Pages

These pages depend on database content, filters, search parameters, or user-specific information.

- Individual benefit detail pages
- Country and region filtered results
- Search results
- Recently updated programs
- Program comparison pages
- User dashboard
- Saved benefits
- Admin dashboard
- Content editor
- Verification history

### Rendering Strategy

| Page Type | Rendering |
|---|---|
| Homepage | ISR |
| Country pages | ISR |
| Category pages | ISR |
| Benefit details | ISR with revalidation |
| Search results | SSR |
| Filtered results | SSR |
| User dashboard | Dynamic SSR |
| Admin dashboard | Dynamic SSR |
| Static legal pages | SSG |
| Blog / Guides | ISR |

Content updates should trigger cache revalidation so that approved changes appear without waiting for a full site deployment.

## 4.4 Estimated Page Count

The platform should use reusable templates rather than creating separate code for every country or benefit.

| Page Group | Estimated Templates / Routes |
|---|---:|
| Core pages | 8 |
| Country landing pages | 4 |
| Regional landing pages | 60–100 initially |
| Category pages | 16 |
| Benefit detail pages | Dynamic |
| Search and discovery pages | 5 |
| Guides and editorial pages | Dynamic |
| User account pages | 5 |
| Admin pages | 12–18 |
| **Initial template estimate** | **110–156 route patterns/pages** |

The number of actual benefit detail URLs will grow with the content database. It should not be treated as a fixed development page count.

---

# 5. URL Structure & Information Architecture

SEO-friendly URLs should clearly identify the country, region, category and benefit.

## 5.1 Proposed URL Structure

```text
/
 
/country/united-states
/country/canada
/country/united-kingdom
/country/australia

/us/benefits
/us/benefits/food-assistance
/us/benefits/housing-assistance
/us/benefits/healthcare

/ca/benefits
/ca/benefits/student-assistance
/ca/benefits/housing-support

/uk/benefits
/uk/benefits/universal-credit
/uk/benefits/energy-support

/au/benefits
/au/benefits/rent-assistance
/au/benefits/education-support

/us/california/benefits
/ca/ontario/benefits
/uk/scotland/benefits
/au/new-south-wales/benefits

/benefit/[slug]
/guides/[slug]
/news/[slug]

/search
/account
/account/saved
/admin
```

The final URL strategy should avoid duplicate URLs for the same content. Country-specific benefit pages should have a stable canonical URL.

---

# 6. Database Design - Supabase

## 6.1 Database Principles

The database should be normalized and designed around reusable entities.

Important principles:

- A country can have multiple regions.
- A region can have multiple government programs.
- A benefit can belong to multiple categories.
- A benefit can have multiple official sources.
- A benefit can have multiple eligibility conditions.
- A benefit can have multiple application steps.
- A benefit can have a complete revision and verification history.
- Published content must be separated from drafts and rejected content.

## 6.2 Core Database Tables

### countries

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| name | TEXT | Country name |
| code | TEXT | ISO country code |
| slug | TEXT | URL slug |
| flag_code | TEXT | Flag reference |
| is_active | BOOLEAN | Country status |
| created_at | TIMESTAMPTZ | Created date |

### regions

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| country_id | UUID | Parent country |
| name | TEXT | Region name |
| region_type | TEXT | State / Province / Territory / Nation |
| code | TEXT | Region code |
| slug | TEXT | URL slug |
| is_active | BOOLEAN | Status |

### categories

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| parent_id | UUID | Optional parent category |
| name | TEXT | Category name |
| slug | TEXT | URL slug |
| description | TEXT | Category description |
| icon | TEXT | Icon identifier |
| is_active | BOOLEAN | Status |
| sort_order | INTEGER | Display order |

### benefits

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| country_id | UUID | Country |
| title | TEXT | Program title |
| slug | TEXT | SEO slug |
| summary | TEXT | Short description |
| content | JSONB | Structured article content |
| program_type | TEXT | Benefit / Grant / Discount / Service |
| administering_agency | TEXT | Responsible agency |
| eligibility_summary | TEXT | Eligibility overview |
| amount_description | TEXT | Amount or support description |
| application_method | TEXT | Online / In-person / Other |
| application_url | TEXT | Official application URL |
| official_url | TEXT | Official information URL |
| status | TEXT | Draft / Review / Published / Archived |
| published_at | TIMESTAMPTZ | Publication date |
| last_verified_at | TIMESTAMPTZ | Last verification |
| next_review_at | TIMESTAMPTZ | Next review date |
| created_by | UUID | Researcher |
| updated_by | UUID | Editor |
| created_at | TIMESTAMPTZ | Created date |
| updated_at | TIMESTAMPTZ | Updated date |

### benefit_regions

| Column | Type | Description |
|---|---|---|
| benefit_id | UUID | Benefit |
| region_id | UUID | Applicable region |

### benefit_categories

| Column | Type | Description |
|---|---|---|
| benefit_id | UUID | Benefit |
| category_id | UUID | Category |

### sources

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| benefit_id | UUID | Related benefit |
| source_name | TEXT | Government agency / source |
| source_url | TEXT | Official source URL |
| source_type | TEXT | Government / Legislation / Agency |
| published_date | DATE | Source publication date |
| checked_at | TIMESTAMPTZ | Last checked |
| is_primary | BOOLEAN | Primary source flag |

### eligibility_conditions

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| benefit_id | UUID | Related benefit |
| condition_type | TEXT | Income / Age / Residency / Employment etc. |
| condition_description | TEXT | Human-readable requirement |
| is_required | BOOLEAN | Required condition |

### application_steps

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| benefit_id | UUID | Related benefit |
| step_number | INTEGER | Sequence |
| title | TEXT | Step title |
| description | TEXT | Instructions |
| external_url | TEXT | Optional official link |

### benefit_revisions

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| benefit_id | UUID | Related benefit |
| previous_data | JSONB | Previous content |
| new_data | JSONB | Updated content |
| changed_by | UUID | Editor |
| change_reason | TEXT | Reason for update |
| created_at | TIMESTAMPTZ | Change date |

### profiles

| Column | Type | Description |
|---|---|---|
| id | UUID | Supabase Auth user ID |
| display_name | TEXT | Display name |
| preferred_country | UUID | Preferred country |
| preferred_region | UUID | Preferred region |
| created_at | TIMESTAMPTZ | Account creation |

### saved_benefits

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | User |
| benefit_id | UUID | Saved benefit |
| created_at | TIMESTAMPTZ | Saved date |

### content_reviews

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| benefit_id | UUID | Benefit |
| reviewer_id | UUID | Reviewer |
| status | TEXT | Approved / Rejected / Changes Required |
| review_notes | TEXT | Review comments |
| reviewed_at | TIMESTAMPTZ | Review date |

### audit_logs

| Column | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| actor_id | UUID | User |
| action | TEXT | Action |
| entity_type | TEXT | Table / Entity |
| entity_id | UUID | Record ID |
| metadata | JSONB | Change metadata |
| created_at | TIMESTAMPTZ | Event date |

## 6.3 Additional Recommended Tables

For future scalability:

- `agencies`
- `tags`
- `benefit_tags`
- `benefit_updates`
- `notification_preferences`
- `user_notifications`
- `content_media`
- `search_synonyms`
- `verification_tasks`
- `import_jobs`

## 6.4 Database Indexing

Recommended indexes:

- `benefits(country_id, status)`
- `benefits(slug)`
- `benefits(last_verified_at)`
- `benefits(next_review_at)`
- `regions(country_id, slug)`
- `categories(slug)`
- `benefit_regions(region_id, benefit_id)`
- `benefit_categories(category_id, benefit_id)`
- `saved_benefits(user_id, benefit_id)`

For search, start with PostgreSQL full-text search and indexed searchable fields. If search volume or relevance requirements grow, evaluate a dedicated search engine later.

---

# 7. Content Management System (CMS)

The admin dashboard is a critical component of the platform.

## 7.1 Admin Dashboard Modules

1. Dashboard Overview
2. Benefits Management
3. Categories Management
4. Countries Management
5. Regions Management
6. Government Agencies
7. Sources Management
8. Content Review Queue
9. Verification Tasks
10. Users & Roles
11. Media Library
12. SEO Settings
13. Analytics Overview
14. Audit Logs
15. Platform Settings

## 7.2 Benefit Publishing Workflow

```text
Researcher creates a draft
          |
          v
Official source added
          |
          v
Eligibility and application
information reviewed
          |
          v
Submit for editorial review
          |
          v
Editor checks accuracy
          |
       +--+--+
       |     |
       v     v
    Reject  Approve
       |     |
       v     v
  Researcher  Publish
  revises       |
                v
       Schedule next review
```

## 7.3 Required Content Fields

Every published benefit must contain:

- Program name
- Country
- Applicable region
- Category
- Short summary
- Detailed explanation
- Eligibility overview
- Application process
- Official application URL, if available
- Official information source
- Responsible agency
- Last verified date
- Editorial status

A benefit should not be published without at least one credible source.

## 7.4 Content Verification

Each program should have a review schedule.

Suggested review intervals:

- Frequently changing programs: 30 days
- Regularly updated programs: 60–90 days
- Stable programs: 180 days

These are internal editorial targets, not government-defined update intervals.

The system should automatically flag overdue content for review.

---

# 8. Search & Discovery System

## 8.1 Search Features

Users should be able to search by:

- Benefit name
- Country
- State / Province / Region
- Category
- Government agency
- Audience
- Support type
- Keyword

## 8.2 Filters

Recommended filters:

- Country
- Region
- Category
- Program type
- Audience
- Application status
- Recently updated
- Currently accepting applications (only when verified)
- Official government program

## 8.3 Search Experience

Example:

A user selects:

Country: United States  
Region: California  
Category: Housing Assistance

The system returns matching federal and California-specific programs, with applicability clearly labelled.

The search results must distinguish between national programs and regional programs.

## 8.4 Search Ranking

Suggested ranking factors:

1. Exact title match
2. Country and region match
3. Category match
4. Keyword relevance
5. Published and active status
6. Source verification recency

The ranking must not imply that a higher-ranked benefit is more suitable or that the user is eligible.

---

# 9. Advanced SEO & Metadata

SEO is a core product requirement because each benefit and category page should be discoverable through organic search.

## 9.1 Dynamic Metadata

Every public page should generate:

- SEO title
- Meta description
- Canonical URL
- Open Graph title
- Open Graph description
- Open Graph image
- Twitter/X card metadata
- Robots directives

Example:

**Title:** California Housing Assistance Programs | Benefits Directory

**Description:** Explore housing and rental assistance programs available in California. Review eligibility information and official government application links.

## 9.2 Structured Data

Use structured data only where it accurately describes the page.

Potential types:

- Organization
- WebSite
- BreadcrumbList
- Article
- NewsArticle
- FAQPage, where eligible and compliant with current search engine guidelines

Do not mark every benefit as a government service or government organization. The platform is an independent publisher.

## 9.3 Sitemap Strategy

Generate separate XML sitemaps:

- `/sitemap.xml`
- `/sitemaps/countries.xml`
- `/sitemaps/categories.xml`
- `/sitemaps/benefits-1.xml`
- `/sitemaps/guides.xml`
- `/sitemaps/news.xml`

Only published, indexable and canonical pages should be included.

## 9.4 Robots.txt

Allow public content pages to be crawled.

Disallow private or administrative routes such as:

- `/admin/`
- `/account/`
- `/api/`
- Internal search parameter combinations where they create crawl traps

Do not rely on robots.txt to protect private data. Access control must be enforced on the server and database.

## 9.5 Content SEO Requirements

Each benefit page should include:

- Unique title and description
- One clear H1
- Logical H2/H3 hierarchy
- Country and region context
- Official source links
- Related benefits
- Last verified date
- Author or editorial reviewer information
- Breadcrumb navigation
- Contextual internal links

Avoid publishing hundreds of near-identical pages with only country or region names changed. Each page must provide genuinely relevant local information.

---

# 10. Performance & Optimization

## 10.1 Frontend Optimization

- Use Server Components by default.
- Use Client Components only for interactive UI.
- Use Next.js Image for image optimization.
- Prefer WebP or AVIF where supported.
- Lazy-load below-the-fold media.
- Avoid unnecessary JavaScript dependencies.
- Use pagination for large result sets.
- Use database indexes for common filters.
- Minimize client-side database access.

## 10.2 Caching

Suggested caching strategy:

| Data | Strategy |
|---|---|
| Country pages | ISR |
| Category pages | ISR |
| Published benefits | ISR with on-demand revalidation |
| Search results | Short-lived or uncached dynamic response |
| User-specific data | Private, no shared cache |
| Admin data | Private, no shared cache |
| Static assets | CDN caching |

Whenever a benefit is published or updated, the application should revalidate its detail page and relevant country, category and region pages.

## 10.3 Performance Targets

Initial engineering targets:

- LCP: 2.5 seconds or less
- INP: 200 milliseconds or less
- CLS: 0.1 or less
- Lighthouse performance target: 90+ on key public templates under representative test conditions

These are performance targets, not guaranteed results. Real-world performance should be monitored after deployment.

---

# 11. Security & Privacy

## 11.1 Authentication

Use Supabase Auth for:

- Email authentication
- Password reset
- Session management
- Optional OAuth providers

Admin access must require authenticated sessions and server-side authorization checks.

## 11.2 Row Level Security

Enable RLS on all tables exposed through Supabase APIs.

Example policy principles:

- Public visitors can read published benefits only.
- Registered users can read and modify their own saved benefits.
- Researchers can manage their assigned drafts.
- Editors can review and approve content.
- Administrators can manage all authorized records.

Never expose the Supabase service-role key to the browser.

## 11.3 Data Protection

- Use HTTPS everywhere.
- Validate all input on the server.
- Sanitize rendered user-generated content.
- Protect against XSS, CSRF and SQL injection.
- Apply rate limits to search and authentication endpoints.
- Keep secrets in environment variables.
- Maintain audit logs for administrative actions.
- Back up the database regularly.
- Restrict access to sensitive admin operations.

## 11.4 Privacy by Design

The first version should not require users to enter sensitive personal information such as:

- Social Security Numbers
- National Insurance Numbers
- Social Insurance Numbers
- Tax File Numbers
- Bank account information
- Government account passwords
- Medical records

The platform should explain general eligibility requirements and direct users to official application services.

A future eligibility questionnaire should collect only the minimum information required and must clearly explain how it is used.

## 11.5 Legal Pages

Required pages:

- Privacy Policy
- Terms of Service
- Disclaimer
- Editorial Policy
- Corrections Policy
- Cookie Policy, where applicable
- Accessibility Statement
- Contact / Report Incorrect Information

The site should clearly state that it is independent and not affiliated with any government agency.

Legal and privacy documents should be reviewed for the laws applicable to the countries and audiences served.

---

# 12. Analytics & Monitoring

## 12.1 Analytics

Recommended options:

- Google Analytics 4
- Google Search Console
- Microsoft Clarity, subject to privacy and consent requirements
- Vercel Analytics
- Supabase database monitoring

## 12.2 Events to Track

- Country selection
- Region selection
- Category selection
- Search submission
- Filter usage
- Benefit page views
- Official source link clicks
- Application link clicks
- Saved benefit actions
- User registration
- Content feedback submission

Do not collect sensitive eligibility answers or personal information in analytics events.

## 12.3 Admin Analytics

Admin dashboard should display:

- Total published benefits
- Benefits by country
- Benefits by category
- Drafts awaiting review
- Overdue verification records
- Recently updated programs
- Most viewed benefit pages
- Official link click counts
- Search terms with no results

---

# 13. API Design

Use versioned API routes where external or internal API access is required.

## 13.1 Public Endpoints

```text
GET /api/v1/countries
GET /api/v1/countries/:slug
GET /api/v1/regions?country=:country
GET /api/v1/categories
GET /api/v1/benefits
GET /api/v1/benefits/:slug
GET /api/v1/search?q=:query
GET /api/v1/benefits/:id/sources
```

## 13.2 Authenticated Endpoints

```text
GET    /api/v1/me
GET    /api/v1/me/saved-benefits
POST   /api/v1/me/saved-benefits
DELETE /api/v1/me/saved-benefits/:id
PATCH  /api/v1/me/preferences
```

## 13.3 Admin Endpoints

```text
POST   /api/v1/admin/benefits
PATCH  /api/v1/admin/benefits/:id
DELETE /api/v1/admin/benefits/:id

POST   /api/v1/admin/benefits/:id/submit-review
POST   /api/v1/admin/benefits/:id/approve
POST   /api/v1/admin/benefits/:id/publish

GET    /api/v1/admin/reviews
GET    /api/v1/admin/verification-tasks
POST   /api/v1/admin/verification-tasks
```

All admin endpoints must verify the user's role on the server. Hiding admin UI controls is not sufficient authorization.

---

# 14. Government Data Integration Strategy

## 14.1 Data Source Priority

The platform should prioritize information in this order:

1. Official government department or agency website
2. Official legislation or policy document
3. Official government data API or open-data portal
4. Official government announcement or press release
5. Recognized public service organization, only as secondary context

Third-party websites must not replace the primary official source.

## 14.2 Data Collection Methods

The system should support:

- Manual research and entry
- CSV import
- Approved government APIs
- Scheduled source checks
- Editorial verification
- Change detection for selected official pages

Automated scraping should not be the default. Before using an API, feed or scraper, check its terms, access conditions, rate limits and permitted reuse.

## 14.3 Source Management

Every source record should include:

- Source name
- Official URL
- Country
- Agency
- Source type
- Last checked date
- Related benefit
- Verification status

The platform should preserve the source URL and the date on which the editorial team checked it.

## 14.4 Initial Official Source Directory

United States:
- USA.gov Benefits Finder
- Federal agency websites
- State government portals

Canada:
- Canada.ca Benefits Finder
- Provincial and territorial government portals

United Kingdom:
- GOV.UK Benefits
- Devolved government portals
- Relevant official department pages

Australia:
- Services Australia
- myGov
- State and territory government portals

The source directory should be maintained as a separate database module so new agencies can be added without changing application code.

---

# 15. Folder Structure

Recommended Next.js structure:

```text
src/
│
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── country/
│   │   ├── [country]/
│   │   ├── benefit/
│   │   ├── category/
│   │   ├── guides/
│   │   ├── search/
│   │   └── legal/
│   │
│   ├── (auth)/
│   │   ├── login/
│   │   ├── register/
│   │   └── reset-password/
│   │
│   ├── account/
│   │   ├── saved/
│   │   └── preferences/
│   │
│   ├── admin/
│   │   ├── dashboard/
│   │   ├── benefits/
│   │   ├── categories/
│   │   ├── countries/
│   │   ├── sources/
│   │   ├── reviews/
│   │   └── users/
│   │
│   ├── api/
│   │   └── v1/
│   │
│   ├── sitemap.ts
│   ├── robots.ts
│   └── layout.tsx
│
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── benefits/
│   ├── search/
│   ├── filters/
│   ├── forms/
│   ├── seo/
│   └── ui/
│
├── features/
│   ├── benefits/
│   ├── countries/
│   ├── regions/
│   ├── categories/
│   ├── search/
│   ├── users/
│   └── admin/
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── middleware.ts
│   ├── seo/
│   ├── validation/
│   ├── permissions/
│   ├── cache/
│   └── utils/
│
├── services/
│   ├── benefits.service.ts
│   ├── search.service.ts
│   ├── sources.service.ts
│   └── verification.service.ts
│
├── types/
├── config/
└── styles/
```

Database migrations, seed data and RLS policies should be version-controlled separately:

```text
supabase/
├── migrations/
├── seed.sql
└── config.toml
```

---

# 16. Testing Strategy

## 16.1 Unit Testing

Test:

- Data validation
- Search filters
- Slug generation
- Permission helpers
- Eligibility content formatting
- Metadata generation

## 16.2 Integration Testing

Test:

- Supabase database queries
- Authentication
- RLS policies
- Content publishing
- Source management
- Search and filtering
- Cache revalidation

## 16.3 End-to-End Testing

Test complete user journeys:

1. Visitor selects a country.
2. Visitor selects a category.
3. Visitor searches for a benefit.
4. Visitor opens a benefit page.
5. Visitor follows an official source link.
6. User registers and saves a benefit.
7. Researcher creates a draft.
8. Editor approves and publishes the content.

## 16.4 Security Testing

Test:

- Unauthorized admin access
- Cross-user saved-benefit access
- RLS enforcement
- Input validation
- Rate limiting
- Session expiration
- Secret exposure
- Stored XSS protection

---

# 17. Development Roadmap

## Phase 1 — Foundation

- Next.js project setup
- Supabase project setup
- Database migrations
- Authentication
- Country and region models
- Category models
- Base UI and navigation

## Phase 2 — Public Website

- Homepage
- Country landing pages
- Category pages
- Benefit listing pages
- Benefit detail templates
- Search and filtering
- Official source display

## Phase 3 — Admin CMS

- Admin dashboard
- Benefit CRUD
- Category management
- Country and region management
- Source management
- Review and approval workflow
- Publishing and revision history

## Phase 4 — SEO & Performance

- Dynamic metadata
- Open Graph
- Canonical URLs
- XML sitemap
- Robots.txt
- Structured data
- Image optimization
- ISR and cache revalidation

## Phase 5 — User Features

- User profiles
- Saved benefits
- Country and region preferences
- Notification preferences

## Phase 6 — Quality Assurance & Launch

- Functional testing
- Security testing
- SEO validation
- Performance testing
- Accessibility review
- Production deployment
- Analytics integration

---

# 18. Future Enhancements

Features to consider after the MVP:

- Personalized benefits discovery questionnaire
- AI-assisted search across published content
- Multi-language content
- Email alerts for benefit changes
- Expiry and deadline notifications
- Government source change monitoring
- Advanced program comparison
- Mobile application
- Public API for partners
- Country-specific content teams
- Automated content suggestions with human approval

AI must not independently publish eligibility rules or government policy changes. Any generated content must pass editorial verification.

---

# 19. Acceptance Criteria

The first production release is considered ready when:

1. All four countries have working landing pages.
2. Country and regional data can be managed from the database.
3. Benefits can be created, reviewed, approved and published.
4. Every published benefit has a credible source.
5. Every benefit displays its last verification date.
6. Search and filters return correctly scoped results.
7. Public users cannot access drafts or private admin data.
8. RLS policies protect user and admin data.
9. Dynamic SEO metadata works on benefit pages.
10. Sitemap and robots.txt are generated correctly.
11. Official source and application links work.
12. Analytics events are implemented without collecting sensitive personal data.
13. Key public pages meet the agreed performance targets.
14. Privacy, disclaimer and editorial policy pages are published.

---

# 20. Key Technical Decisions

| Area | Decision |
|---|---|
| Frontend | Next.js App Router + TypeScript |
| UI | Material UI v7 |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Authorization | Server-side checks + RLS |
| Content Management | Custom Admin CMS |
| Rendering | SSR + ISR + SSG |
| Search | PostgreSQL Full-Text Search initially |
| SEO | Next.js Metadata API + sitemap |
| Images | Next.js Image + WebP/AVIF |
| Hosting | Vercel + Supabase |
| Monitoring | GA4 + Search Console + application monitoring |
| Data collection | Official sources + editorial workflow |
| Future scalability | Modular country and region architecture |

---

# Final Product Direction

The platform should be built as a scalable, multi-country benefits information system rather than a collection of independent country websites.

The most important technical foundation is a flexible database model that connects:

**Country → Region → Category → Benefit → Eligibility → Application → Official Source → Verification History**

This structure will allow the platform to expand its coverage, add new countries, manage thousands of programs, and maintain reliable information without rewriting the application architecture.