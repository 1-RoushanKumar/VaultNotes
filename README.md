# 🔒 NoteLock - Private Notes Vault

A minimalist, secure, and distraction-free note-taking application that puts privacy first. Built with **React** and **Supabase**, NoteLock enforces strict data ownership using **Row Level Security (RLS)** to ensure your notes remain completely private.

[![Live Demo](https://img.shields.io/badge/demo-live-success?style=for-the-badge)](https://notelock.netlify.app/)
[![GitHub](https://img.shields.io/badge/github-repo-blue?style=for-the-badge&logo=github)](https://github.com/1-RoushanKumar/VaultNotes.git)

---

## ✨ Features

- 🔐 **Secure Authentication** - Email/Password and Google OAuth login powered by Supabase
- 🛡️ **Database-Level Privacy** - Row Level Security ensures notes are inaccessible to other users, even via direct API calls
- ✍️ **Full CRUD Operations** - Create, Read, Update, and Delete notes with ease
- 🎨 **Minimalist Design** - Clean, focused interface built with Tailwind CSS
- 📱 **Fully Responsive** - Optimized experience across desktop, tablet, and mobile devices
- 🚀 **Fast & Modern** - Built with Vite for lightning-fast development and production builds
- 🌐 **Landing Page** - Informative public-facing page to showcase the app

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | React (Vite), Tailwind CSS, React Router |
| **Backend** | Supabase (PostgreSQL) |
| **Authentication** | Supabase Auth (Email/Password, Google OAuth) |
| **Security** | PostgreSQL Row Level Security (RLS) |
| **Deployment** | Netlify |

---

## 📸 Screenshots

### Landing Page
<img width="1900" alt="NoteLock Landing Page" src="https://github.com/user-attachments/assets/b3f86211-4dd5-4425-a699-76df9dd5859c" />

### Dashboard
<img width="1903" alt="NoteLock Dashboard" src="https://github.com/user-attachments/assets/ed01c174-efb1-4675-b3af-360d5312de3a" />

---

## ⚙️ Installation & Local Setup

Follow these steps to run NoteLock locally on your machine.

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Supabase account

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/1-RoushanKumar/VaultNotes.git
cd VaultNotes
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Navigate to the **SQL Editor** in your Supabase dashboard
3. Run the following SQL script to create the notes table and security policies:

```sql
-- Create the notes table
CREATE TABLE notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL DEFAULT auth.uid(),
  title TEXT,
  content TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security (RLS)
-- This locks down the table so no one can access data unless explicitly allowed
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view only their own notes
CREATE POLICY "Users can view their own notes"
ON notes FOR SELECT
USING (auth.uid() = user_id);

-- Policy: Users can create their own notes
CREATE POLICY "Users can create their own notes"
ON notes FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update only their own notes
CREATE POLICY "Users can update their own notes"
ON notes FOR UPDATE
USING (auth.uid() = user_id);

-- Policy: Users can delete only their own notes
CREATE POLICY "Users can delete their own notes"
ON notes FOR DELETE
USING (auth.uid() = user_id);
```

### 4️⃣ Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**To find these values:**
- Go to your Supabase project dashboard
- Navigate to **Settings** → **API**
- Copy the **Project URL** and **anon/public** key

### 5️⃣ Run the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to see the app in action.

---

## 🛡️ Security Implementation

NoteLock prioritizes **data ownership** and **privacy** through multiple security layers:

### Database-Level Security

Instead of relying solely on frontend validation, security is enforced directly at the database level:

- **Row Level Security (RLS) Enabled** - The `notes` table has RLS enabled, preventing unauthorized access
- **Strict Policy Enforcement** - PostgreSQL policies use `auth.uid() = user_id` to ensure users can only access their own data
- **Multi-Operation Protection** - Separate policies for SELECT, INSERT, UPDATE, and DELETE operations
- **Defense in Depth** - Even if someone bypasses the frontend, they cannot access data they don't own

### Application-Level Security

- **Context-Based Auth** - Authentication state managed via React Context for consistent protection
- **Protected Routes** - Private routes are inaccessible without valid authentication
- **Secure Token Handling** - Supabase handles JWT tokens securely

---

## 🚀 Deployment

This project is deployed on **Netlify**. To deploy your own instance:

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Add environment variables in Netlify dashboard
4. Deploy!

**Important:** Don't forget to add your environment variables (`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`) in Netlify's environment settings.

---

## 📄 License

This project is open source and available under the **MIT License**.

---

## 👤 Author

**Roushan Kumar**

- GitHub: [@1-RoushanKumar](https://github.com/1-RoushanKumar)
- Project Link: [VaultNotes](https://github.com/1-RoushanKumar/VaultNotes)

---

## 🙏 Acknowledgments

- [Supabase](https://supabase.com) - For the amazing backend infrastructure
- [Tailwind CSS](https://tailwindcss.com) - For the utility-first CSS framework
- [React](https://react.dev) - For the component-based architecture
- [Vite](https://vitejs.dev) - For the blazing-fast build tool

---

<div align="center">

**If you found this project helpful, please consider giving it a ⭐**

Made with ❤️ by Roushan Kumar

</div>
