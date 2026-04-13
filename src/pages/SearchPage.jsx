import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { studios, studioTypeLabels, gearCategoryLabels, facilityLabels } from '../data/studios';
import './SearchPage.css';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('price');
  const [filters, setFilters] = useState({
    type: searchParams.get('type') || '',
    minCapacity: '',
    parking: false,
    brand: '',
  });
  const [filterOpen, setFilterOpen] = useState(false);

  const filteredStudios = useMemo(() => {
    let result = [...studios];
    const city = searchParams.get('city');
    const district = searchParams.get('district');
    const type = filters.type;

    if (city) result = result.filter(s => s.address_city === city);
    if (district) result = result.filter(s => s.address_district === district);
    if (type) result = result.filter(s => s.type === type);
    if (filters.parking) result = result.filter(s => s.facilities.includes('parking'));
    if (filters.minCapacity) {
      const cap = parseInt(filters.minCapacity);
      result = result.filter(s => s.rooms.some(r => r.capacity_rec >= cap));
    }
    if (filters.brand) {
      const brand = filters.brand.toLowerCase();
      result = result.filter(s =>
        s.rooms.some(r => r.gears.some(g => g.brand.toLowerCase().includes(brand)))
      );
    }

    if (sortBy === 'price') {
      result.sort((a, b) => {
        const aMin = Math.min(...a.rooms.map(r => r.base_price));
        const bMin = Math.min(...b.rooms.map(r => r.base_price));
        return aMin - bMin;
      });
    }

    return result;
  }, [searchParams, filters, sortBy]);

  return (
    <div className="search-page">
      <div className="container">
        {/* Header */}
        <div className="search-header">
          <div>
            <h1 className="search-title">검색 결과</h1>
            <p className="search-count">{filteredStudios.length}개의 합주실을 찾았습니다</p>
          </div>
          <div className="search-controls">
            <button
              className="btn btn-secondary filter-toggle"
              onClick={() => setFilterOpen(!filterOpen)}
            >
              <span className="material-symbols-outlined">tune</span>
              필터
            </button>
            <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="price">가격순</option>
              <option value="name">이름순</option>
            </select>
          </div>
        </div>

        <div className="search-layout">
          {/* Filter Panel */}
          <aside className={`filter-panel ${filterOpen ? 'open' : ''}`}>
            <div className="filter-section">
              <h3 className="filter-label">유형</h3>
              <div className="filter-chips">
                {Object.entries(studioTypeLabels)
                  .filter(([key]) => key !== 'VENUE')
                  .map(([key, label]) => (
                    <button
                      key={key}
                      className={`chip ${filters.type === key ? 'active' : ''}`}
                      onClick={() => setFilters(p => ({ ...p, type: p.type === key ? '' : key }))}
                    >
                      {label}
                    </button>
                  ))}
              </div>
            </div>

            <div className="filter-section">
              <h3 className="filter-label">인원수</h3>
              <select
                value={filters.minCapacity}
                onChange={e => setFilters(p => ({ ...p, minCapacity: e.target.value }))}
              >
                <option value="">전체</option>
                <option value="2">2인 이상</option>
                <option value="3">3인 이상</option>
                <option value="4">4인 이상</option>
                <option value="5">5인 이상</option>
                <option value="6">6인 이상</option>
              </select>
            </div>

            <div className="filter-section">
              <h3 className="filter-label">장비 브랜드</h3>
              <input
                type="text"
                placeholder="Marshall, Ampeg..."
                value={filters.brand}
                onChange={e => setFilters(p => ({ ...p, brand: e.target.value }))}
              />
            </div>

            <div className="filter-section">
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={filters.parking}
                  onChange={e => setFilters(p => ({ ...p, parking: e.target.checked }))}
                />
                <span className="material-symbols-outlined">local_parking</span>
                주차 가능만
              </label>
            </div>
          </aside>

          {/* Results */}
          <div className="results-list">
            {filteredStudios.length === 0 ? (
              <div className="no-results">
                <span className="material-symbols-outlined">search_off</span>
                <p>검색 조건에 맞는 합주실이 없습니다.</p>
              </div>
            ) : (
              filteredStudios.map(studio => (
                <StudioCard key={studio.id} studio={studio} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StudioCard({ studio }) {
  const minPrice = Math.min(...studio.rooms.map(r => r.base_price));
  const allGears = studio.rooms.flatMap(r => r.gears);
  const uniqueGears = [...new Set(allGears.map(g => `${g.brand} ${g.model}`))].slice(0, 3);

  return (
    <Link to={`/studio/${studio.id}`} className="studio-card card">
      <div className="studio-card-image">
        <img src={studio.images[0]} alt={studio.name} loading="lazy" />
        <span className="studio-type-badge">
          {studioTypeLabels[studio.type]}
        </span>
      </div>
      <div className="studio-card-body">
        <div className="studio-card-header">
          <h3 className="studio-card-name">{studio.name}</h3>
          <span className="studio-card-price">
            {minPrice.toLocaleString()}원<span className="price-unit">/시간</span>
          </span>
        </div>
        <p className="studio-card-location">
          <span className="material-symbols-outlined">location_on</span>
          {studio.address_full}
        </p>

        {/* Gear Summary */}
        <div className="studio-card-gears">
          {uniqueGears.map((gear, i) => (
            <span key={i} className="chip">{gear}</span>
          ))}
          {allGears.length > 3 && (
            <span className="chip">+{allGears.length - 3}</span>
          )}
        </div>

        {/* Time Slots */}
        <div className="studio-card-slots">
          <span className="slots-label">예약 현황</span>
          <div className="slots-bar">
            {studio.availableSlots.map((slot, i) => (
              <div
                key={i}
                className={`slot-block ${slot.available ? 'available' : 'booked'}`}
                title={`${slot.time} - ${slot.available ? '예약 가능' : '예약 완료'}`}
              />
            ))}
          </div>
          <div className="slots-legend">
            <span className="legend-item"><span className="legend-dot available" /> 가능</span>
            <span className="legend-item"><span className="legend-dot booked" /> 완료</span>
          </div>
        </div>

        {/* Facilities */}
        <div className="studio-card-facilities">
          {studio.facilities.map(f => (
            <span key={f} className="facility-chip" title={facilityLabels[f]?.label}>
              <span className="material-symbols-outlined">{facilityLabels[f]?.icon}</span>
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
