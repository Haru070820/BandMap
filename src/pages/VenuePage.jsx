import { useState, useMemo } from 'react';
import { venues } from '../data/venues';
import { gearCategoryLabels } from '../data/studios';
import './VenuePage.css';

export default function VenuePage() {
  const [selectedVenue, setSelectedVenue] = useState(null);
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  const calendarData = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const weeks = [];
    let currentWeek = new Array(firstDay).fill(null);

    for (let d = 1; d <= daysInMonth; d++) {
      currentWeek.push(d);
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    }
    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      weeks.push(currentWeek);
    }
    return weeks;
  }, [viewYear, viewMonth]);

  const navigateMonth = (delta) => {
    let newMonth = viewMonth + delta;
    let newYear = viewYear;
    if (newMonth < 0) { newMonth = 11; newYear--; }
    if (newMonth > 11) { newMonth = 0; newYear++; }
    setViewMonth(newMonth);
    setViewYear(newYear);
  };

  const getDateStr = (day) => {
    return `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <div className="venue-page">
      <div className="container">
        <div className="venue-header">
          <h1 className="page-title">공연장 예약현황</h1>
          <p className="page-subtitle">서울 주요 공연장의 대관 가능 날짜를 확인하세요</p>
        </div>

        {/* Venue Cards */}
        <div className="venue-grid">
          {venues.map(venue => (
            <button
              key={venue.id}
              className={`venue-select-card card ${selectedVenue?.id === venue.id ? 'active' : ''}`}
              onClick={() => setSelectedVenue(venue)}
            >
              <div className="venue-select-image">
                <img src={venue.images[0]} alt={venue.name} loading="lazy" />
              </div>
              <div className="venue-select-body">
                <h3 className="venue-select-name">{venue.name}</h3>
                <p className="venue-select-location">
                  <span className="material-symbols-outlined">location_on</span>
                  {venue.address_district}
                </p>
                <div className="venue-select-stats">
                  {venue.seating > 0 && (
                    <span className="venue-stat">
                      <span className="material-symbols-outlined">event_seat</span>
                      {venue.seating}석
                    </span>
                  )}
                  <span className="venue-stat">
                    <span className="material-symbols-outlined">group</span>
                    스탠딩 {venue.standing}명
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Calendar + Venue Detail */}
        {selectedVenue && (
          <div className="venue-detail-section">
            <div className="venue-detail-layout">
              {/* Calendar */}
              <div className="calendar-wrap card">
                <div className="calendar-header">
                  <button className="calendar-nav" onClick={() => navigateMonth(-1)}>
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <h2 className="calendar-title">{viewYear}년 {monthNames[viewMonth]}</h2>
                  <button className="calendar-nav" onClick={() => navigateMonth(1)}>
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
                <table className="calendar-table">
                  <thead>
                    <tr>
                      {dayNames.map(d => (
                        <th key={d} className={d === '일' ? 'sun' : d === '토' ? 'sat' : ''}>
                          {d}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {calendarData.map((week, wi) => (
                      <tr key={wi}>
                        {week.map((day, di) => {
                          if (!day) return <td key={di} className="empty" />;
                          const dateStr = getDateStr(day);
                          const isAvailable = selectedVenue.availability[dateStr];
                          const isToday =
                            day === now.getDate() &&
                            viewMonth === now.getMonth() &&
                            viewYear === now.getFullYear();
                          const isPast = new Date(viewYear, viewMonth, day) < new Date(now.getFullYear(), now.getMonth(), now.getDate());

                          return (
                            <td
                              key={di}
                              className={`calendar-day ${isToday ? 'today' : ''} ${isPast ? 'past' : ''} ${isAvailable ? 'available' : 'booked'} ${di === 0 ? 'sun' : ''} ${di === 6 ? 'sat' : ''}`}
                            >
                              <span className="day-number">{day}</span>
                              {!isPast && (
                                <span className="day-status">
                                  {isAvailable ? '가능' : '마감'}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="calendar-legend">
                  <span className="legend-item">
                    <span className="legend-dot available" /> 대관 가능
                  </span>
                  <span className="legend-item">
                    <span className="legend-dot booked" /> 마감
                  </span>
                </div>
              </div>

              {/* Venue Info */}
              <div className="venue-info-panel card">
                <h3 className="venue-info-name">{selectedVenue.name}</h3>
                <p className="venue-info-address">
                  <span className="material-symbols-outlined">location_on</span>
                  {selectedVenue.address_full}
                </p>

                <div className="venue-info-section">
                  <h4>수용 인원</h4>
                  <div className="venue-capacity-grid">
                    {selectedVenue.seating > 0 && (
                      <div className="capacity-item">
                        <span className="material-symbols-outlined">event_seat</span>
                        <span>좌석 {selectedVenue.seating}석</span>
                      </div>
                    )}
                    <div className="capacity-item">
                      <span className="material-symbols-outlined">group</span>
                      <span>스탠딩 {selectedVenue.standing}명</span>
                    </div>
                  </div>
                </div>

                <div className="venue-info-section">
                  <h4>대관료</h4>
                  <p className="venue-rental">
                    {selectedVenue.rental_min.toLocaleString()}원 ~ {selectedVenue.rental_max.toLocaleString()}원
                  </p>
                </div>

                <div className="venue-info-section">
                  <h4>백라인 (장비)</h4>
                  <div className="backline-list">
                    {selectedVenue.backline.map((gear, i) => (
                      <div key={i} className="backline-item">
                        <span className="backline-category">{gearCategoryLabels[gear.category]}</span>
                        <span className="backline-model">{gear.brand} {gear.model}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={`tel:${selectedVenue.phone}`}
                  className="btn btn-primary venue-contact-btn"
                >
                  <span className="material-symbols-outlined">call</span>
                  대관 문의 ({selectedVenue.phone})
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
