# MedSight: Healthcare Transparency & Employee Experience Platform

<div align="center">
  <p><strong>An AI-powered, anonymous workplace rating and transparency ecosystem for healthcare professionals.</strong></p>
</div>

## 📌 Project Vision
CareMetrics is a data-driven ecosystem designed to evaluate the working conditions of healthcare professionals anonymously. By providing branch-specific insights and institutional transparency, it acts as a critical decision-support tool for healthcare workers during their placement and career planning phases. 

The platform is strictly positioned as a **"Corporate Performance Measurement Tool"** rather than a "Personal Grievance Platform." It leverages advanced AI moderation, Zero-Knowledge Proof architecture, and threshold-based publishing to protect user identities and ensure legal compliance.

---

## 👥 User Roles & Access Levels

* **Visitor (Unauthenticated):** Can browse hospital ratings, heatmaps, and aggregated statistics without creating an account. This frictionless layer drives organic traffic and public awareness.
* **Editor (Verified Professional):** Healthcare workers who have successfully passed the AI-based ID verification process. They hold the permission to submit dynamic surveys and write reviews for their specific branch and current/past institutions (within a 3-year limit).

---

## 🔒 Core Security & Privacy Architecture

User security is built on the **Zero-Knowledge Proof** principle, ensuring that the system verifies the user's profession without permanently storing who they are.

* **"Verify & Destroy" OCR Protocol:**
  * Users scan their hospital ID cards using the mobile app.
  * The integrated AI (Mobile Vision OCR / Google ML Kit) extracts the *Institution Name*, *Branch*, and *Title* in milliseconds.
  * **Crucial:** The photo is processed in RAM and destroyed immediately. It is never stored on the servers. 
* **Irreversible Anonymity:** * Upon verification, the user's identity is converted into an irreversible hash (using Argon2 or SHA-256). 
  * The database only recognizes the user as `Hash_u92b1...`. There is no direct relationship (Foreign Key) between the user's identity data and their submitted reviews.
* **AI Content Moderation (NLP):** * Free-text reviews are not published instantly. An NLP layer scans for and masks specific names (e.g., "Dr. Smith" becomes `[Unit_Manager]`), gender pronouns, and explicit insults to eliminate the risk of personal defamation lawsuits.

---

## ⚙️ Algorithms & Business Logic

* **Time-Decay Scoring Algorithm:**
  * Hospital and department scores are not simple averages. The culture of a medical department changes with its management. 
  * Reviews submitted within the last 6 months carry a **50% weight**, while reviews from 2 years ago drop to a **10% weight**. Data older than 3 years is automatically archived and excluded from the overall score.
* **Publishing Threshold (Anti-Manipulation):**
  * A department's profile remains hidden in "Pending" status until a minimum of **3 unique verified editors** submit a review. This trigger prevents isolated smear campaigns and ensures statistical validity.

---

## 🛠 Tech Stack & Architecture

A hybrid, highly scalable stack designed for maximum SEO visibility on the web and seamless data entry on mobile.

### Frontend (Web & Mobile)
* **Web Application (Next.js):**
  * **App Router & React Server Components (RSC):** Data fetching occurs on the server, hiding API endpoints and reducing client-side load.
  * **Incremental Static Regeneration (ISR):** Hospital pages are generated as static HTML. When a new review passes the threshold, the specific page revalidates in the background, ensuring millisecond load times and peak SEO performance.
  * **Server Actions:** Secure, mutation-based data submissions without exposing API routes.
* **Mobile Application (React Native / Expo):**
  * Engineered primarily for "Editors" to quickly complete dynamic surveys using sliders and tag-based inputs (e.g., `#ShiftBurnout`, `#HierarchicalPressure`).
  * `SecureStore/Keychain` integration for encrypted token management.

### Backend & API
* **Runtime:** Node.js for high-performance, asynchronous data processing.
* **Authentication:** OAuth 2.0 coupled with short-lived JWTs (JSON Web Tokens) and HttpOnly/Secure cookies.

### Database (PostgreSQL)
PostgreSQL handles relational data (Hospitals, Departments), while the `JSONB` data type powers the dynamic survey schemas.

#### Core Table Schema:
* **`users` (Strictly Isolated):**
  * `id` (UUID)
  * `hashed_identity` (String - Irreversible hash of the user)
  * *(Note: Plain text names or emails are strictly prohibited in this table.)*
* **`hospitals` & `departments`:**
  * `hospitals`: `id`, `name`, `city_id`, `type`
  * `departments`: `id`, `hospital_id`, `branch_name` (e.g., Surgery, ER)
* **`question_templates` (JSONB):**
  * `id` (UUID), `branch_name`
  * `schema` (JSONB - Branch-specific question types, options, and weight coefficients)
* **`reviews`:**
  * `id` (UUID), `hospital_id`, `department_id`
  * `answers` (JSONB - User's survey payload)
  * `total_score` (Float)
  * `created_at` (Timestamp - Critical for the Time-Decay algorithm)
  * `status` (Enum: `pending_ai_review`, `published`, `rejected`)

---

## 🚀 End-to-End User Journey

1. **Onboarding & Verification:** Dr. S downloads the app, selects "Verify with ID Card," and scans her badge. The OCR validates her credentials, destroys the image, and registers her as a hashed, verified Editor.
2. **Dynamic Data Entry:** She selects "Anesthesiology." Instead of generic questions, she answers branch-specific prompts (e.g., *"Is case distribution based fairly on seniority?"*) using sliders and predefined tags.
3. **Moderation & Threshold:** She leaves a comment. The AI masks the names involved. Because her review is the first for this specific department, it is held in a "Pending" state.
4. **Data Consumption:** Months later, Candidate C uses the web platform to research hospitals. Since the department now has 4 reviews, the threshold is met. Candidate C views the aggregated "Peace Index" and notices a downward trend via the Time-Decay graph, ultimately helping him make an informed career decision.

---

## 📄 License
This project is proprietary and confidential. All rights reserved.