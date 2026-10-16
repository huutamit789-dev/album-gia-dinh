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

-- CHO PHÉP ĐỌC VÀ GHI DỮ LIỆU
CREATE POLICY "Public Read Members" ON members FOR SELECT USING (true);
CREATE POLICY "Public All Members" ON members FOR ALL USING (true);

CREATE POLICY "Public Read Albums" ON albums FOR SELECT USING (true);
CREATE POLICY "Public All Albums" ON albums FOR ALL USING (true);

CREATE POLICY "Public Read Photos" ON photos FOR SELECT USING (true);
CREATE POLICY "Public All Photos" ON photos FOR ALL USING (true);

-- ==============================================================================
-- DỮ LIỆU KHỞI TẠO MẪU (SEED DATA)
-- ==============================================================================

-- Thêm thành viên
INSERT INTO members (id, name, relation, dob, bio, avatar) VALUES
('huu_tam', 'Hữu Tâm', 'Chú rể / Gia chủ', 'Đám cưới trọng đại', 'Nhân vật chính lịch lãm, nam tính và hạnh phúc nhất trong ngày chung đôi cùng Tú Tú.', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400'),
('tu_tu', 'Tú Tú', 'Cô dâu xinh đẹp', 'Đám cưới trọng đại', 'Nàng công chúa rạng rỡ, dịu dàng trong tà áo dài cưới sánh bước bên Hữu Tâm xây tổ ấm.', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'),
('vợ', 'Ngọc Hân', 'Chị dâu / Người thân', '12/04/1992', 'Người phụ nữ chu đáo, luôn hỗ trợ lo toan mọi việc lớn nhỏ trong các dịp lễ hội gia tộc.', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400'),
('cô_híu', 'Cậu Híu', 'Em họ / Phụ rể', '25/09/1995', 'Phụ rể nhiệt tình, năng nổ và luôn pha trò cười vui hết mình trong ngày cưới Hữu Tâm - Tú Tú.', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400'),
('bố_mẹ', 'Ông Bà Nội', 'Bố mẹ gia chủ', '05/11/1960', 'Điểm tựa tinh thần vững chắc, hân hoan chứng kiến ngày vui của con cháu.', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=400'),
('con_gái', 'Bé Bắp', 'Con gái yêu / Thiên thần nhỏ', '10/06/2018', 'Công chúa nhỏ đáng yêu, luôn mang lại tiếng cười và niềm vui cho cả đại gia đình.', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400')
ON CONFLICT (id) DO NOTHING;

-- Thêm các album
INSERT INTO albums (id, title, year, province, event, location, cover, description) VALUES
(1, 'Đám Cưới Hữu Tâm & Tú Tú', '2026', 'Tây Ninh', 'Đám Cưới', 'Tư gia Nhà Trai & Nhà Gái (Long Hoa, Tây Ninh)', 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000', 'Ngày trọng đại kết duyên trăm năm giữa Hữu Tâm và Tú Tú trong sự chúc phúc nồng nhiệt của họ hàng hai bên.'),
(2, 'Tết Sum Vầy Đón Giao Thừa', '2026', 'Tây Ninh', 'Tết Nguyên Đán', 'Nhà Nội (Long Hoa, Tây Ninh)', 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=1000', 'Bữa cơm sum họp gia đình ngày đầu năm mới Bính Ngọ 2026 đầm ấm và vui tươi.'),
(3, 'Du Lịch Khám Phá Đà Lạt Mùa Mây', '2025', 'Lâm Đồng', 'Du Lịch', 'Đồi Chè Cầu Đất (Đà Lạt)', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000', 'Chuyến đi săn mây và thưởng thức không khí se lạnh tại thành phố ngàn hoa.')
ON CONFLICT (id) DO NOTHING;

-- Thêm các bức ảnh
INSERT INTO photos (id, album_id, title, date, year, province, event, location, img, people, description, likes, liked) VALUES
(101, 1, 'Khoảnh Khắc Trao Nhẫn Cưới Thiêng Liêng', '10/03/2026', '2026', 'Tây Ninh', 'Đám Cưới', 'Lễ Gia Tiên Nhà Trai (Tây Ninh)', 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1000', ARRAY['huu_tam', 'tu_tu'], 'Ánh mắt hạnh phúc ngập tràn khi Hữu Tâm chính thức trao nhẫn cưới cho cô dâu Tú Tú.', 88, true),
(102, 1, 'Nụ Cười Rạng Rỡ Cô Dâu Chú Rể', '10/03/2026', '2026', 'Tây Ninh', 'Đám Cưới', 'Sảnh Tiệc Cưới (Tây Ninh)', 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1000', ARRAY['huu_tam', 'tu_tu', 'cô_híu'], 'Tú Tú trong chiếc váy cưới lộng lẫy cùng chú rể Hữu Tâm đón khách cùng sự đồng hành của Cậu Híu.', 64, false),
(103, 1, 'Chụp Ảnh Kỷ Niệm Cùng Họ Hàng Hai Bên', '10/03/2026', '2026', 'Tây Ninh', 'Đám Cưới', 'Sân Khấu Lễ Cưới', 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=1000', ARRAY['huu_tam', 'tu_tu', 'bố_mẹ', 'vợ'], 'Cả gia đình chụp bức ảnh truyền thống lưu giữ ngày vui trọng đại.', 52, false),
(201, 2, 'Mâm Cơm Giao Thừa Ấm Cúng', '16/02/2026', '2026', 'Tây Ninh', 'Tết Nguyên Đán', 'Nhà Nội (Tây Ninh)', 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&q=80&w=1000', ARRAY['vợ', 'bố_mẹ', 'huu_tam', 'con_gái'], 'Cùng nhau nâng ly chúc mừng năm mới sức khỏe dồi dào, vạn sự hanh thông.', 31, false),
(301, 3, 'Săn Mây Sớm Tại Cầu Đất', '15/10/2025', '2025', 'Lâm Đồng', 'Du Lịch', 'Đồi Chè Cầu Đất (Đà Lạt)', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000', ARRAY['tu_tu', 'huu_tam', 'cô_híu', 'con_gái'], 'Tận hưởng khoảnh khắc bình minh tuyệt đẹp cùng những người thân yêu.', 45, true)
ON CONFLICT (id) DO NOTHING;
