// Mock data — Venues (공연장)
export const venues = [
  {
    id: 'venue-001',
    name: '롤링홀',
    type: 'VENUE',
    address_city: '서울',
    address_district: '마포구',
    address_full: '서울 마포구 어울마당로 35',
    location: { lat: 37.5502, lng: 126.9226 },
    phone: '02-322-0007',
    seating: 0,
    standing: 400,
    rental_min: 800000,
    rental_max: 1500000,
    images: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
      'https://images.unsplash.com/photo-1501612780327-45045538702b?w=800',
    ],
    backline: [
      { category: 'GUITAR_AMP', brand: 'Marshall', model: 'JCM 2000' },
      { category: 'BASS_AMP', brand: 'Ampeg', model: 'SVT Classic + 810' },
      { category: 'DRUM', brand: 'DW', model: 'Performance Series' },
      { category: 'KEYS', brand: 'Nord', model: 'Stage 3 88' },
    ],
    // 이번 달 예약 현황 (true = 예약 가능, false = 대관 완료)
    availability: generateMonthAvailability(),
  },
  {
    id: 'venue-002',
    name: '벨로주',
    type: 'VENUE',
    address_city: '서울',
    address_district: '마포구',
    address_full: '서울 마포구 와우산로 17길 20',
    location: { lat: 37.5520, lng: 126.9244 },
    phone: '02-3143-7573',
    seating: 100,
    standing: 200,
    rental_min: 500000,
    rental_max: 1000000,
    images: [
      'https://images.unsplash.com/photo-1501612780327-45045538702b?w=800',
    ],
    backline: [
      { category: 'GUITAR_AMP', brand: 'Fender', model: 'Twin Reverb' },
      { category: 'BASS_AMP', brand: 'Markbass', model: 'CMD 102P' },
      { category: 'DRUM', brand: 'Pearl', model: 'Masters Maple' },
    ],
    availability: generateMonthAvailability(),
  },
  {
    id: 'venue-003',
    name: 'KT&G 상상마당 라이브홀',
    type: 'VENUE',
    address_city: '서울',
    address_district: '마포구',
    address_full: '서울 마포구 어울마당로 65',
    location: { lat: 37.5509, lng: 126.9211 },
    phone: '02-330-6200',
    seating: 200,
    standing: 300,
    rental_min: 1000000,
    rental_max: 3000000,
    images: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
    ],
    backline: [
      { category: 'GUITAR_AMP', brand: 'Marshall', model: 'JVM 410H + 1960A' },
      { category: 'GUITAR_AMP', brand: 'Fender', model: 'Deluxe Reverb' },
      { category: 'BASS_AMP', brand: 'Ampeg', model: 'SVT-4 PRO + 810' },
      { category: 'DRUM', brand: 'DW', model: 'Collector Series Maple' },
      { category: 'KEYS', brand: 'Nord', model: 'Electro 6D 73' },
    ],
    availability: generateMonthAvailability(),
  },
  {
    id: 'venue-004',
    name: '무대루',
    type: 'VENUE',
    address_city: '서울',
    address_district: '성동구',
    address_full: '서울 성동구 뚝섬로 13길 33',
    location: { lat: 37.5445, lng: 127.0560 },
    phone: '02-499-2020',
    seating: 80,
    standing: 150,
    rental_min: 400000,
    rental_max: 800000,
    images: [
      'https://images.unsplash.com/photo-1501612780327-45045538702b?w=800',
    ],
    backline: [
      { category: 'GUITAR_AMP', brand: 'Orange', model: 'Rockerverb 100 MKIII' },
      { category: 'BASS_AMP', brand: 'Gallien-Krueger', model: '700RB-II' },
      { category: 'DRUM', brand: 'Tama', model: 'Starclassic Walnut/Birch' },
    ],
    availability: generateMonthAvailability(),
  },
];

// 이번 달 랜덤 예약 현황 생성
function generateMonthAvailability() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const result = {};

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dayOfWeek = new Date(year, month, d).getDay();

    // 과거 날짜는 불가
    if (d < now.getDate()) {
      result[dateStr] = false;
    }
    // 주말은 대부분 예약됨
    else if (dayOfWeek === 0 || dayOfWeek === 6) {
      result[dateStr] = Math.random() > 0.7;
    }
    // 평일은 비교적 여유
    else {
      result[dateStr] = Math.random() > 0.3;
    }
  }
  return result;
}
