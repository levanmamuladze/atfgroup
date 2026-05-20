# ATFgroup — Λογιστικές Υπηρεσίες

Premium website for ATFgroup accounting services, built with Next.js, Tailwind CSS, and a custom admin panel backed by Supabase.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS 4
- **Database:** Supabase (PostgreSQL)
- **Image Storage:** Supabase Storage
- **Hosting:** Vercel
- **Fonts:** Source Serif 4 + DM Sans (Google Fonts)

## Project Structure

```
src/
├── app/
│   ├── layout.js              Root layout with fonts & SEO metadata
│   ├── globals.css             Design system & Tailwind config
│   ├── page.js                 Homepage
│   ├── news/
│   │   ├── page.js             All articles listing
│   │   └── [slug]/page.js      Single article page
│   ├── admin/
│   │   ├── page.js             Admin login + dashboard
│   │   ├── new/page.js         Create new post
│   │   └── edit/[id]/page.js   Edit existing post
│   └── api/
│       ├── auth/route.js       Login/logout
│       ├── posts/route.js      List & create posts
│       ├── posts/[id]/route.js Get, update, delete post
│       └── upload/route.js     Image upload
├── components/
│   ├── Header.js               Site header/navigation
│   ├── Footer.js               Site footer
│   ├── NewsSection.js          Homepage news feed
│   ├── ContactForm.js          Contact form
│   └── PostForm.js             Post editor (create/edit)
└── lib/
    ├── supabase.js             Supabase client
    ├── db.js                   Database queries
    ├── auth.js                 Admin authentication
    └── utils.js                Date formatting & helpers
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create Supabase project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Click "New Project" (free tier is fine)
3. Wait for the project to be ready

### 3. Set up the database

1. In Supabase dashboard, go to **SQL Editor**
2. Paste the contents of `supabase-setup.sql` and run it
3. Go to **Storage**, create a bucket called `images`, set it to **Public**

### 4. Configure environment

Copy `.env.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJI...
ADMIN_PASSWORD=your-strong-password
ADMIN_SECRET=any-random-string
```

Find your Supabase URL and anon key in **Settings → API**.

### 5. Run

```bash
npm run dev
```

- **Website:** http://localhost:3000
- **Admin panel:** http://localhost:3000/admin

### 6. Deploy to Vercel

1. Push to GitHub
2. Import in Vercel
3. Add the 4 environment variables in Vercel dashboard
4. Deploy

## Admin Panel Usage

Go to `/admin` and enter your password. From there you can:

- **Create** articles with title, excerpt, content, category, and image
- **Edit** any existing article
- **Delete** articles
- **Upload** images (stored in Supabase Storage)
- **Publish/unpublish** articles (drafts are hidden from the public site)

## Database Schema

| Column       | Type        | Description                |
|------------- |------------ |--------------------------- |
| id           | UUID        | Auto-generated primary key |
| title        | text        | Article title              |
| slug         | text        | URL identifier (auto-generated from title) |
| excerpt      | text        | Short description          |
| content      | text        | Full article text          |
| category     | text        | tax, labor, announcement, advisory, general |
| image_url    | text        | Hero image URL             |
| published    | boolean     | Visibility on public site  |
| published_at | timestamptz | Publication date           |
| created_at   | timestamptz | Creation timestamp         |
| updated_at   | timestamptz | Last update timestamp      |
