import type {
  ClientProject,
  JournalArticle,
  Product,
  WoodOption,
} from '../types/store';

export const ASSETS = {
  heroLiving: './src/assets/images/hero_walnut_living_room_1796855432690.jpg',
  beforeRawLiving: './src/assets/images/before_raw_living_room_1796906444838.jpg',
  macroJoinery: './src/assets/images/macro_walnut_joinery_1796906449979.jpg',
  sofa: './src/assets/images/product_walnut_sofa_1796855431997.jpg',
  dining: './src/assets/images/product_dining_table_1796855432756.jpg',
  bed: './src/assets/images/product_walnut_bed_1796855432708.jpg',
  console: './src/assets/images/product_console_cabinet_1796855435628.jpg',
  workshop: './src/assets/images/workshop_craftsman_wood_1796855450486.jpg',
};

const STANDARD_WOODS: WoodOption[] = [
  {
    id: 'oc-cho',
    name: 'Gỗ Óc Chó Bắc Mỹ (Loại 1)',
    origin: 'Nhập khẩu FAS Hoa Kỳ · Lau dầu Rubio Monocoat',
    swatchHex: '#4E3524',
    surcharge: 0,
  },
  {
    id: 'soi-my',
    name: 'Gỗ Sồi Trắng Bắc Mỹ',
    origin: 'Vân sáng thanh lịch · Chống cong vênh tuyệt đối',
    swatchHex: '#B6956B',
    surcharge: -4500000,
  },
  {
    id: 'go-do',
    name: 'Gỗ Gõ Đỏ Pachy Nam Phi',
    origin: 'Thớ gỗ đanh chắc · Sắc đỏ vàng sang trọng',
    swatchHex: '#8C4327',
    surcharge: 3200000,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'mga-001',
    sku: 'MGA-001',
    name: 'Sofa Văng An Nhiên — Gỗ Óc Chó Tay Bo Điêu Khắc & Đệm Lanh Bỉ',
    category: 'phong-khach',
    categoryLabel: 'Phòng Khách',
    craftLabel: 'Gỗ tự nhiên 100%',
    basePrice: 34500000,
    discountPercent: 12,
    isBestSeller: true,
    image: ASSETS.sofa,
    imageAlt: 'Sofa văng gỗ Óc Chó Bắc Mỹ tay bo điêu khắc đệm lanh kem Mộc Gia An',
    summary:
      'Kết cấu mộng âm dương truyền thống kết hợp tay vịn uốn lượn công thái học, đệm mút K43 bọc vải lanh chống thấm.',
    leadTime: '12 – 15 ngày hoàn thiện tại xưởng',
    warranty: 'Bảo hành kết cấu gỗ 15 năm',
    sizes: [
      {
        id: 's-215',
        label: '215 × 85 cm',
        dimensions: 'Dài 215 × Sâu 85 × Cao 78 cm',
        loBanNote: 'Cung Quý Nhân — Phù hợp căn hộ 2–3 phòng ngủ',
        priceMultiplier: 1,
      },
      {
        id: 's-255',
        label: '255 × 90 cm',
        dimensions: 'Dài 255 × Sâu 90 × Cao 78 cm',
        loBanNote: 'Cung Đại Cát — Tỷ lệ vàng cho phòng khách nhà phố',
        priceMultiplier: 1.22,
      },
      {
        id: 's-295',
        label: '295 × 95 cm (Biệt thự)',
        dimensions: 'Dài 295 × Sâu 95 × Cao 78 cm',
        loBanNote: 'Cung Tài Lộc — Chế tác riêng cho phòng khách lớn',
        priceMultiplier: 1.45,
      },
    ],
    woods: STANDARD_WOODS,
  },
  {
    id: 'mga-002',
    sku: 'MGA-002',
    name: 'Bộ Bàn Ăn Trường An — Mặt Gỗ Nguyên Tấm & 6 Ghế Da Bò Ý',
    category: 'phong-an',
    categoryLabel: 'Phòng Ăn',
    craftLabel: 'Nguyên tấm dày 5cm',
    basePrice: 42800000,
    discountPercent: 15,
    isBestSeller: true,
    image: ASSETS.dining,
    imageAlt: 'Bộ bàn ăn 6 ghế gỗ Óc Chó nguyên tấm Mộc Gia An',
    summary:
      'Mặt bàn giữ trọn đường vân cuộn tự nhiên dày 50mm, chân trụ giằng chữ H vững chãi đi kèm 6 ghế tựa ôm lưng bọc da bò Ý.',
    leadTime: '14 – 18 ngày hoàn thiện tại xưởng',
    warranty: 'Bảo hành kết cấu gỗ 15 năm',
    sizes: [
      {
        id: 'd-197',
        label: '197 × 95 cm (6 ghế)',
        dimensions: 'Dài 197 × Rộng 95 × Cao 75 cm',
        loBanNote: 'Cung Đăng Khoa — Tiện nghi cho gia đình 4–6 người',
        priceMultiplier: 1,
      },
      {
        id: 'd-236',
        label: '236 × 105 cm (8 ghế)',
        dimensions: 'Dài 236 × Rộng 105 × Cao 75 cm',
        loBanNote: 'Cung Tài Vượng — Rộng rãi khi tiếp khách sum vầy',
        priceMultiplier: 1.28,
      },
      {
        id: 'd-280',
        label: '280 × 110 cm (10 ghế)',
        dimensions: 'Dài 280 × Rộng 110 × Cao 75 cm',
        loBanNote: 'Cung Hưng Vượng — Dành cho biệt thự & phòng ăn lớn',
        priceMultiplier: 1.55,
      },
    ],
    woods: STANDARD_WOODS,
  },
  {
    id: 'mga-003',
    sku: 'MGA-003',
    name: 'Giường Ngủ Tĩnh Tâm — Đầu Giường Mây Đan Thủ Công & Tab Đồng Bộ',
    category: 'phong-ngu',
    categoryLabel: 'Phòng Ngủ',
    craftLabel: 'Mộng gỗ không đinh vít',
    basePrice: 28900000,
    discountPercent: 10,
    isBestSeller: true,
    image: ASSETS.bed,
    imageAlt: 'Giường ngủ gỗ Óc Chó đầu giường mây đan tự nhiên và 2 tab đầu giường',
    summary:
      'Thiết kế tối giản kết hợp mây mắt cáo tự nhiên đan tay thoáng khí, phản gỗ nguyên thanh chịu lực êm ái tuyệt đối.',
    leadTime: '10 – 14 ngày hoàn thiện tại xưởng',
    warranty: 'Bảo hành kết cấu gỗ 15 năm',
    sizes: [
      {
        id: 'b-160',
        label: '160 × 200 cm (Queen)',
        dimensions: 'Lọt lòng đệm 160 × 200 cm · Kèm 2 tab',
        loBanNote: 'Cung Phú Quý — Tiêu chuẩn phòng ngủ master chung cư',
        priceMultiplier: 1,
      },
      {
        id: 'b-180',
        label: '180 × 200 cm (King)',
        dimensions: 'Lọt lòng đệm 180 × 200 cm · Kèm 2 tab',
        loBanNote: 'Cung Nghênh Phúc — Rộng rãi, thư thái trọn giấc ngủ',
        priceMultiplier: 1.15,
      },
      {
        id: 'b-200',
        label: '200 × 220 cm (Super King)',
        dimensions: 'Lọt lòng đệm 200 × 220 cm · Kèm 2 tab',
        loBanNote: 'Cung Cát Khánh — Chuẩn phòng ngủ biệt thự nghỉ dưỡng',
        priceMultiplier: 1.32,
      },
    ],
    woods: STANDARD_WOODS,
  },
  {
    id: 'mga-004',
    sku: 'MGA-004',
    name: 'Tủ Console Nan Sọc — Tay Nắm Đồng Thau Phay Xước & Bản Lề Giảm Chấn',
    category: 'tu-ke',
    categoryLabel: 'Tủ & Kệ Kiến Trúc',
    craftLabel: 'Nan gỗ phay CNC tinh xảo',
    basePrice: 19600000,
    discountPercent: 15,
    isBestSeller: true,
    image: ASSETS.console,
    imageAlt: 'Tủ console gỗ Óc Chó cánh nan sọc tay nắm đồng thau Mộc Gia An',
    summary:
      'Điểm nhấn tinh tế cho sảnh đón, kệ tivi hoặc tủ trà phòng khách với hệ cánh nan gỗ đồng vân và ray trượt Hafele Đức.',
    leadTime: '7 – 10 ngày hoàn thiện tại xưởng',
    warranty: 'Bảo hành 15 năm gỗ · 5 năm phụ kiện',
    sizes: [
      {
        id: 'c-153',
        label: '153 × 42 × 81 cm',
        dimensions: 'Dài 153 × Sâu 42 × Cao 81 cm',
        loBanNote: 'Cung Tài Đức — Vừa vặn mảng tường sảnh & phòng ăn',
        priceMultiplier: 1,
      },
      {
        id: 'c-197',
        label: '197 × 45 × 81 cm',
        dimensions: 'Dài 197 × Sâu 45 × Cao 81 cm',
        loBanNote: 'Cung Đăng Khoa — Làm kệ TV hoặc tủ trang trí chính',
        priceMultiplier: 1.24,
      },
      {
        id: 'c-236',
        label: '236 × 45 × 81 cm',
        dimensions: 'Dài 236 × Sâu 45 × Cao 81 cm',
        loBanNote: 'Cung Vượng Tài — Dành cho vách tường lớn biệt thự',
        priceMultiplier: 1.46,
      },
    ],
    woods: STANDARD_WOODS,
  },
  {
    id: 'mga-005',
    sku: 'MGA-005',
    name: 'Bộ Phòng Khách Đông Dương — Sofa 3 Chỗ, 2 Ghế Đơn & Bàn Trà Nguyên Tấm',
    category: 'phong-khach',
    categoryLabel: 'Phòng Khách',
    craftLabel: 'Chế tác đồng bộ 1:1',
    basePrice: 68500000,
    discountPercent: 12,
    isBestSeller: true,
    image: ASSETS.heroLiving,
    imageAlt: 'Bộ nội thất phòng khách phong cách Indochine gỗ Óc Chó đồng bộ',
    summary:
      'Giải pháp trọn bộ cho phòng khách biệt thự sân vườn hoặc penthouse: 1 sofa văng dài, 2 ghế thư giãn khung mộng và bàn trà mặt liền tấm.',
    leadTime: '18 – 22 ngày chế tác tại xưởng',
    warranty: 'Bảo hành kết cấu gỗ 15 năm · Bảo dưỡng tận nhà',
    sizes: [
      {
        id: 'l-std',
        label: 'Bộ 4 món (Phòng 25–35 m²)',
        dimensions: 'Sofa 235cm + 2 Ghế đơn + Bàn trà 135cm',
        loBanNote: 'Cân đối trọn vẹn các cung số đỏ Lỗ Ban',
        priceMultiplier: 1,
      },
      {
        id: 'l-villa',
        label: 'Bộ 5 món (Biệt thự 40–60 m²)',
        dimensions: 'Sofa 275cm + 2 Ghế đơn + Bàn trà 155cm + Đôn',
        loBanNote: 'Bề thế chuẩn không gian tiếp khách thượng lưu',
        priceMultiplier: 1.28,
      },
    ],
    woods: STANDARD_WOODS,
  },
  {
    id: 'mga-006',
    sku: 'MGA-006',
    name: 'Bàn Làm Việc & Bàn Trà Nguyên Tấm Bìa Tự Nhiên — Hoàn Thiện Bào Tay',
    category: 'tu-ke',
    categoryLabel: 'Tủ & Kệ Kiến Trúc',
    craftLabel: 'Độc bản từng đường vân',
    basePrice: 24800000,
    discountPercent: 15,
    isBestSeller: true,
    image: ASSETS.workshop,
    imageAlt: 'Nghệ nhân bào tay hoàn thiện mặt bàn gỗ Óc Chó nguyên tấm tại xưởng Mộc Gia An',
    summary:
      'Mỗi tấm gỗ dày 55mm được tuyển chọn riêng, sấy đạt chuẩn độ ẩm 10–12% và đánh bóng 6 lớp dầu thực vật giữ trọn xúc cảm mộc tự nhiên.',
    leadTime: '10 – 12 ngày hoàn thiện tại xưởng',
    warranty: 'Bảo hành chống nứt xé & kết cấu 15 năm',
    sizes: [
      {
        id: 'w-176',
        label: '176 × 81 cm',
        dimensions: 'Dài 176 × Rộng 81 × Cao 75 cm',
        loBanNote: 'Cung Tiến Bảo — Chuẩn bàn giám đốc & phòng trà',
        priceMultiplier: 1,
      },
      {
        id: 'w-215',
        label: '215 × 88 cm',
        dimensions: 'Dài 215 × Rộng 88 × Cao 75 cm',
        loBanNote: 'Cung Quý Nhân — Bàn họp tinh gọn hoặc bàn trà dài',
        priceMultiplier: 1.25,
      },
    ],
    woods: STANDARD_WOODS,
  },
];

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    id: 'proj-1',
    clientName: 'Anh Trần Quốc Bảo',
    roleAndLocation: 'Chủ biệt thự vườn · Ecopark Hưng Yên',
    spaceLabel: 'Phòng khách 48 m² · Gỗ Óc Chó Bắc Mỹ',
    quote:
      'Điều tôi hài lòng nhất là được về xưởng kiểm tra phần mộc từng mộng ghép trước khi lau dầu. Bàn giao thực tế còn ấm và sắc nét hơn bản phối cảnh 3D.',
    outcome: 'Hoàn thiện trọn bộ phòng khách & phòng ăn trong 21 ngày',
    image: ASSETS.heroLiving,
    productId: 'mga-005',
  },
  {
    id: 'proj-2',
    clientName: 'Chị Lê Thanh Thảo',
    roleAndLocation: 'Giám đốc vận hành · Penthouse Thảo Điền, TP.HCM',
    spaceLabel: 'Phòng ăn 8 ghế · Kích thước chuẩn Lỗ Ban 236 cm',
    quote:
      'Đội ngũ tư vấn đo kỹ khoảng lùi ghế và phối màu gỗ hài hòa với sàn đá travertine. Cả nhà rất thích cảm giác mát tay và vân gỗ tự nhiên của mặt bàn.',
    outcome: 'Tối ưu lối đi +35 cm nhờ đo may tỷ lệ riêng',
    image: ASSETS.dining,
    productId: 'mga-002',
  },
  {
    id: 'proj-3',
    clientName: 'KTS. Phạm Hoàng Long',
    roleAndLocation: 'Đối tác thiết kế · Studio Kiến trúc Hà Nội',
    spaceLabel: 'Phòng ngủ Master & Tủ Console · Khu đô thị Starlake',
    quote:
      'Mộc Gia An xử lý độ ẩm gỗ rất kỹ nên suốt hai mùa nồm ẩm vẫn phẳng phiu, cánh tủ nan sọc đóng mở êm ru không một khe hở.',
    outcome: 'Hợp tác thi công 14 căn hộ & biệt thự năm 2025–2026',
    image: ASSETS.bed,
    productId: 'mga-003',
  },
];

export const GUARANTEES = [
  {
    index: 'Cam kết 01',
    title: '100% gỗ tự nhiên nhập khẩu',
    description:
      'Hoàn tiền gấp đôi nếu phát hiện pha tạp gỗ công nghiệp hoặc gỗ rác. Ký xác nhận từng phôi gỗ mộc ngay tại xưởng.',
  },
  {
    index: 'Cam kết 02',
    title: 'Kích thước chuẩn thước Lỗ Ban',
    description:
      'Tùy chỉnh chiều dài, độ sâu và cao độ theo cung số đỏ đẹp, khớp từng centimet với mặt bằng căn hộ hay biệt thự.',
  },
  {
    index: 'Cam kết 03',
    title: 'Bảo hành kết cấu 15 năm',
    description:
      'Quy trình sấy hơi chuẩn độ ẩm 10–12% kết hợp dầu thực vật an toàn sức khỏe, bảo trì làm mới bề mặt định kỳ tại nhà.',
  },
  {
    index: 'Cam kết 04',
    title: 'Duyệt mộc mới hoàn thiện & giao',
    description:
      'Gửi ảnh và video nghiệm thu phần gỗ mộc trước khi sơn phủ; đóng kiện an toàn giao lắp toàn quốc, ưng ý mới thanh toán.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    category: 'Kiến thức gỗ tự nhiên',
    title: 'Bảng giá Nội Thất Gỗ Óc Chó 2026: 4 yếu tố quyết định giá trị một tác phẩm chuẩn xưởng',
    excerpt:
      'Vì sao cùng một mẫu sofa 2m5 nhưng giá chênh lệch từ vài triệu đến vài chục triệu? Giải mã minh bạch phân hạng gỗ FAS và kỹ thuật ghép mộng.',
    readTime: '5 phút đọc',
    date: 'Tháng 11, 2026',
    image: ASSETS.sofa,
    sections: [
      {
        heading: '1. Phân hạng phôi gỗ FAS nhập khẩu so với gỗ xẻ loại 2–3',
        body: 'Gỗ Óc Chó Bắc Mỹ hạng FAS (First and Seconds) có tỷ lệ giác gỗ cực thấp, thớ gỗ đặc, vân cuộn sóng rõ nét và ít mắt chết. Chi phí phôi gỗ FAS thường cao hơn 35–45% so với gỗ loại 2 nhưng đảm bảo độ ổn định màu sắc hàng chục năm.',
      },
      {
        heading: '2. Quy trình sấy hơi chuẩn độ ẩm khí hậu Việt Nam',
        body: 'Nội thất cao cấp bắt buộc phải qua công đoạn tẩm sấy kiểm soát độ ẩm về mức 10–12%. Nhờ đó sản phẩm thích nghi tốt với mùa nồm ẩm miền Bắc và khí hậu nóng khô miền Nam, hạn chế tối đa cong vênh hay co ngót.',
      },
      {
        heading: '3. Kỹ thuật mộng truyền thống & lớp hoàn thiện dầu thực vật',
        body: 'Thay vì bắn đinh lộ đầu hay phủ sơn PU dày che mất vân gỗ, xưởng Mộc Gia An dùng liên kết mộng âm dương bền bỉ và lau 6 lớp dầu thực vật tự nhiên giúp bề mặt thở được, an toàn cho trẻ nhỏ và dễ làm mới sau nhiều năm.',
      },
    ],
  },
  {
    id: 'art-2',
    category: 'Xu hướng không gian sống',
    title: 'Phối gỗ Óc Chó trầm cùng đá travertine và vải lanh: Bí quyết giúp phòng khách thoáng sáng',
    excerpt:
      'Lo ngại nội thất gỗ tự nhiên làm không gian bị tối? Xem ngay tỷ lệ 60-30-10 giữa tường vôi kem, gỗ trầm và ánh sáng tự nhiên từ KTS Mộc Gia An.',
    readTime: '4 phút đọc',
    date: 'Tháng 10, 2026',
    image: ASSETS.console,
    sections: [
      {
        heading: 'Nguyên tắc cân bằng sáng – tối trong phòng khách hiện đại',
        body: 'Gỗ Óc Chó có sắc nâu socola giàu chiều sâu. Khi đặt trên nền tường sơn hiệu ứng vôi kem hoặc sàn đá travertine sáng màu, đường vân gỗ trở thành điểm nhấn điêu khắc nổi bật mà căn phòng vẫn giữ nguyên sự thanh thoát.',
      },
      {
        heading: 'Chọn chất liệu đệm và phụ kiện đồng bộ',
        body: 'Vải lanh Bỉ màu trắng ngà, mây mắt cáo đan tay và tay nắm đồng thau phay xước tạo nên tam giác vật liệu ấm áp, tinh tế — tránh cảm giác nặng nề thường thấy ở đồ gỗ chạm trổ dày đặc.',
      },
    ],
  },
  {
    id: 'art-3',
    category: 'Phong thủy & Thước Lỗ Ban',
    title: 'Cách chọn kích thước Bàn Ăn & Sofa chuẩn thước Lỗ Ban 52.2cm — Tránh 3 lỗi bố trí thường gặp',
    excerpt:
      'Chừa lối đi quanh bàn ăn bao nhiêu centimet là thoải mái? Chọn số đo cung đỏ nào để vừa hợp phong thủy vừa cân đối diện tích phòng?',
    readTime: '6 phút đọc',
    date: 'Tháng 09, 2026',
    image: ASSETS.dining,
    sections: [
      {
        heading: 'Khoảng lùi tối thiểu quanh bàn ăn và bàn trà',
        body: 'Để kéo ghế thoải mái không chạm tường hay tủ bếp, khoảng cách từ mép bàn ăn đến vật cản tối thiểu nên đạt 90 cm. Với sofa và bàn trà, khe hở lý tưởng là 40–45 cm giúp việc đi lại và sử dụng tự nhiên nhất.',
      },
      {
        heading: 'Những kích thước cung đỏ Lỗ Ban phổ biến nhất',
        body: 'Với sofa văng, các mốc 215 cm (Quý Nhân), 255 cm (Đại Cát) và 295 cm (Tài Lộc) vừa vặn với hầu hết mặt bằng căn hộ và nhà phố. Với bàn ăn 6–8 người, mốc 197 cm (Đăng Khoa) và 236 cm (Tài Vượng) luôn được kiến trúc sư ưu tiên.',
      },
    ],
  },
];

export interface WoodAtelierProfile {
  id: string;
  name: string;
  shortName: string;
  origin: string;
  swatchHex: string;
  grainGradient: string;
  eveningGrainGradient: string;
  moisture: string;
  hardness: string;
  finish: string;
  character: string;
  daylightNote: string;
  eveningNote: string;
}

export const WOOD_ATELIER_PROFILES: WoodAtelierProfile[] = [
  {
    id: 'oc-cho',
    name: 'Gỗ Óc Chó Bắc Mỹ (FAS)',
    shortName: 'Óc Chó Bắc Mỹ',
    origin: 'Nhập khẩu Hoa Kỳ · Hạng tuyển chọn FAS',
    swatchHex: '#4E3524',
    grainGradient:
      'linear-gradient(125deg, #3A2518 0%, #5C3E2A 32%, #472E1E 58%, #6D4B35 82%, #3A2518 100%)',
    eveningGrainGradient:
      'linear-gradient(125deg, #2D190C 0%, #6B401F 34%, #4D2B13 60%, #86552D 84%, #2B170B 100%)',
    moisture: '10 – 12%',
    hardness: '1.010 lbf',
    finish: '6 lớp dầu thực vật Rubio',
    character:
      'Sắc nâu socola trầm sang trọng cùng vân cuộn sóng tự nhiên mềm mại, càng sử dụng lâu càng lên nước bóng ấm.',
    daylightNote:
      'Dưới ánh sáng tự nhiên 5500K: lộ rõ tương phản giữa dải vân socola trầm và nền gỗ nâu khói thanh thoát.',
    eveningNote:
      'Dưới đèn vàng ấm 3000K: bề mặt lau dầu hắt ánh hổ phách mượt mà, tạo chiều sâu tĩnh tại cho phòng khách tối.',
  },
  {
    id: 'soi-my',
    name: 'Gỗ Sồi Trắng Bắc Mỹ',
    shortName: 'Sồi Trắng Mỹ',
    origin: 'Nhập khẩu Bắc Mỹ · Xẻ sấy hơi tiêu chuẩn',
    swatchHex: '#B6956B',
    grainGradient:
      'linear-gradient(125deg, #9C7D55 0%, #C6A87E 35%, #AE8D62 62%, #D4BA93 85%, #9C7D55 100%)',
    eveningGrainGradient:
      'linear-gradient(125deg, #8F6736 0%, #CCA162 35%, #A97C44 62%, #E1BA7A 85%, #875F30 100%)',
    moisture: '10 – 12%',
    hardness: '1.360 lbf',
    finish: 'Lau dầu mờ giữ nguyên thớ sáng',
    character:
      'Tông vàng cát thanh lịch, tia gỗ thẳng mịn tạo cảm giác thoáng rộng, đặc biệt ăn ý với căn hộ hiện đại và đá sáng.',
    daylightNote:
      'Dưới ánh sáng tự nhiên 5500K: giữ sắc be cát tinh khôi, phản xạ ánh sáng tốt giúp căn hộ chung cư rộng mắt hơn.',
    eveningNote:
      'Dưới đèn vàng ấm 3000K: chuyển sang tông mật ong ấm áp, hòa quyện hoàn hảo cùng rèm lanh và ánh đèn hắt trần.',
  },
  {
    id: 'go-do',
    name: 'Gỗ Gõ Đỏ Pachy Nam Phi',
    shortName: 'Gõ Đỏ Pachy',
    origin: 'Nam Phi · Tuyển chọn phôi nguyên khối',
    swatchHex: '#8C4327',
    grainGradient:
      'linear-gradient(125deg, #6E311B 0%, #9E4E2E 34%, #7E3A20 60%, #B35E3A 84%, #6E311B 100%)',
    eveningGrainGradient:
      'linear-gradient(125deg, #5F240F 0%, #A94B22 34%, #823415 60%, #C86736 84%, #57200D 100%)',
    moisture: '10 – 12%',
    hardness: '1.810 lbf',
    finish: 'Dầu bóng mờ bảo vệ vân sâu',
    character:
      'Thớ gỗ đanh chắc bậc nhất, sắc đỏ vàng ấm áp mang khí chất bề thế, chịu lực và kháng ẩm vượt trội nhiều thập kỷ.',
    daylightNote:
      'Dưới ánh sáng tự nhiên 5500K: nổi bật đường vân cuộn đanh sắc nét cùng sắc đỏ nâu sang trọng, đầy uy nghi.',
    eveningNote:
      'Dưới đèn vàng ấm 3000K: bừng lên ánh đồng đỏ quý phái, tôn lên vẻ bề thế cho biệt thự tân cổ điển & Indochine.',
  },
];

export interface HeroHotspot {
  id: string;
  productId: string;
  shortLabel: string;
  detailTag: string;
  xPercent: number;
  yPercent: number;
}

export const HERO_HOTSPOTS: HeroHotspot[] = [
  {
    id: 'hs-sofa',
    productId: 'mga-001',
    shortLabel: 'Sofa Văng An Nhiên',
    detailTag: 'Gỗ Óc Chó FAS · 255 cm',
    xPercent: 32,
    yPercent: 56,
  },
  {
    id: 'hs-set',
    productId: 'mga-005',
    shortLabel: 'Bộ Phòng Khách Đông Dương',
    detailTag: 'Bàn trà nguyên tấm & 2 ghế đơn',
    xPercent: 56,
    yPercent: 66,
  },
  {
    id: 'hs-console',
    productId: 'mga-004',
    shortLabel: 'Tủ Console Nan Sọc',
    detailTag: 'Tay nắm đồng thau · 197 cm',
    xPercent: 78,
    yPercent: 48,
  },
];

export interface CraftStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  image: string;
  imageAlt: string;
}

export const CRAFT_STAGES: CraftStage[] = [
  {
    step: '01',
    title: 'Tuyển chọn phôi gỗ FAS nguyên kiện',
    subtitle: 'Loại bỏ hoàn toàn gỗ rác & mắt chết',
    description:
      'Mỗi lô gỗ Óc Chó Bắc Mỹ, Sồi Trắng và Gõ Đỏ Pachy nhập khẩu đều được thợ cả kiểm tra từng thanh, ghép đồng vân và ký xác nhận trực tiếp cùng gia chủ trước khi xẻ phôi.',
    metricLabel: 'Tỷ lệ tuyển lọc phôi',
    metricValue: 'Top 15% hạng FAS',
    image: ASSETS.workshop,
    imageAlt: 'Nghệ nhân Mộc Gia An tuyển chọn và bào tay phôi gỗ Óc Chó FAS tại xưởng',
  },
  {
    step: '02',
    title: 'Tẩm sấy hơi cân bằng độ ẩm 10 – 12%',
    subtitle: 'Thích nghi trọn vẹn khí hậu 4 mùa Việt Nam',
    description:
      'Phôi gỗ trải qua chu kỳ sấy hơi chậm và hồi ẩm tự nhiên suốt 21 ngày để đạt ngưỡng 10–12%, triệt tiêu ứng suất nội giúp mặt bàn nguyên tấm phẳng phiu suốt mùa nồm ẩm.',
    metricLabel: 'Độ ẩm chuẩn xuất xưởng',
    metricValue: '10 – 12% RH',
    image: ASSETS.dining,
    imageAlt: 'Mặt bàn ăn gỗ Óc Chó nguyên tấm dày 5cm đã qua sấy hơi cân bằng độ ẩm',
  },
  {
    step: '03',
    title: 'Ghép mộng âm dương & chốt gỗ thủ công',
    subtitle: 'Kết cấu chịu lực bền bỉ không lộ đinh vít',
    description:
      'Thay vì bắn đinh công nghiệp dễ lỏng lẻo sau vài năm, nghệ nhân đục mộng đuôi én, mộng thắt âm dương chuẩn xác từng milimet — càng sử dụng lâu khung gỗ càng khít chắc.',
    metricLabel: 'Dung sai khớp mộng',
    metricValue: '± 0.2 mm thủ công',
    image: ASSETS.macroJoinery,
    imageAlt: 'Cận cảnh khớp mộng âm dương gỗ Óc Chó Bắc Mỹ chế tác thủ công tinh xảo',
  },
  {
    step: '04',
    title: 'Chà nhám mịn & lau 6 lớp dầu thực vật',
    subtitle: 'An toàn trẻ nhỏ · Chạm vào thấy rõ thớ gỗ thật',
    description:
      'Bề mặt gỗ được đánh nhám tăng dần tới P400 và lau tay 6 lớp dầu thực vật Rubio Monocoat (Bỉ) không mùi VOC, giữ trọn vân gỗ thở tự nhiên và dễ dàng bảo dưỡng tại nhà.',
    metricLabel: 'Bảo hành kết cấu gỗ',
    metricValue: '15 năm toàn quốc',
    image: ASSETS.sofa,
    imageAlt: 'Bề mặt tay vịn sofa gỗ Óc Chó lau 6 lớp dầu thực vật mịn ấm',
  },
];


