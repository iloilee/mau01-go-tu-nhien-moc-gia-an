import type {
  CartItem,
  ConsultationFormInput,
  ElementType,
  NguHanhResult,
  Product,
  SpaceCategory,
} from '../types/store';

export function formatVnd(amount: number): string {
  const rounded = Math.round(amount / 1000) * 1000;
  return `${rounded.toLocaleString('vi-VN')}₫`;
}

export function calculateConfiguredPrice(
  basePrice: number,
  sizeMultiplier: number,
  woodSurcharge: number,
  discountPercent: number
): { finalPrice: number; originalPrice: number; savings: number } {
  const originalPrice = Math.round((basePrice * sizeMultiplier + woodSurcharge) / 10000) * 10000;
  const clampedDiscount = Math.max(0, Math.min(50, discountPercent));
  const finalPrice =
    Math.round((originalPrice * (1 - clampedDiscount / 100)) / 10000) * 10000;
  const savings = Math.max(0, originalPrice - finalPrice);

  return { finalPrice, originalPrice, savings };
}

export function filterProducts(
  products: Product[],
  options: {
    category: SpaceCategory;
    query: string;
    sortBy: 'featured' | 'price-asc' | 'price-desc';
  }
): Product[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  const filtered = products.filter((item) => {
    const matchesCategory =
      options.category === 'all' || item.category === options.category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;
    const haystack = `${item.name} ${item.sku} ${item.categoryLabel} ${item.summary}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  if (options.sortBy === 'price-asc') {
    sorted.sort((a, b) => a.basePrice - b.basePrice);
  } else if (options.sortBy === 'price-desc') {
    sorted.sort((a, b) => b.basePrice - a.basePrice);
  }
  return sorted;
}

export function calculateCartTotals(items: CartItem[]): {
  totalItems: number;
  subtotal: number;
  totalOriginal: number;
  totalSavings: number;
  freeInstallEligible: boolean;
} {
  let totalItems = 0;
  let subtotal = 0;
  let totalOriginal = 0;

  for (const item of items) {
    totalItems += item.quantity;
    subtotal += item.unitPrice * item.quantity;
    totalOriginal += item.originalUnitPrice * item.quantity;
  }

  return {
    totalItems,
    subtotal,
    totalOriginal,
    totalSavings: Math.max(0, totalOriginal - subtotal),
    freeInstallEligible: subtotal >= 15000000,
  };
}

export function validateVietnamesePhone(rawPhone: string): boolean {
  const cleaned = rawPhone.replace(/[\s.-]/g, '');
  return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(cleaned);
}

export function validateConsultationForm(
  input: ConsultationFormInput
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Vui lòng nhập số điện thoại Zalo nhận phối cảnh.';
  } else if (!validateVietnamesePhone(input.phone)) {
    errors.phone = 'Số điện thoại không hợp lệ (ví dụ: 0982 688 996).';
  }

  return errors;
}

const THIEN_CAN = [
  'Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ',
];

const DIA_CHI = [
  'Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi',
];

const CAN_VALUE = [4, 4, 5, 5, 1, 1, 2, 2, 3, 3];
const CHI_VALUE = [1, 1, 2, 2, 0, 0, 1, 1, 2, 2, 0, 0];

const ELEMENT_BY_SUM: Record<number, ElementType> = {
  1: 'Kim',
  2: 'Thủy',
  3: 'Hỏa',
  4: 'Thổ',
  5: 'Mộc',
};

const ELEMENT_DETAILS: Record<
  ElementType,
  {
    napAm: string;
    woodRecommendation: string;
    accentPalette: string;
    loBanSizes: string[];
    advice: string;
    recommendedProductIds: string[];
  }
> = {
  Kim: {
    napAm: 'Hành Kim — Tinh anh & Bền vững',
    woodRecommendation: 'Gỗ Sồi Trắng Bắc Mỹ kết hợp chi tiết đồng thau phay xước và đệm màu kem ánh sáng.',
    accentPalette: 'Trắng kem travertine, ghi ấm, đồng vàng cổ',
    loBanSizes: ['197 cm (Cung Đăng Khoa)', '217 cm (Cung Tài Lộc)', '153 cm (Cung Nghênh Phúc)'],
    advice: 'Thổ sinh Kim: ưu tiên không gian thoáng sáng, bàn mặt gỗ tông nâu sáng hoặc sồi kết hợp đá tự nhiên để tụ vượng khí.',
    recommendedProductIds: ['mga-001', 'mga-003', 'mga-004'],
  },
  Mộc: {
    napAm: 'Hành Mộc — Sinh trưởng & An hòa',
    woodRecommendation: 'Gỗ Óc Chó Bắc Mỹ nguyên khối giữ vân cuộn xoáy tự nhiên, hoàn thiện lau dầu mờ.',
    accentPalette: 'Nâu trầm Óc Chó, xanh rêu rừng, lanh kem tự nhiên',
    loBanSizes: ['215 cm (Cung Quý Nhân)', '176 cm (Cung Tiến Bảo)', '127 cm (Cung Vượng Tài)'],
    advice: 'Mộc vượng nhờ Thủy và bản mệnh Mộc: nội thất gỗ tự nhiên liền khối giúp gia đạo bình an, công việc hanh thông bền vững.',
    recommendedProductIds: ['mga-002', 'mga-001', 'mga-005'],
  },
  Thủy: {
    napAm: 'Hành Thủy — Linh hoạt & Tài lộc',
    woodRecommendation: 'Gỗ Óc Chó nâu socola sẫm bo tròn mềm mại, kết hợp phụ kiện kim loại ánh đồng nhẹ.',
    accentPalette: 'Nâu trầm, xanh lục bảo đậm, trắng ngà',
    loBanSizes: ['195 cm (Cung Đỗ Đạt)', '236 cm (Cung Tài Vượng)', '147 cm (Cung Thêm Đinh)'],
    advice: 'Ưu tiên đường nét bo cong uyển chuyển ở tay vịn sofa và bàn ăn nguyên tấm để dẫn dòng khí lưu thông êm ái trong phòng khách.',
    recommendedProductIds: ['mga-001', 'mga-002', 'mga-006'],
  },
  Hỏa: {
    napAm: 'Hành Hỏa — Khí chất & Thịnh vượng',
    woodRecommendation: 'Gỗ Gõ Đỏ Pachy hoặc Gỗ Óc Chó ấm sắc, tôn vinh vẻ bề thế và sinh khí cho phòng khách.',
    accentPalette: 'Nâu đỏ ấm, vàng đồng, be cát',
    loBanSizes: ['212 cm (Cung Tài Chí)', '175 cm (Cung Lục Hợp)', '255 cm (Cung Đại Cát)'],
    advice: 'Mộc sinh Hỏa: sử dụng đồ gỗ tự nhiên chạm khắc tối giản kết hợp ánh sáng vàng ấm giúp gia chủ luôn tràn đầy năng lượng và quyết đoán.',
    recommendedProductIds: ['mga-005', 'mga-002', 'mga-004'],
  },
  Thổ: {
    napAm: 'Hành Thổ — Vững chãi & Sung túc',
    woodRecommendation: 'Gỗ Óc Chó phối mây đan thủ công và vải bố màu đất ấm, tạo cảm giác an cư vững chắc.',
    accentPalette: 'Nâu đất, be lanh, vàng hổ phách',
    loBanSizes: ['197 cm (Cung Phú Quý)', '215 cm (Cung Quan Lộc)', '155 cm (Cung Cát Khánh)'],
    advice: 'Chọn bàn ghế dáng thấp, chân gỗ bản chắc và bố cục cân xứng giúp ổn định nền tảng tài chính và gắn kết gia đình.',
    recommendedProductIds: ['mga-003', 'mga-004', 'mga-006'],
  },
};

export function lookupNguHanh(birthYear: number): NguHanhResult | null {
  if (!Number.isInteger(birthYear) || birthYear < 1930 || birthYear > 2026) {
    return null;
  }

  const canIndex = birthYear % 10;
  const chiIndex = birthYear % 12;
  const canChi = `${THIEN_CAN[canIndex]} ${DIA_CHI[chiIndex]}`;

  let sum = CAN_VALUE[canIndex] + CHI_VALUE[chiIndex];
  if (sum > 5) sum -= 5;
  const element = ELEMENT_BY_SUM[sum] ?? 'Mộc';
  const details = ELEMENT_DETAILS[element];

  return {
    birthYear,
    canChi,
    element,
    ...details,
  };
}

export interface SectionOffset {
  id: string;
  top: number;
}

/**
 * Pure scroll-spy resolver: returns the active section id whose top offset
 * has passed the activation threshold (scrollY + offsetPx).
 */
export function resolveActiveSection(
  sections: SectionOffset[],
  scrollY: number,
  offsetPx = 140
): string {
  if (sections.length === 0) return 'hero';
  const cursor = scrollY + offsetPx;
  let active = sections[0].id;
  for (const section of sections) {
    if (section.top <= cursor) {
      active = section.id;
    } else {
      break;
    }
  }
  return active;
}

export type LoBanRulerType = '42.9' | '52.2';

export interface LoBanCungInfo {
  name: string;
  isAuspicious: boolean;
  subCungs: string[];
  meaning: string;
}

export interface LoBanEvaluation {
  cm: number;
  rulerType: LoBanRulerType;
  cungIndex: number;
  cung: LoBanCungInfo;
  subCungName: string;
  nearestGoodCm: number;
}

const LOBAN_429_CUNGS: LoBanCungInfo[] = [
  {
    name: 'Cung Tài',
    isAuspicious: true,
    subCungs: ['Tài Đức', 'Bảo Khố', 'Lục Hợp', 'Nghênh Phúc'],
    meaning: 'Chiêu tài tụ lộc, gia chủ đón phúc khí và gặp nhiều thuận lợi.',
  },
  {
    name: 'Cung Bệnh',
    isAuspicious: false,
    subCungs: ['Thoái Tài', 'Công Sự', 'Lao Chấp', 'Cô Quả'],
    meaning: 'Cung không thuận cho sức khỏe và tài khí — nên dịch nhẹ sang Cung Tài hoặc Cung Nghĩa.',
  },
  {
    name: 'Cung Ly',
    isAuspicious: false,
    subCungs: ['Trường Khố', 'Kiếp Tài', 'Quan Quỷ', 'Thất Thoát'],
    meaning: 'Dễ gây cảm giác mất cân bằng không gian — nên điều chỉnh tăng thêm vài centimet.',
  },
  {
    name: 'Cung Nghĩa',
    isAuspicious: true,
    subCungs: ['Thêm Đinh', 'Ích Lợi', 'Quý Tử', 'Đại Cát'],
    meaning: 'Gia đạo êm ấm, con cháu sum vầy, mọi sự hanh thông đại cát.',
  },
  {
    name: 'Cung Quan',
    isAuspicious: true,
    subCungs: ['Thuận Khoa', 'Hoành Tài', 'Tiến Ích', 'Phú Quý'],
    meaning: 'Công danh thăng tiến, phú quý bền vững — rất được ưa chuộng cho bàn ăn & sofa.',
  },
  {
    name: 'Cung Kiếp',
    isAuspicious: false,
    subCungs: ['Tử Biệt', 'Thoái Khẩu', 'Ly Hương', 'Tài Thất'],
    meaning: 'Cung đen nên tránh khi đóng đồ nội thất — gợi ý chuyển sang Cung Quan hoặc Cung Bản.',
  },
  {
    name: 'Cung Hại',
    isAuspicious: false,
    subCungs: ['Tai Chí', 'Tử Tuyệt', 'Bệnh Lâm', 'Khẩu Thiệt'],
    meaning: 'Không tốt cho sự ổn định lâu dài — chỉ cần tăng 3–5 cm sẽ vào cung đỏ Hưng Vượng.',
  },
  {
    name: 'Cung Bản',
    isAuspicious: true,
    subCungs: ['Tài Chí', 'Đăng Khoa', 'Tiến Bảo', 'Hưng Vượng'],
    meaning: 'Nền tảng vững chắc, tiến bảo hưng vượng, lý tưởng cho đồ gỗ nguyên khối khổ lớn.',
  },
];

const LOBAN_522_CUNGS: LoBanCungInfo[] = [
  {
    name: 'Quý Nhân',
    isAuspicious: true,
    subCungs: ['Quyền Lộc', 'Trung Tín', 'Tác Quan', 'Phát Đạt'],
    meaning: 'Gặp quý nhân phù trợ, nhà cửa thông thoáng và làm ăn phát đạt.',
  },
  {
    name: 'Hiểm Họa',
    isAuspicious: false,
    subCungs: ['Án Thành', 'Hỗn Nhân', 'Thất Hiếu', 'Tai Họa'],
    meaning: 'Cung đen thông thủy — nên điều chỉnh lọt lòng sang Quý Nhân hoặc Thiên Tài.',
  },
  {
    name: 'Thiên Tai',
    isAuspicious: false,
    subCungs: ['Hoàn Tử', 'Quan Tài', 'Thân Tàn', 'Thất Tài'],
    meaning: 'Không thuận cho lối đi hoặc cửa thông thủy — nên nới rộng thêm vài centimet.',
  },
  {
    name: 'Thiên Tài',
    isAuspicious: true,
    subCungs: ['Thi Thơ', 'Văn Học', 'Thanh Quý', 'Tác Lộc'],
    meaning: 'Tài lộc tự nhiên, gia chủ thông tuệ, con cái học hành đỗ đạt.',
  },
  {
    name: 'Nhân Lộc',
    isAuspicious: true,
    subCungs: ['Trí Tồn', 'Phú Quý', 'Tiến Bửu', 'Thập Thiện'],
    meaning: 'Gia đình sung túc, đón nhiều cát khí vào không gian sinh hoạt chung.',
  },
  {
    name: 'Cô Độc',
    isAuspicious: false,
    subCungs: ['Bạc Nghịch', 'Vô Vọng', 'Ly Tán', 'Tửu Thực'],
    meaning: 'Cung đen nên tránh — chỉ cần điều chỉnh nhẹ sang Nhân Lộc hoặc Tể Tướng.',
  },
  {
    name: 'Thiên Tặc',
    isAuspicious: false,
    subCungs: ['Phong Bệnh', 'Chiêu Ôn', 'Ôn Tài', 'Ngục Tù'],
    meaning: 'Không nên chọn cho khoảng thông thủy — tăng thêm vài cm sẽ vào cung Tể Tướng.',
  },
  {
    name: 'Tể Tướng',
    isAuspicious: true,
    subCungs: ['Đại Tài', 'Thi Thơ', 'Hoạch Tài', 'Hiếu Tử'],
    meaning: 'Hanh thông mọi mặt, sinh tài vượng khí, rất đẹp cho khoảng thông thủy phòng khách.',
  },
];

export function evaluateLoBan(
  cm: number,
  rulerType: LoBanRulerType = '42.9'
): LoBanEvaluation {
  const safeCm = Math.max(40, Math.min(400, Math.round(cm)));
  const cycle = rulerType === '42.9' ? 42.9 : 52.2;
  const cungs = rulerType === '42.9' ? LOBAN_429_CUNGS : LOBAN_522_CUNGS;
  const cungWidth = cycle / 8;

  const posInCycle = ((safeCm % cycle) + cycle) % cycle;
  const cungIndex = Math.min(7, Math.floor(posInCycle / cungWidth));
  const cung = cungs[cungIndex];

  const posInCung = posInCycle - cungIndex * cungWidth;
  const subIndex = Math.min(3, Math.floor((posInCung / cungWidth) * 4));
  const subCungName = cung.subCungs[subIndex];

  let nearestGoodCm = safeCm;
  if (!cung.isAuspicious) {
    for (let delta = 1; delta <= 15; delta++) {
      for (const candidate of [safeCm + delta, safeCm - delta]) {
        if (candidate < 40 || candidate > 400) continue;
        const p = ((candidate % cycle) + cycle) % cycle;
        const idx = Math.min(7, Math.floor(p / cungWidth));
        if (cungs[idx].isAuspicious) {
          nearestGoodCm = candidate;
          delta = 99;
          break;
        }
      }
    }
  }

  return {
    cm: safeCm,
    rulerType,
    cungIndex,
    cung,
    subCungName,
    nearestGoodCm,
  };
}

/**
 * Finds catalog products whose sizes are closest to the requested Lỗ Ban length (in cm).
 */
export function findProductsNearLength(
  products: Product[],
  targetCm: number
): { product: Product; matchedSizeLabel: string; diffCm: number }[] {
  const matches: { product: Product; matchedSizeLabel: string; diffCm: number }[] = [];

  for (const product of products) {
    let bestDiff = Number.POSITIVE_INFINITY;
    let bestLabel = product.sizes[0]?.label ?? '';

    for (const size of product.sizes) {
      const m = size.label.match(/(\d{3})/) ?? size.dimensions.match(/(\d{3})/);
      if (m) {
        const len = Number.parseInt(m[1], 10);
        const diff = Math.abs(len - targetCm);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestLabel = size.label;
        }
      }
    }

    if (bestDiff <= 45) {
      matches.push({ product, matchedSizeLabel: bestLabel, diffCm: bestDiff });
    }
  }

  return matches.sort((a, b) => a.diffCm - b.diffCm).slice(0, 3);
}


