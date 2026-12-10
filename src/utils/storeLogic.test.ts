import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCartTotals,
  calculateConfiguredPrice,
  evaluateLoBan,
  filterProducts,
  findProductsNearLength,
  formatVnd,
  lookupNguHanh,
  resolveActiveSection,
  validateConsultationForm,
  validateVietnamesePhone,
} from './storeLogic';
import { PRODUCTS } from '../data/catalog';

test('formatVnd formats Vietnamese currency with dot separators', () => {
  assert.equal(formatVnd(28900000), '28.900.000₫');
  assert.equal(formatVnd(4900000), '4.900.000₫');
});

test('calculateConfiguredPrice scales by size, adds wood surcharge, and applies discount', () => {
  const result = calculateConfiguredPrice(20000000, 1.2, 4000000, 15);
  // original = 20M * 1.2 + 4M = 28M, final = 28M * 0.85 = 23.8M
  assert.equal(result.originalPrice, 28000000);
  assert.equal(result.finalPrice, 23800000);
  assert.equal(result.savings, 4200000);
});

test('filterProducts filters by category, search query, and sorts by price', () => {
  const diningOnly = filterProducts(PRODUCTS, {
    category: 'phong-an',
    query: '',
    sortBy: 'featured',
  });
  assert.ok(diningOnly.length >= 1);
  assert.ok(diningOnly.every((p) => p.category === 'phong-an'));

  const bySku = filterProducts(PRODUCTS, {
    category: 'all',
    query: 'MGA-003',
    sortBy: 'featured',
  });
  assert.equal(bySku.length, 1);
  assert.equal(bySku[0].sku, 'MGA-003');

  const ascending = filterProducts(PRODUCTS, {
    category: 'all',
    query: '',
    sortBy: 'price-asc',
  });
  for (let i = 1; i < ascending.length; i++) {
    assert.ok(ascending[i].basePrice >= ascending[i - 1].basePrice);
  }
});

test('calculateCartTotals computes item counts, subtotal, savings, and free install eligibility', () => {
  const totals = calculateCartTotals([
    {
      key: '1',
      productId: 'mga-001',
      sku: 'MGA-001',
      name: 'Sofa Óc Chó',
      image: '',
      sizeLabel: '220 cm',
      woodName: 'Gỗ Óc Chó',
      unitPrice: 24500000,
      originalUnitPrice: 28800000,
      quantity: 2,
    },
  ]);

  assert.equal(totals.totalItems, 2);
  assert.equal(totals.subtotal, 49000000);
  assert.equal(totals.totalSavings, 8600000);
  assert.equal(totals.freeInstallEligible, true);
});

test('validateVietnamesePhone and validateConsultationForm enforce required fields', () => {
  assert.equal(validateVietnamesePhone('0982 688 996'), true);
  assert.equal(validateVietnamesePhone('+84912345678'), true);
  assert.equal(validateVietnamesePhone('12345'), false);

  const emptyErrors = validateConsultationForm({
    fullName: '',
    phone: '',
    spaceType: 'Phòng khách',
    woodPreference: 'Gỗ Óc Chó Bắc Mỹ',
    note: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);

  const validErrors = validateConsultationForm({
    fullName: 'Nguyễn Minh Quân',
    phone: '0982688996',
    spaceType: 'Phòng khách',
    woodPreference: 'Gỗ Óc Chó Bắc Mỹ',
    note: 'Sofa 2m6',
  });
  assert.equal(Object.keys(validErrors).length, 0);
});

test('lookupNguHanh returns accurate Can-Chi and Element for valid birth years', () => {
  const y1988 = lookupNguHanh(1988);
  assert.ok(y1988);
  assert.equal(y1988.canChi, 'Mậu Thìn');
  assert.equal(y1988.element, 'Mộc');

  const y1990 = lookupNguHanh(1990);
  assert.ok(y1990);
  assert.equal(y1990.canChi, 'Canh Ngọ');
  assert.equal(y1990.element, 'Thổ');

  assert.equal(lookupNguHanh(1800), null);
});

test('resolveActiveSection selects the correct section as scrollY advances', () => {
  const sections = [
    { id: 'hero', top: 0 },
    { id: 'san-pham', top: 680 },
    { id: 'tu-van-3d', top: 1800 },
    { id: 'cong-trinh', top: 2650 },
    { id: 'cam-nang', top: 3500 },
  ];

  assert.equal(resolveActiveSection(sections, 0), 'hero');
  assert.equal(resolveActiveSection(sections, 550), 'san-pham');
  assert.equal(resolveActiveSection(sections, 1700), 'tu-van-3d');
  assert.equal(resolveActiveSection(sections, 3400), 'cam-nang');
  assert.equal(resolveActiveSection([], 100), 'hero');
});

test('evaluateLoBan identifies auspicious red cungs and suggests nearest good dimension for hung values', () => {
  const sofa215 = evaluateLoBan(215, '42.9');
  assert.equal(sofa215.cung.isAuspicious, true);
  assert.equal(sofa215.cung.name, 'Cung Tài');
  assert.equal(sofa215.nearestGoodCm, 215);

  const dining236 = evaluateLoBan(236, '42.9');
  assert.equal(dining236.cung.isAuspicious, true);
  assert.equal(dining236.cung.name, 'Cung Quan');

  const hung225 = evaluateLoBan(225, '42.9');
  assert.equal(hung225.cung.isAuspicious, false);
  assert.notEqual(hung225.nearestGoodCm, 225);
  assert.equal(evaluateLoBan(hung225.nearestGoodCm, '42.9').cung.isAuspicious, true);

  const opening153 = evaluateLoBan(153, '52.2');
  assert.equal(opening153.cung.isAuspicious, true);
  assert.equal(opening153.cung.name, 'Tể Tướng');
});

test('findProductsNearLength recommends matching furniture near the selected Lỗ Ban size', () => {
  const near215 = findProductsNearLength(PRODUCTS, 215);
  assert.ok(near215.length >= 1);
  assert.equal(near215[0].diffCm, 0);
});

