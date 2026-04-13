import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cities, districts } from '../data/studios';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({
    date: new Date().toISOString().split('T')[0],
    city: '서울',
    district: '',
    startTime: '14:00',
    endTime: '16:00',
  });

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    navigate(`/search?${params.toString()}`);
  };

  const quickCategories = [
    { icon: 'music_note', label: '합주실', desc: '밴드 합주를 위한 스튜디오', type: 'STUDIO' },
    { icon: 'piano', label: '개인 연습실', desc: '개인 연습을 위한 공간', type: 'PRACTICE' },
    { icon: 'stadium', label: '공연장 예약현황', desc: '서울 주요 공연장 대관', path: '/venues' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient" />
        </div>
        <div className="hero-content container">
          <h1 className="hero-title">
            밴드 합주실,<br />
            <span className="hero-highlight">한눈에 검색하세요</span>
          </h1>
          <p className="hero-subtitle">
            서울·경기 합주실, 연습실, 공연장 정보를 한곳에서.
            <br />
            장비 사양부터 실시간 예약까지 원스톱으로 해결합니다.
          </p>

          {/* Search Bar */}
          <form className="search-bar" onSubmit={handleSearch}>
            <div className="search-fields">
              <div className="search-field">
                <label>
                  <span className="material-symbols-outlined">calendar_today</span>
                  날짜
                </label>
                <input
                  type="date"
                  value={searchParams.date}
                  onChange={e => setSearchParams(p => ({ ...p, date: e.target.value }))}
                />
              </div>
              <div className="search-divider" />
              <div className="search-field">
                <label>
                  <span className="material-symbols-outlined">location_on</span>
                  지역
                </label>
                <div className="search-field-row">
                  <select
                    value={searchParams.city}
                    onChange={e => setSearchParams(p => ({ ...p, city: e.target.value, district: '' }))}
                  >
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select
                    value={searchParams.district}
                    onChange={e => setSearchParams(p => ({ ...p, district: e.target.value }))}
                  >
                    <option value="">전체</option>
                    {districts[searchParams.city]?.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="search-divider" />
              <div className="search-field">
                <label>
                  <span className="material-symbols-outlined">schedule</span>
                  시간
                </label>
                <div className="search-field-row">
                  <select
                    value={searchParams.startTime}
                    onChange={e => setSearchParams(p => ({ ...p, startTime: e.target.value }))}
                  >
                    {Array.from({ length: 14 }, (_, i) => {
                      const h = i + 9;
                      const t = `${String(h).padStart(2, '0')}:00`;
                      return <option key={t} value={t}>{t}</option>;
                    })}
                  </select>
                  <span className="time-separator">~</span>
                  <select
                    value={searchParams.endTime}
                    onChange={e => setSearchParams(p => ({ ...p, endTime: e.target.value }))}
                  >
                    {Array.from({ length: 14 }, (_, i) => {
                      const h = i + 10;
                      const t = `${String(h).padStart(2, '0')}:00`;
                      return <option key={t} value={t}>{t}</option>;
                    })}
                  </select>
                </div>
              </div>
            </div>
            <button type="submit" className="search-submit btn btn-primary">
              <span className="material-symbols-outlined">search</span>
              <span>검색</span>
            </button>
          </form>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="quick-categories container">
        <h2 className="section-title">빠른 탐색</h2>
        <div className="category-grid">
          {quickCategories.map((cat, i) => (
            <button
              key={i}
              className="category-card card"
              onClick={() => {
                if (cat.path) {
                  navigate(cat.path);
                } else {
                  navigate(`/search?type=${cat.type}`);
                }
              }}
            >
              <div className="category-icon-wrap">
                <span className="material-symbols-outlined category-icon">{cat.icon}</span>
              </div>
              <h3 className="category-label">{cat.label}</h3>
              <p className="category-desc">{cat.desc}</p>
              <span className="material-symbols-outlined category-arrow">arrow_forward</span>
            </button>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="info-section container">
        <div className="info-card">
          <span className="material-symbols-outlined info-icon">info</span>
          <div>
            <h3 className="info-title">운영 기준 안내</h3>
            <p className="info-text">
              합주실 정보는 네이버 예약 및 각 업체 웹사이트를 기반으로 수집됩니다.
              실시간 예약 가능 여부는 실제와 차이가 있을 수 있으며, 정확한 정보는 업체에 직접 확인해 주세요.
              <br />
              데이터 갱신 주기: 매일 09:00 AM
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
