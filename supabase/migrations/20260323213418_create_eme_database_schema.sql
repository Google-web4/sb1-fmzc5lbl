/*
  # Medical Engineering Encyclopedia (EME) Database Schema

  ## Overview
  Complete database schema for a next-generation medical devices encyclopedia app
  with AI diagnostics, social features, and marketplace capabilities.

  ## New Tables

  ### 1. `profiles`
  Extended user profiles with phone authentication
  - `id` (uuid, references auth.users)
  - `phone_number` (text, unique) - Primary identifier
  - `full_name` (text)
  - `profile_picture` (text) - URL to image
  - `user_level` (text) - Beginner/Professional/Expert
  - `points` (integer) - Gamification
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. `devices`
  Medical devices catalog (1000+ devices)
  - `id` (uuid, primary key)
  - `name` (text)
  - `category` (text)
  - `manufacturer` (text)
  - `image_url` (text)
  - `short_description` (text)
  - `overview` (text)
  - `technical_specs` (jsonb)
  - `created_at` (timestamptz)

  ### 3. `device_details`
  Detailed device information
  - `id` (uuid, primary key)
  - `device_id` (uuid, references devices)
  - `common_faults` (jsonb array)
  - `repairs_maintenance` (jsonb array)
  - `problems_troubleshooting` (jsonb array)
  - `technical_info` (jsonb)

  ### 4. `videos`
  TikTok-style educational videos
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `device_id` (uuid, references devices, nullable)
  - `video_url` (text)
  - `thumbnail_url` (text)
  - `title` (text)
  - `description` (text)
  - `likes_count` (integer)
  - `views_count` (integer)
  - `created_at` (timestamptz)

  ### 5. `video_likes`
  Track user likes on videos
  - `user_id` (uuid, references profiles)
  - `video_id` (uuid, references videos)
  - `created_at` (timestamptz)

  ### 6. `questions`
  Q&A system questions
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `device_id` (uuid, references devices, nullable)
  - `title` (text)
  - `content` (text)
  - `images` (text array)
  - `answers_count` (integer)
  - `created_at` (timestamptz)

  ### 7. `answers`
  Answers to questions
  - `id` (uuid, primary key)
  - `question_id` (uuid, references questions)
  - `user_id` (uuid, references profiles)
  - `content` (text)
  - `images` (text array)
  - `is_accepted` (boolean)
  - `created_at` (timestamptz)

  ### 8. `chat_requests`
  Community chat requests
  - `id` (uuid, primary key)
  - `sender_id` (uuid, references profiles)
  - `receiver_id` (uuid, references profiles)
  - `status` (text) - pending/accepted/rejected
  - `created_at` (timestamptz)

  ### 9. `conversations`
  Chat conversations between users
  - `id` (uuid, primary key)
  - `user1_id` (uuid, references profiles)
  - `user2_id` (uuid, references profiles)
  - `last_message_at` (timestamptz)
  - `created_at` (timestamptz)

  ### 10. `messages`
  Chat messages
  - `id` (uuid, primary key)
  - `conversation_id` (uuid, references conversations)
  - `sender_id` (uuid, references profiles)
  - `content` (text)
  - `image_url` (text, nullable)
  - `created_at` (timestamptz)

  ### 11. `marketplace_items`
  Admin-controlled marketplace
  - `id` (uuid, primary key)
  - `admin_id` (uuid, references profiles)
  - `title` (text)
  - `description` (text)
  - `price` (decimal)
  - `images` (text array)
  - `category` (text)
  - `status` (text) - active/sold
  - `created_at` (timestamptz)

  ### 12. `user_notes`
  Device-specific user notes
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `device_id` (uuid, references devices)
  - `content` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 13. `bookmarks`
  Saved devices
  - `user_id` (uuid, references profiles)
  - `device_id` (uuid, references devices)
  - `created_at` (timestamptz)

  ### 14. `ai_conversations`
  AI chat history
  - `id` (uuid, primary key)
  - `user_id` (uuid, references profiles)
  - `device_id` (uuid, references devices, nullable)
  - `messages` (jsonb array)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Policies for authenticated users to manage their own data
  - Special policies for admin-only operations (marketplace)
  - Public read access for devices catalog
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  phone_number text UNIQUE NOT NULL,
  full_name text NOT NULL,
  profile_picture text DEFAULT '',
  user_level text DEFAULT 'Beginner',
  points integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Devices table
CREATE TABLE IF NOT EXISTS devices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  manufacturer text DEFAULT '',
  image_url text DEFAULT '',
  short_description text DEFAULT '',
  overview text DEFAULT '',
  technical_specs jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE devices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view devices"
  ON devices FOR SELECT
  TO authenticated
  USING (true);

-- Device details table
CREATE TABLE IF NOT EXISTS device_details (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id uuid REFERENCES devices(id) ON DELETE CASCADE UNIQUE,
  common_faults jsonb DEFAULT '[]',
  repairs_maintenance jsonb DEFAULT '[]',
  problems_troubleshooting jsonb DEFAULT '[]',
  technical_info jsonb DEFAULT '{}'
);

ALTER TABLE device_details ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view device details"
  ON device_details FOR SELECT
  TO authenticated
  USING (true);

-- Videos table
CREATE TABLE IF NOT EXISTS videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  device_id uuid REFERENCES devices(id) ON DELETE SET NULL,
  video_url text NOT NULL,
  thumbnail_url text DEFAULT '',
  title text NOT NULL,
  description text DEFAULT '',
  likes_count integer DEFAULT 0,
  views_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view videos"
  ON videos FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own videos"
  ON videos FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own videos"
  ON videos FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own videos"
  ON videos FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Video likes table
CREATE TABLE IF NOT EXISTS video_likes (
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  video_id uuid REFERENCES videos(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  PRIMARY KEY (user_id, video_id)
);

ALTER TABLE video_likes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all likes"
  ON video_likes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can manage own likes"
  ON video_likes FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Questions table
CREATE TABLE IF NOT EXISTS questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  device_id uuid REFERENCES devices(id) ON DELETE SET NULL,
  title text NOT NULL,
  content text NOT NULL,
  images text[] DEFAULT '{}',
  answers_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE questions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view questions"
  ON questions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own questions"
  ON questions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own questions"
  ON questions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own questions"
  ON questions FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Answers table
CREATE TABLE IF NOT EXISTS answers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid REFERENCES questions(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  content text NOT NULL,
  images text[] DEFAULT '{}',
  is_accepted boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE answers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view answers"
  ON answers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own answers"
  ON answers FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own answers"
  ON answers FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own answers"
  ON answers FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Chat requests table
CREATE TABLE IF NOT EXISTS chat_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  receiver_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE chat_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own chat requests"
  ON chat_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can send chat requests"
  ON chat_requests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Users can update received requests"
  ON chat_requests FOR UPDATE
  TO authenticated
  USING (auth.uid() = receiver_id)
  WITH CHECK (auth.uid() = receiver_id);

-- Conversations table
CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user1_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  user2_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  last_message_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user1_id, user2_id)
);

ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own conversations"
  ON conversations FOR SELECT
  TO authenticated
  USING (auth.uid() = user1_id OR auth.uid() = user2_id);

CREATE POLICY "Users can create conversations"
  ON conversations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user1_id OR auth.uid() = user2_id);

CREATE POLICY "Users can update own conversations"
  ON conversations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user1_id OR auth.uid() = user2_id)
  WITH CHECK (auth.uid() = user1_id OR auth.uid() = user2_id);

-- Messages table
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  content text NOT NULL,
  image_url text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view messages in their conversations"
  ON messages FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM conversations
      WHERE conversations.id = messages.conversation_id
      AND (conversations.user1_id = auth.uid() OR conversations.user2_id = auth.uid())
    )
  );

CREATE POLICY "Users can send messages"
  ON messages FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = sender_id);

-- Marketplace items table
CREATE TABLE IF NOT EXISTS marketplace_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text DEFAULT '',
  price decimal(10,2) DEFAULT 0,
  images text[] DEFAULT '{}',
  category text DEFAULT '',
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE marketplace_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view marketplace items"
  ON marketplace_items FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Only specific admins can manage marketplace"
  ON marketplace_items FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.phone_number IN ('07891052261', '07891052259')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.phone_number IN ('07891052261', '07891052259')
    )
  );

-- User notes table
CREATE TABLE IF NOT EXISTS user_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  device_id uuid REFERENCES devices(id) ON DELETE CASCADE,
  content text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notes"
  ON user_notes FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own notes"
  ON user_notes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own notes"
  ON user_notes FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own notes"
  ON user_notes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Bookmarks table
CREATE TABLE IF NOT EXISTS bookmarks (
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  device_id uuid REFERENCES devices(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  PRIMARY KEY (user_id, device_id)
);

ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bookmarks"
  ON bookmarks FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own bookmarks"
  ON bookmarks FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- AI conversations table
CREATE TABLE IF NOT EXISTS ai_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  device_id uuid REFERENCES devices(id) ON DELETE SET NULL,
  messages jsonb DEFAULT '[]',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own AI conversations"
  ON ai_conversations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own AI conversations"
  ON ai_conversations FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_devices_category ON devices(category);
CREATE INDEX IF NOT EXISTS idx_videos_device_id ON videos(device_id);
CREATE INDEX IF NOT EXISTS idx_questions_device_id ON questions(device_id);
CREATE INDEX IF NOT EXISTS idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_user_notes_device_id ON user_notes(device_id);
