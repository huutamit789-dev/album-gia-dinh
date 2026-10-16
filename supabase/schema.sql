-- ==============================================================================
-- SCHEMA KHỞI TẠO CƠ SỞ DỮ LIỆU SUPABASE CHO "ALBUM KỶ NIỆM GIA ĐÌNH & SỰ KIỆN"
-- Copy toàn bộ nội dung file này dán vào: Supabase Dashboard -> SQL Editor -> Bấm "RUN"
-- ==============================================================================

-- 1. BẢNG THÀNH VIÊN GIA ĐÌNH (members)
CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  relation TEXT,
  dob TEXT,
  bio TEXT,
  avatar TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. BẢNG ALBUM SỰ KIỆN (albums)
CREATE TABLE IF NOT EXISTS albums (
  id BIGINT PRIMARY KEY,
  title TEXT NOT NULL,
  year TEXT NOT NULL,
  province TEXT NOT NULL,
  location TEXT NOT NULL,
  cover TEXT NOT NULL,
  description TEXT,
  event TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. BẢNG HÌNH ẢNH KỶ NIỆM (photos)
CREATE TABLE IF NOT EXISTS photos (
  id BIGINT PRIMARY KEY,
  album_id BIGINT REFERENCES albums(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  year TEXT,
  province TEXT,
  location TEXT,
  event TEXT,
  img TEXT NOT NULL,
  people TEXT[] DEFAULT '{}',
  description TEXT,
  likes INT DEFAULT 0,
  liked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- BẬT CHẾ ĐỘ BẢO MẬT ROW LEVEL SECURITY (RLS)
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;

-- CHO PHÉP ĐỌC VÀ GHI DỮ LIỆU (IDEMPOTENT POLICIES)
DROP POLICY IF EXISTS "Public Read Members" ON members;
DROP POLICY IF EXISTS "Public All Members" ON members;
CREATE POLICY "Public Read Members" ON members FOR SELECT USING (true);
CREATE POLICY "Public All Members" ON members FOR ALL USING (true);

DROP POLICY IF EXISTS "Public Read Albums" ON albums;
DROP POLICY IF EXISTS "Public All Albums" ON albums;
CREATE POLICY "Public Read Albums" ON albums FOR SELECT USING (true);
CREATE POLICY "Public All Albums" ON albums FOR ALL USING (true);

DROP POLICY IF EXISTS "Public Read Photos" ON photos;
DROP POLICY IF EXISTS "Public All Photos" ON photos;
CREATE POLICY "Public Read Photos" ON photos FOR SELECT USING (true);
CREATE POLICY "Public All Photos" ON photos FOR ALL USING (true);

-- ==============================================================================
-- HOÀN TẤT KHỞI TẠO BẢNG & PHÂN QUYỀN TRUY CẬP
-- (Dữ liệu ban đầu sẽ được Website tự động đồng bộ khi kết nối)
-- ==============================================================================
