import { Album, FamilyMember } from "@/types/album";

export const DEFAULT_MEMBERS: FamilyMember[] = [
  {
    id: "huu_tam",
    name: "Hữu Tâm",
    relation: "Chú rể / Gia chủ",
    dob: "Đám cưới trọng đại",
    bio: "Nhân vật chính lịch lãm, nam tính và hạnh phúc nhất trong ngày chung đôi cùng Tú Tú.",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "tu_tu",
    name: "Tú Tú",
    relation: "Cô dâu xinh đẹp",
    dob: "Đám cưới trọng đại",
    bio: "Nàng công chúa rạng rỡ, dịu dàng trong tà áo dài cưới sánh bước bên Hữu Tâm xây tổ ấm.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "vợ",
    name: "Ngọc Hân",
    relation: "Chị dâu / Người thân",
    dob: "12/04/1992",
    bio: "Người phụ nữ chu đáo, luôn hỗ trợ lo toan mọi việc lớn nhỏ trong các dịp lễ hội gia tộc.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "cô_híu",
    name: "Cậu Híu",
    relation: "Em họ / Phụ rể",
    dob: "25/09/1995",
    bio: "Phụ rể nhiệt tình, năng nổ và luôn pha trò cười vui hết mình trong ngày cưới Hữu Tâm - Tú Tú.",
    avatar:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "bố_mẹ",
    name: "Ông Bà Nội",
    relation: "Bố mẹ gia chủ",
    dob: "05/11/1960",
    bio: "Điểm tựa tinh thần vững chắc, hân hoan chứng kiến ngày vui của con cháu.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=400",
  },
];

export const DEFAULT_ALBUMS: Album[] = [
  {
    id: 1,
    title: "Đám Cưới Hữu Tâm & Tú Tú",
    year: "2026",
    province: "Tây Ninh",
    location: "Tư gia Nhà Trai & Nhà Gái (Long Hoa, Tây Ninh)",
    cover:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000",
    description:
      "Ngày trọng đại kết duyên trăm năm giữa Hữu Tâm và Tú Tú trong sự chúc phúc nồng nhiệt của họ hàng hai bên.",
    photos: [
      {
        id: 101,
        title: "Khoảnh Khắc Trao Nhẫn Cưới Thiêng Liêng",
        date: "10/03/2026",
        location: "Lễ Gia Tiên Nhà Trai (Tây Ninh)",
        img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1000",
        people: ["huu_tam", "tu_tu"],
        description:
          "Ánh mắt hạnh phúc ngập tràn khi Hữu Tâm chính thức trao nhẫn cưới cho cô dâu Tú Tú.",
        likes: 88,
        liked: true,
      },
      {
        id: 102,
        title: "Nụ Cười Rạng Rỡ Cô Dâu Chú Rể",
        date: "10/03/2026",
        location: "Sảnh Tiệc Cưới (Tây Ninh)",
        img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1000",
        people: ["huu_tam", "tu_tu", "cô_híu"],
        description:
          "Tú Tú trong chiếc váy cưới lộng lẫy cùng chú rể Hữu Tâm đón khách cùng sự đồng hành của Cậu Híu.",
        likes: 64,
        liked: false,
      },
      {
        id: 103,
        title: "Chụp Ảnh Kỷ Niệm Cùng Họ Hàng Hai Bên",
        date: "10/03/2026",
        location: "Sân Khấu Lễ Cưới",
        img: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=1000",
        people: ["huu_tam", "tu_tu", "bố_mẹ", "vợ"],
        description:
          "Cả gia đình chụp bức ảnh truyền thống lưu giữ ngày vui trọng đại.",
        likes: 52,
        liked: false,
      },
    ],
  },
  {
    id: 2,
    title: "Tết Sum Vầy Đón Giao Thừa",
    year: "2026",
    province: "Tây Ninh",
    location: "Nhà Nội (Long Hoa, Tây Ninh)",
    cover:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=1000",
    description:
      "Bữa cơm sum họp gia đình ngày đầu năm mới Bính Ngọ 2026 đầm ấm và vui tươi.",
    photos: [
      {
        id: 201,
        title: "Mâm Cơm Giao Thừa Ấm Cúng",
        date: "16/02/2026",
        location: "Nhà Nội (Tây Ninh)",
        img: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&q=80&w=1000",
        people: ["vợ", "bố_mẹ", "huu_tam"],
        description:
          "Cùng nhau nâng ly chúc mừng năm mới sức khỏe dồi dào, vạn sự hanh thông.",
        likes: 31,
        liked: false,
      },
    ],
  },
  {
    id: 3,
    title: "Du Lịch Khám Phá Đà Lạt Mùa Mây",
    year: "2025",
    province: "Lâm Đồng",
    location: "Đồi Chè Cầu Đất (Đà Lạt)",
    cover:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000",
    description:
      "Chuyến đi săn mây và thưởng thức không khí se lạnh tại thành phố ngàn hoa.",
    photos: [
      {
        id: 301,
        title: "Săn Mây Sớm Tại Cầu Đất",
        date: "15/10/2025",
        location: "Đồi Chè Cầu Đất (Đà Lạt)",
        img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000",
        people: ["tu_tu", "huu_tam", "cô_híu"],
        description:
          "Tận hưởng khoảnh khắc bình minh tuyệt đẹp cùng những người thân yêu.",
        likes: 45,
        liked: true,
      },
    ],
  },
];
