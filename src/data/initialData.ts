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
  {
    id: "con_gái",
    name: "Bé Bắp",
    relation: "Con gái yêu / Thiên thần nhỏ",
    dob: "10/06/2018",
    bio: "Công chúa nhỏ đáng yêu, luôn mang lại tiếng cười và niềm vui cho cả đại gia đình.",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400",
  },
];

export const DEFAULT_ALBUMS: Album[] = [
  {
    id: 1,
    title: "Đám Cưới Hữu Tâm & Tú Tú",
    year: "2026",
    province: "Tây Ninh",
    event: "Đám Cưới",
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
        year: "2026",
        event: "Đám Cưới",
        location: "Lễ Gia Tiên Nhà Trai (Tây Ninh)",
        province: "Tây Ninh",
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
        year: "2026",
        event: "Đám Cưới",
        location: "Sảnh Tiệc Cưới (Tây Ninh)",
        province: "Tây Ninh",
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
        year: "2026",
        event: "Đám Cưới",
        location: "Sân Khấu Lễ Cưới",
        province: "Tây Ninh",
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
    event: "Tết Nguyên Đán",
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
        year: "2026",
        event: "Tết Nguyên Đán",
        location: "Nhà Nội (Tây Ninh)",
        province: "Tây Ninh",
        img: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&q=80&w=1000",
        people: ["vợ", "bố_mẹ", "huu_tam", "con_gái"],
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
    event: "Du Lịch",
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
        year: "2025",
        event: "Du Lịch",
        location: "Đồi Chè Cầu Đất (Đà Lạt)",
        province: "Lâm Đồng",
        img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000",
        people: ["tu_tu", "huu_tam", "cô_híu", "con_gái"],
        description:
          "Tận hưởng khoảnh khắc bình minh tuyệt đẹp cùng những người thân yêu.",
        likes: 45,
        liked: true,
      },
    ],
  },
  {
    id: 4,
    title: "Họp Mặt Đại Gia Tộc Mừng Thọ Ông Bà",
    year: "2025",
    province: "TP. Hồ Chí Minh",
    event: "Họp Mặt Gia Tộc",
    location: "Nhà Ngoại (Quận 3, Sài Gòn)",
    cover:
      "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&q=80&w=1000",
    description:
      "Con cháu tụ họp đông đủ tại nhà ngoại mừng thọ ông bà, chụp chung bức ảnh kỷ niệm đại gia đình vô cùng hoành tráng.",
    photos: [
      {
        id: 401,
        title: "Đại Gia Đình Sum Họp Mừng Thọ",
        date: "02/09/2025",
        year: "2025",
        event: "Họp Mặt Gia Tộc",
        location: "Nhà Ngoại (Quận 3, Sài Gòn)",
        province: "TP. Hồ Chí Minh",
        img: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&q=80&w=1000",
        people: ["bố_mẹ", "vợ", "con_gái", "cô_híu", "huu_tam"],
        description:
          "Con cháu quây quần chúc thọ ông bà sống lâu trăm tuổi cùng con cháu.",
        likes: 38,
        liked: false,
      },
    ],
  },
  {
    id: 5,
    title: "Sinh Nhật Tròn 7 Tuổi Của Bé Bắp",
    year: "2025",
    province: "TP. Hồ Chí Minh",
    event: "Sinh Nhật",
    location: "Nhà Riêng (Tân Bình, Sài Gòn)",
    cover:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1000",
    description:
      "Bánh kem hình công chúa và những món quà bất ngờ từ gia đình làm Bé Bắp cười tít mắt suốt cả buổi tối.",
    photos: [
      {
        id: 501,
        title: "Bé Bắp Thổi Nến Sinh Nhật Tuổi Lên 7",
        date: "10/06/2025",
        year: "2025",
        event: "Sinh Nhật",
        location: "Nhà Riêng (Tân Bình, Sài Gòn)",
        province: "TP. Hồ Chí Minh",
        img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1000",
        people: ["con_gái", "vợ", "huu_tam"],
        description:
          "Bé Bắp nhắm mắt ước một điều ước thật dễ thương trước khi thổi tắt 7 ngọn nến lung linh.",
        likes: 29,
        liked: false,
      },
    ],
  },
  {
    id: 6,
    title: "Kỷ Niệm Ngày Cưới Bên Biển Vũng Tàu",
    year: "2024",
    province: "Bà Rịa - Vũng Tàu",
    event: "Kỷ Niệm Ngày Cưới",
    location: "Resort Ven Biển (Vũng Tàu)",
    cover:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000",
    description:
      "Một bữa tối lãng mạn bên ánh nến tại Vũng Tàu kỷ niệm hành trình hạnh phúc cùng nhau vun đắp tổ ấm.",
    photos: [
      {
        id: 601,
        title: "Bữa Tối Lãng Mạn Bên Bờ Biển",
        date: "20/11/2024",
        year: "2024",
        event: "Kỷ Niệm Ngày Cưới",
        location: "Resort Ven Biển (Vũng Tàu)",
        province: "Bà Rịa - Vũng Tàu",
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000",
        people: ["huu_tam", "tu_tu"],
        description:
          "Khoảnh khắc ngọt ngào bên ly vang đỏ dưới ánh hoàng hôn biển Long Hải.",
        likes: 56,
        liked: true,
      },
    ],
  },
];
