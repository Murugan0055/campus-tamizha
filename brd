Campus Tamizha
1. Project overview
Project name: Campus Thamizha – Student Application Portal.​
Objective:
Enable students to submit applications for specific colleges/courses from a single landing page inspired by CollegeDekho’s admission-assistance model, but restricted to a simple static-content experience (no counselling workflows, no payments, no login).​
Provide an admin dashboard to view, filter, and update application status and notes.
Scope (MVP):
Public landing page with static informational sections and a prominent “Apply Now” call-to-action similar to CollegeDekho’s “Common Application Form” entry points.​
One multi-section application form capturing student details, target college, and course.
Data storage in a backend database.
Automatic notifications to internal (Campus Thamizha user) email and client email/WhatsApp.
Admin dashboard for application listing, search/filter, and status/notes update.
2. Users and roles
Student (end-user):
Visits the landing page, reads static information (about platform, benefits, how it works), and submits an application form for a chosen college and course.​
Admin (Campus Thamizha team):
Views all applications in the dashboard, searches/filters by key fields, and updates application status and internal notes.​
Client (college partner contact):
Receives application data via email and/or WhatsApp for follow-up, but has no portal access in MVP.
3. Landing page requirements
The landing page will mirror the information-first approach of CollegeDekho: high-level explanatory static content plus a strong “Apply” CTA.​
3.1 Structure
Hero section
Elements:
Headline explaining value (e.g., “Find and apply to top Tamil Nadu colleges in one place”), similar to CollegeDekho’s “Find Top Colleges & Universities in India” style messaging.​
Short subheading describing that Campus Thamizha helps students apply to partner colleges.
Primary CTA button: “Apply Now” (scrolls to or opens the application form).
Supporting visual: banner image or illustration (no dynamic personalization required).
Why apply via Campus Thamizha?
Static bullet points describing benefits (example themes similar to CollegeDekho’s positioning: simplified admissions info, multiple colleges information, help in choosing courses, etc.), but expressed as static copy only.​
No chat, counselling booking, or comparison tools in MVP.
How it works
3–4 step static explanation, inspired by CollegeDekho’s end-to-end admission support narrative but simplified:
Step 1: Choose college/course and submit application form.
Step 2: Campus Thamizha shares details with college.
Step 3: College or Campus Thamizha team contacts the student.
Content is static text and icons only (no interactive wizard).​
      4. Testimonials section:
Grid or carousel of 4-6 static cards, each featuring:
Student quote (e.g., "Campus Thamizha made my admission to Anna University seamless!").
Name/initials, college secured, and course.
Placeholder avatar photo.
Static for MVP; admin-editable via dashboard in future updates.​ 
      5. Static college/course highlights (optional, static only)
Simple section with static cards listing a few featured colleges or course categories (name, city, basic tagline) similar to high-level listing glimpses on CollegeDekho, but without filters/search on this page.​
Clicking a card may scroll down to the same common application form; no separate detail pages are required for MVP.
      6. FAQs (static)
5–10 static FAQs about application process and timelines, modelled on CollegeDekho’s help-oriented content pattern but fully static.​
      7. Footer
Static links: About, Contact, Privacy Policy, Terms, and basic contact details for Campus Thamizha, matching standard educational landing page patterns.​
No login/register links in MVP.
3.2 Non-functional (landing page)
Mobile-first responsive layout (desktop, tablet, mobile).​
Fast loading, minimal external scripts, and optimized images.​
Accessible color contrast and semantic headings for SEO and usability.​
4. Student application form
The Campus Thamizha form will be a simplified, single application form, comparable to typical entrance/application forms that request personal, educational, and course details.​
4.1 Form access and flow
Entry points:
“Apply Now” button in the hero section.
Secondary “Apply Now” buttons in other sections (e.g., “How it works”).​
Display patterns:
Either inline section on the same page or modal/overlay; decision can be taken at design stage.
Form completion:
Student fills required fields and submits; on success, a thank-you message is shown and backend actions (store + notifications) trigger.
4.2 Data fields
Minimum required fields (all text/static options, no uploads in MVP):
Student personal details (similar in spirit to college exam application forms).​
Full name (required).
Date of birth (required).
Gender (optional).
Email address (required, format validation).
Mobile number (required, with country code default to India).
City/Town and State (required).
Academic details
Current/Last qualification (dropdown: 12th, Diploma, UG, etc.).
Board/University (text).
Year of passing/expected year.
Percentage/CGPA (optional numeric).
Target college and course
College name (dropdown or searchable text, populated from a static list maintained by Campus Thamizha).
Course name (text or dropdown constrained by college, depending on available data).
Preferred academic year of admission (e.g., 2026–2027).
Mode of study (if needed: Regular/Distance; optional).
Additional info
Short “Notes/Comments” free-text field (e.g., “Preferred branch”, “Scholarship query”).
Consent checkbox: “I agree to be contacted by Campus Thamizha and partner colleges via phone, email, and WhatsApp.”
4.3 Validation and UX
Mandatory fields clearly marked.
Client-side validation for email, mobile, and numeric inputs, plus server-side validation for all constraints.​
Error messages appear inline near fields.
Prevent duplicate rapid submissions (disable button while submitting).

5. Data storage and notifications
5.1 Storage
Every submission creates an Application record in the backend database with at least:
Auto-generated application ID.
Timestamp.
All fields from the form.
Status (default: “New”).
Admin notes (default: empty).
Data is retained for internal processing, matching the concept of maintaining application data used by college platforms.​
5.2 Notifications
Internal email notification (Campus Thamizha):
On each new submission, an email is sent to a configured Campus Thamizha address containing key application data (student name, contact, college, course, application ID).
Client email notification:
For each application, the mapped client college email (maintained in configuration) receives similar application details.
WhatsApp notification (optional configuration):
If a client WhatsApp number is defined, application data is sent to that number using an approved template via a WhatsApp API provider.
Delivery failures (e.g., email/WhatsApp errors) are logged for internal troubleshooting; they do not block successful form submission.\

6. Admin dashboard
The admin dashboard is for internal use to review and manage incoming applications, aligned with the requirement to list, filter, and update status/notes.​
6.1 Access and authentication
Simple secure admin login (email/password) for Campus Thamizha staff only.
Role:
Admin (full access).
Session-based authentication with inactivity timeout.
6.2 Application list view
Tabular listing of applications with key columns:
Application ID
Submission date/time
Student name
Mobile number
Email
City/State
College name
Course name
Status
Default sorting by most recent submissions first.
6.3 Search and filter
Search:
Free-text search across student name, mobile, email, college, course.
Filters:
Status (New, In progress, Shortlisted, Rejected, Completed – list can be finalized with business).
Date range (from–to).
College name (dropdown).
Course name (text contains).
Filter + search can be combined.
6.4 Application detail and actions
Clicking a row opens an Application Detail view showing all stored fields.
Admin can perform:
Change Status from a predefined status dropdown.
Add or update Admin notes (multi-line text, e.g., “Called student on 12 Jan; awaiting documents”).
Changes are saved with updated timestamps and user identity (for audit).
6.5 Non-functional (admin)
Pagination or lazy loading for large numbers of applications.
Basic role-based access (for now all admins have the same permission).
Activity logging for status and note changes.

