-- ATFgroup Database Setup
-- Run this in Supabase SQL Editor (https://supabase.com/dashboard → SQL Editor)

-- 1. Create posts table
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  category TEXT DEFAULT 'general',
  image_url TEXT,
  published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Enable Row Level Security
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- 3. Policy: Anyone can read published posts
CREATE POLICY "Public can read published posts"
  ON posts FOR SELECT
  USING (published = true);

-- 4. Policy: Authenticated users can do everything (for API routes)
-- Since we use the anon key with our own auth, allow all operations via anon key
CREATE POLICY "Service can manage all posts"
  ON posts FOR ALL
  USING (true)
  WITH CHECK (true);

-- 5. Create index for common queries
CREATE INDEX IF NOT EXISTS idx_posts_published ON posts (published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts (slug);

-- 6. Create storage bucket for images
-- Go to Storage in the Supabase dashboard and:
-- a) Create a new bucket called "images"
-- b) Set it to PUBLIC
-- c) Add a policy to allow uploads for authenticated/anon users
