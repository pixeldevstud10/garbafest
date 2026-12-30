# GarbaVerse 2026: Complete Project Documentation & From-Scratch Learning Guide

Welcome to the comprehensive guide for GarbaVerse 2026. This document explains how the project is built, how its components interact, and provides a step-by-step roadmap to rebuild the entire application from scratch without relying on AI.

---

## 1. Project Overview

### What the Project Does
GarbaVerse is a complete event management system designed for a Garba festival. It handles the entire lifecycle of an attendee's experience: from online registration and ticket retrieval to physical event entry via QR code scanning and payment collection at the desk.

### What Problem It Solves
Managing a large-scale event involves dealing with long queues, manual ticket verification, fake passes, and chaotic cash collection. GarbaVerse solves this by digitizing registrations, providing secure QR-coded digital passes, and equipping event admins with a centralized dashboard to scan tickets and manage attendance in real time.

### Who Would Use It
- **Attendees:** To register for the event, view their digital ticket, and present it at the entry gates.
- **Event Admins / Operations Team:** To verify payments, scan QR passes at the door, and monitor live attendance statistics.

### Main Features
- **Public Registration:** A beautiful, responsive landing page to collect attendee details.
- **Digital Tickets:** A digital pass generation system that assigns unique Pass IDs (`DV-GARBA-XXXXX`) and scannable QR codes.
- **Pass Retrieval:** A portal for registered users to pull up their tickets using their Pass ID.
- **Admin Dashboard:** A secured portal (via PIN) that provides live statistics.
- **QR Scanner:** Integrated camera functionality to scan attendee passes and mark them as checked-in.
- **Attendance & Payment Management:** A robust table interface for admins to mark "Cash Received", track check-ins, and view live status.

### Technologies Used
- **Frontend Framework:** React (with Vite for fast builds).
- **Language:** TypeScript (for type safety and reducing runtime errors).
- **Styling:** Tailwind CSS (for rapid, utility-first styling) & Framer Motion (for fluid animations).
- **Backend / Database:** Supabase (PostgreSQL as a Service). Provides database tables, real-time sync, and Row Level Security.
- **QR Code Scanning:** `html5-qrcode` library for processing camera input in the browser.
- **Icons:** `lucide-react` for clean, consistent UI iconography.

**Why this stack?** React and Tailwind allow for extremely fast UI iteration. Supabase eliminates the need for a custom Node.js backend to just do simple CRUD (Create, Read, Update, Delete) operations, accelerating development significantly while maintaining robustness through PostgreSQL.

---

## 2. Project Architecture

The architecture relies on a **BaaS (Backend as a Service)** model. Instead of a custom backend server (like Express.js), the React frontend communicates directly with the Supabase PostgreSQL database using the Supabase JS Client.

```mermaid
flowchart TD
    User([User / Attendee]) --> |Registers / Views Ticket| Frontend(React Frontend)
    Admin([Event Admin]) --> |Scans QR / Manages| Frontend
    
    subgraph Browser
    Frontend
    end
    
    subgraph Supabase Cloud
    Frontend <-->|Supabase JS Client / REST API| SupabaseAPI(Supabase PostgREST)
    SupabaseAPI <--> DB[(PostgreSQL Database)]
    end
```

### Components
1. **Frontend (React/Vite):** Handles routing, state management, form validation, QR scanning, and UI rendering.
2. **Backend (Supabase PostgREST):** Supabase automatically wraps the PostgreSQL database in a secure REST API.
3. **Database (PostgreSQL):** Stores registrations, attendance logs, and sessions. Data integrity is enforced via SQL constraints.
4. **Authentication:** The admin panel currently uses a simple, hardcoded PIN mechanism (`1234`) acting as an operations lock screen.

---

## 3. Complete Folder and File Structure

```text
c:\Codes\Websites\Garba\
├── src/
│   ├── components/
│   │   ├── admin/             # Admin dashboard UI, QR Scanner, Data Tables
│   │   ├── animations/        # Reusable Framer Motion components
│   │   ├── forms/             # Registration input fields
│   │   ├── layout/            # Navigation, Footer, wrappers
│   │   ├── sections/          # Landing page sections (Hero, Features, etc.)
│   │   ├── ticket/            # Digital ticket visual components
│   │   └── ui/                # Generic buttons, badges, inputs
│   ├── hooks/
│   │   ├── useAdminStore.ts   # Zustand-style state management for admin data
│   │   └── useRegistration.ts # Logic for submitting user registrations
│   ├── lib/
│   │   ├── supabase.ts        # Supabase client initialization
│   │   ├── constants.ts       # Global config (pricing, event dates)
│   │   └── utils.ts           # Helper functions (date formatting, ID generation)
│   ├── pages/
│   │   ├── AdminPage.tsx      # Entry point for the Operations Desk
│   │   ├── HomePage.tsx       # Landing page entry point
│   │   └── RetrieveTicketPage.tsx # Portal for users to fetch their passes
│   ├── types/
│   │   └── index.ts           # TypeScript interfaces (Participant, TicketData)
│   ├── App.tsx                # Main router / component switcher
│   └── main.tsx               # Application entry point (ReactDOM.render)
├── package.json               # Dependencies and scripts
└── vite.config.ts             # Vite build configuration (includes basic-ssl for mobile testing)
```

### Important Files Deep-Dive
- `src/main.tsx`: The very first file that executes. It mounts the React application (`App.tsx`) to the `index.html` DOM.
- `src/App.tsx`: Acts as the root component. It handles basic routing (switching between Home, Admin, and Ticket Retrieval pages based on URL paths or state).
- `src/lib/supabase.ts`: Connects your app to the database. It exports `supabase`. *Other files depend on this to read/write data. It should NOT contain UI code.*
- `src/hooks/useAdminStore.ts`: Centralized state management. Instead of passing props down 10 levels, this hook fetches participants from Supabase and stores them globally for the Admin dashboard to use.

---

## 4. How the Application Starts

1. **The Operating System** executes `npm run dev`.
2. **Vite (Package Manager / Bundler)** starts a local development server and serves `index.html`.
3. The browser requests `src/main.tsx` (the entry point).
4. **Environment Variables** (`.env`) are loaded by Vite (e.g., `VITE_SUPABASE_URL`) and injected into the app.
5. **Database Connection** is prepared in `src/lib/supabase.ts` using the loaded environment variables.
6. `ReactDOM.createRoot` renders the `<App />` component.
7. `<App />` determines which page to show based on the current state/URL (e.g., `<HomePage />`).

---

## 5. Explain the Core Concepts Before the Code

Before building this, you must understand:

- **State Management (React `useState`):** How a UI component remembers data (like what the user typed in a text box). When state changes, the UI automatically updates.
- **Side Effects (React `useEffect`):** How React handles things outside of rendering, like fetching data from a database when a page first loads, or setting up a timer.
- **Props:** How a parent component passes data down to a child component (e.g., passing a `ticket` object to a `<DigitalTicket />` component to render it).
- **Supabase & PostgREST:** Supabase takes a normal SQL database and instantly creates a web API for it. Instead of writing `SELECT * FROM registrations`, you write `supabase.from('registrations').select('*')` in JavaScript.
- **Asynchronous JavaScript (`async/await`):** When you ask the database for information, it takes time over the network. You must `await` the response before executing the next line of code.

---

## 6. Trace Every Major Feature End-to-End

### Feature: Admin Checks In a Participant

```text
Admin clicks "Check In Door Entry" on the Scanner or Table
        ↓
Frontend calls `checkIn(participantId)` in `useAdminStore.ts`
        ↓
`supabase.from('participant_attendance').insert(...)` is executed via JS client
        ↓
HTTP POST request sent to Supabase API
        ↓
Supabase Database creates a new attendance log record
        ↓
Database triggers update the local state of the participant to 'CHECKED_IN'
        ↓
Frontend `useAdminStore.ts` updates the `participants` array in React memory
        ↓
React automatically re-renders the Table and Stats dashboard to reflect the +1 check-in
```

---

## 7. Explain the Code Flow

### Generating a Pass ID
When a user registers, they are assigned a Pass ID. Let's look at how it works conceptually:

```pseudocode
function generatePassId():
    Get current year (e.g., 2026)
    Generate 5 random alphanumeric characters
    Format as "DV-GARBA-[YEAR]-[RANDOM]"
    Return the string
```

In the real project (`src/lib/utils.ts`):
```typescript
export const generatePassId = () => {
  const prefix = 'DV-GARBA';
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `${prefix}-${random}`;
};
```
**Why?** The user needs a short, memorable, but unique identifier that they can use to retrieve their ticket later.

---

## 8. Database Deep Dive

The project uses PostgreSQL hosted on Supabase.

```mermaid
erDiagram
    registrations ||--o{ participant_attendance : logs
    registrations {
        uuid id PK
        text pass_id
        text name
        text payment_status
        timestamp created_at
    }
    attendance_sessions {
        uuid id PK
        date session_date
        text session_name
    }
    participant_attendance {
        uuid id PK
        uuid registration_id FK
        uuid session_id FK
        text status
        timestamp updated_at
    }
```

- `registrations`: The core table. Stores user details, their unique `pass_id`, and whether they have paid (`payment_status`).
- `attendance_sessions`: Represents a specific day or event (e.g., "Day 1 Garba").
- `participant_attendance`: A linking table tracking the status (`CHECKED_IN`, `CHECKED_OUT`) of a specific user on a specific session.

**Design Choice:** Why not just put `attendance_status` directly on the `registrations` table? Because an event might span multiple days. A separate table allows a user to check in on Day 1, leave, and check in again on Day 2, maintaining a historical log of all entries.

---

## 9. API Documentation

Because we use Supabase, we don't write custom API routes. Instead, we use the Supabase Client. However, under the hood, it operates as a REST API.

**Example: Fetching a user's ticket**
- **Method:** `GET`
- **Path:** `/rest/v1/registrations?pass_id=eq.DV-GARBA-12345`
- **Purpose:** Look up a registration by Pass ID.
- **Request Flow:** The user types `DV-GARBA-12345` into `RetrieveTicketPage.tsx`. The frontend calls `supabase.from('registrations').select('*').eq('pass_id', query).single()`.
- **Response Format:** A JSON object containing the user's name, category, and payment status.
- **Errors:** If the Pass ID doesn't exist, Supabase returns a `406 Not Acceptable` or `PGRST116` error (Row not found).

---

## 10. Frontend Deep Dive

### State Management
The project relies on localized state (`useState`) for simple things like form inputs and UI toggles (e.g., is the sidebar open?). For heavy lifting in the Admin panel, it uses a custom hook `useAdminStore.ts` that acts as a centralized store. It fetches all participants once and shares that array with the Dashboard, the Scanner, and the Data Table.

### Routing
Currently, the app uses conditional rendering in `App.tsx` (e.g., `if (path === '/admin') return <AdminPage />`) instead of a heavy library like `react-router-dom`. This keeps the bundle small and simple for a single-event site.

---

## 11. Backend Deep Dive

The "backend" is entirely managed by Supabase.
Responsibilities are separated like this:
- **Database Layer:** Tables, constraints, and Row Level Security (RLS) policies.
- **API Layer:** Handled automatically by PostgREST (built into Supabase).
- **Service Layer:** Resides on the *frontend* inside `lib/supabase.ts` and `hooks/`.

---

## 12. Authentication and Security

**Admin Portal Security:**
Currently, the admin portal is protected by a client-side hardcoded PIN (`1234`) in `AdminPage.tsx`. 
*SECURITY WARNING:* This is **not secure** for production. Anyone who knows how to read JavaScript source code in their browser can bypass this.
*Recommendation:* Implement Supabase Auth (Email/Password) to issue secure JWTs for admin access, and restrict database table updates (RLS) to only authenticated users.

**Database Security:**
Currently, Supabase Row Level Security (RLS) is configured to allow `anon` (anonymous public) read/write access to allow public registrations. 
*Recommendation:* In production, `registrations` should only be publicly insertable, and only readable if the exact `pass_id` is known.

---

## 13. Error Handling

**Flow of an Error:**
```text
Database Error (e.g., duplicate Pass ID)
    ↓
Supabase API returns HTTP 409
    ↓
`useRegistration.ts` catches the error in `try/catch`
    ↓
Hook sets `error` state string
    ↓
Frontend `<RegistrationForm />` renders a red error alert box to the user
```
Errors are mostly handled via standard JavaScript `try/catch` blocks surrounding asynchronous database calls.

---

## 14. Configuration and Environment Variables

The project uses a `.env` file at the root.

- `VITE_SUPABASE_URL`: The unique URL to your Supabase project instance. Used to route database requests.
- `VITE_SUPABASE_ANON_KEY`: The public API key to access your database. It is safe to expose in the browser, provided your database is protected by Row Level Security (RLS).

Example `.env`:
```text
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUz...
```

---

## 15. Dependencies

- `react` & `react-dom`: The core UI library.
- `tailwindcss`: Utility-first CSS framework for styling without writing custom CSS files.
- `@supabase/supabase-js`: The official client library to talk to the Supabase database.
- `html5-qrcode`: Vital for the Admin QR scanner. It accesses the device camera and decodes QR patterns in the browser.
- `lucide-react`: An icon library. Replaces the need for SVG files cluttering the codebase.
- `motion/react`: Used for smooth, physics-based animations (like flipping the digital ticket or shaking the PIN pad on error).

---

## 16. Build Process

- **Development:** Running `npm run dev` spins up Vite. Vite heavily leverages native ES modules in the browser, meaning it doesn't need to bundle your entire app every time you save a file. This results in instant updates (HMR).
- **Mobile Testing:** Because accessing a device camera (`html5-qrcode`) requires a secure context (HTTPS), the project uses `@vitejs/plugin-basic-ssl` in `vite.config.ts` to simulate HTTPS locally.
- **Production:** Running `npm run build` runs the TypeScript compiler (`tsc`) to check for type errors, then uses Rollup (via Vite) to compile, minify, and bundle all code into tiny static files in a `/dist` folder.

---

## 17. Testing

*Note: The project currently relies on manual testing.*
To add tests in the future:
1. Install `vitest` and `@testing-library/react`.
2. Write unit tests for utility functions (e.g., testing that `generatePassId` always returns 14 characters).
3. Write component tests (e.g., testing that `<ParticipantsTable />` hides the "Manage" button when a user is Verified).

---

## 18. Debugging Guide

**If the QR Camera isn't working on a mobile device:**
1. Check the browser console. If it says `Cannot read properties of undefined (reading 'getUserMedia')`, the browser is blocking camera access because the site is not running on `https://`.
2. **Fix:** Ensure the Vite dev server is running with the basic-ssl plugin, or deploy to a secure production domain.

**If the Database isn't updating:**
1. Open the Browser Developer Tools (F12) -> Network Tab.
2. Perform the action (e.g., Register).
3. Find the network request to `your-supabase-url/rest/v1/...`.
4. Click it and check the "Response" tab. Supabase provides highly detailed error messages (e.g., "duplicate key value violates unique constraint").

---

## 19. Deployment

To deploy this application:
1. Push your code to a GitHub repository.
2. Sign up for Vercel or Netlify.
3. Import your GitHub repository.
4. **Crucial:** Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to the Environment Variables section in Vercel/Netlify settings.
5. Click Deploy. Vercel will automatically run `npm run build` and serve the `/dist` folder globally over HTTPS.

---

## 20. How to Rebuild This Project Without AI

### Phase 1 — Learn the prerequisites
- Understand HTML, CSS, and basic modern JavaScript (ES6 arrows, async/await, destructuring).
- Take a crash course in React (components, props, `useState`, `useEffect`).
- Read the Supabase "Quickstart" documentation for React.

### Phase 2 — Create the project
Run `npm create vite@latest garba-project -- --template react-ts`.
Install Tailwind CSS following their official Vite guide.

### Phase 3 — Build the database
Log into Supabase. Go to the SQL Editor.
Write and run SQL to create the `registrations` table (columns: id, name, email, pass_id, payment_status).

### Phase 4 — Connect frontend and backend
Install `@supabase/supabase-js`.
Create `src/lib/supabase.ts`, paste your URL and Anon Key from the Supabase dashboard.

### Phase 5 — Build the Registration Form (Frontend)
Create a form in React. When the user hits submit, gather the data into an object, generate a Pass ID, and run `await supabase.from('registrations').insert([data])`. Verify it worked by checking the Supabase dashboard.

### Phase 6 — Build the Digital Ticket
Use a library like `qrcode.react` to generate a QR code whose value is the Pass ID. Design a nice ticket UI using Tailwind.

### Phase 7 — Build the Admin Dashboard
Create a new page. Use `useEffect` to run a `SELECT *` query on the `registrations` table when the page loads. Store the result in a React state array and `.map()` over it to render an HTML `<table>`.

### Phase 8 — Add the Scanner
Install `html5-qrcode`. Look at their documentation for React. Create a component that mounts the scanner to a `div`. When a QR code is detected, take the string (Pass ID), search your local state array for a match, and update the database payment status.

---

## 21. "If I Were Building This Today" Guide

1. **Initialize:** `npm create vite@latest . -- --template react-ts`
2. **Install core tools:** `npm install tailwindcss postcss autoprefixer lucide-react @supabase/supabase-js`
3. **Configure Tailwind:** `npx tailwindcss init -p`
4. **Setup Database:** Create a Supabase project, get the keys, and create the schema.
5. **Build UI Skeleton:** Create `HomePage.tsx`, `AdminPage.tsx`. Setup a basic `App.tsx` state to switch between them.
6. **Implement Logic:** Wire up the forms to Supabase.
7. **Refine:** Add animations and polishing touches.
8. **Deploy:** Push to Vercel.

---

## 22. Explain the "Why", Not Just the "How"

**Why Supabase instead of MongoDB/Node.js?**
For an event app, you need relational data (e.g., A registration *has many* attendance logs). Relational databases (SQL) are much better suited for this than NoSQL (MongoDB). Supabase removes the need to write and host a Node/Express API to talk to the SQL database, cutting development time by 50%.

**Why use html5-qrcode?**
Scanning QR codes natively in the web browser requires complex video stream parsing. `html5-qrcode` abstracts away device compatibility issues (iOS vs Android camera permissions) and provides a pre-built scanning UI out of the box.

---

## 23. Beginner-to-Advanced Explanation: React State

**Beginner:** State is how React remembers things. If a user types their name, state holds that name.

**Intermediate:** State is managed by the `useState` hook. When you call the setter function (e.g., `setName('John')`), React destroys the old UI and completely redraws (re-renders) the component with the new data.

**Advanced:** React batches state updates for performance. If you call `setName` and `setEmail` back-to-back, React only triggers one re-render cycle. For complex, deeply nested component trees where many components need the same data (like our Admin Dashboard), passing state as props creates "prop drilling." This is why we use a global state manager (like Zustand or custom context hooks) to elevate state out of the component tree entirely.

---

## 24. Glossary

- **API (Application Programming Interface):** A set of rules that lets different software talk to each other.
- **Component:** A reusable block of UI code in React (e.g., a Button).
- **Hook:** Special functions in React (starting with `use`) that let you "hook into" React features like state or lifecycle.
- **PostgreSQL:** A highly advanced, open-source relational database.
- **RLS (Row Level Security):** A database feature that restricts which users can view or edit specific rows of data.
- **TypeScript:** A stricter version of JavaScript that forces you to define the "shape" of your data (Types), preventing bugs before you even run the code.

---

## 25. Learning Checklist

- [ ] I understand how the React frontend talks directly to Supabase.
- [ ] I understand the folder structure and why UI components are separated from logic (`hooks`/`lib`).
- [ ] I understand the database schema and the relationship between registrations and attendance.
- [ ] I understand the flow of data from typing in a form to saving in the database.
- [ ] I understand how the Admin Panel fetches and filters data.
- [ ] I can debug a camera permission issue on mobile.
- [ ] I know how to deploy a Vite React app to Vercel.

---

## 26. Rebuild Challenge

Test your understanding by completing these tasks in a blank project, without looking at the original code:

1. **Project Setup:** Initialize a Vite+React+TS project and install Tailwind.
2. **Database:** Create a Supabase project with a single table: `users` (name, email).
3. **Form Integration:** Build a React form that inserts a new user into your Supabase table.
4. **Data Fetching:** Build a simple dashboard page that fetches all users from the table and displays them in a list.
5. **Delete Action:** Add a button next to each user that, when clicked, deletes them from the Supabase database and updates the UI.

*If you can complete this challenge, you possess the core architectural understanding required to build GarbaVerse.*
