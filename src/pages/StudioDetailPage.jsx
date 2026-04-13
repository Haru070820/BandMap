import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { studios, facilityLabels, gearCategoryLabels } from '../data/studios';
import './StudioDetailPage.css';

export default function StudioDetailPage() {
  const { id } = useParams();
  const studio = studios.find(s => s.id === id);
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState(0);

  if (!studio) {
    return (
      <div className="detail-page container">
        <div className="not-found">
          <span className="material-symbols-outlined">error_outline</span>
          <h2>합주실을 찾을 수 없습니다</h2>
          <Link to="/search" className="btn btn-primary">검색으로 돌아가기</Link>
        </div>
      </div>
    );
  }

  const room = studio.rooms[selectedRoom];

  return (
    <div className="detail-page">
      {/* Breadcrumb */}
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">홈</Link>
          <span className="material-symbols-outlined">chevron_right</span>
          <Link to="/search">검색</Link>
          <span className="material-symbols-outlined">chevron_right</span>
          <span>{studio.name}</span>
        </nav>
      </div>

      {/* Image Slider */}
      <div className="image-slider">
        <div className="slider-main">
          <img src={studio.images[currentImage]} alt={`${studio.name} 사진 ${currentImage + 1}`} />
          {studio.images.length > 1 && (
            <>
              <button
                className="slider-btn prev"
                onClick={() => setCurrentImage(i => (i - 1 + studio.images.length) % studio.images.length)}
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                className="slider-btn next"
                onClick={() => setCurrentImage(i => (i + 1) % studio.images.length)}
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
              <div className="slider-dots">
                {studio.images.map((_, i) => (
                  <button
                    key={i}
                    className={`slider-dot ${i === currentImage ? 'active' : ''}`}
                    onClick={() => setCurrentImage(i)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
        {studio.images.length > 1 && (
          <div className="slider-thumbs">
            {studio.images.map((img, i) => (
              <button
                key={i}
                className={`slider-thumb ${i === currentImage ? 'active' : ''}`}
                onClick={() => setCurrentImage(i)}
              >
                <img src={img} alt={`썸네일 ${i + 1}`} />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="detail-content container">
        <div className="detail-main">
          {/* Basic Info */}
          <section className="detail-section">
            <h1 className="detail-name">{studio.name}</h1>
            <p className="detail-address">
              <span className="material-symbols-outlined">location_on</span>
              {studio.address_full}
            </p>
            <p className="detail-subway">
              <span className="material-symbols-outlined">train</span>
              {studio.subway}
            </p>
            <p className="detail-phone">
              <span className="material-symbols-outlined">call</span>
              {studio.phone}
            </p>
          </section>

          {/* Facilities */}
          <section className="detail-section">
            <h2 className="section-title">시설 정보</h2>
            <div className="facility-tags">
              {studio.facilities.map(f => (
                <div key={f} className="facility-tag">
                  <span className="material-symbols-outlined">{facilityLabels[f]?.icon}</span>
                  <span>{facilityLabels[f]?.label}</span>
                </div>
              ))}
              {studio.parking_detail && (
                <p className="parking-info">
                  <span className="material-symbols-outlined">info</span>
                  {studio.parking_detail}
                </p>
              )}
            </div>
          </section>

          {/* Room Selector */}
          <section className="detail-section">
            <h2 className="section-title">룸 선택</h2>
            <div className="room-tabs">
              {studio.rooms.map((r, i) => (
                <button
                  key={r.id}
                  className={`room-tab ${i === selectedRoom ? 'active' : ''}`}
                  onClick={() => setSelectedRoom(i)}
                >
                  {r.room_name}
                  <span className="room-tab-price">{r.base_price.toLocaleString()}원~</span>
                </button>
              ))}
            </div>

            {/* Room Info */}
            <div className="room-info card">
              <div className="room-info-header">
                <h3>{room.room_name}</h3>
                <div className="room-capacity">
                  <span className="material-symbols-outlined">group</span>
                  권장 {room.capacity_rec}명 / 최대 {room.capacity_max}명
                </div>
              </div>

              {/* Gear List */}
              <div className="gear-list">
                <h4 className="gear-list-title">보유 장비</h4>
                <div className="gear-grid">
                  {room.gears.map((gear, i) => (
                    <div key={i} className="gear-item">
                      <span className="gear-category">{gearCategoryLabels[gear.category]}</span>
                      <span className="gear-model">{gear.brand} {gear.model}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rate Card */}
              <div className="rate-card">
                <h4 className="rate-card-title">요금표</h4>
                <table className="rate-table">
                  <thead>
                    <tr>
                      <th></th>
                      <th>낮 시간</th>
                      <th>밤 시간</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="rate-label">평일</td>
                      <td>{room.rates.weekday.day.toLocaleString()}원</td>
                      <td>{room.rates.weekday.night.toLocaleString()}원</td>
                    </tr>
                    <tr>
                      <td className="rate-label">주말</td>
                      <td>{room.rates.weekend.day.toLocaleString()}원</td>
                      <td>{room.rates.weekend.night.toLocaleString()}원</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Time Slots */}
          <section className="detail-section">
            <h2 className="section-title">오늘의 예약 현황</h2>
            <div className="detail-slots">
              {studio.availableSlots.map((slot, i) => (
                <div key={i} className={`detail-slot ${slot.available ? 'available' : 'booked'}`}>
                  <span className="detail-slot-time">{slot.time}</span>
                  <span className="detail-slot-status">
                    {slot.available ? '예약 가능' : '예약 완료'}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Map placeholder */}
          <section className="detail-section">
            <h2 className="section-title">위치 정보</h2>
            <div className="map-placeholder">
              <span className="material-symbols-outlined">map</span>
              <p>Naver Maps API 연동 예정</p>
              <p className="map-address">{studio.address_full}</p>
            </div>
          </section>
        </div>

        {/* Sidebar - Booking Actions */}
        <aside className="detail-sidebar">
          <div className="booking-card card">
            <div className="booking-price">
              <span className="booking-price-value">
                {Math.min(...studio.rooms.map(r => r.base_price)).toLocaleString()}원
              </span>
              <span className="booking-price-unit">/ 시간 ~</span>
            </div>
            <a
              href={studio.booking_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary booking-btn"
            >
              <span className="material-symbols-outlined">open_in_new</span>
              네이버 예약
            </a>
            {studio.kakao_url && (
              <a
                href={studio.kakao_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary booking-btn"
              >
                <span className="material-symbols-outlined">chat</span>
                카카오톡 문의
              </a>
            )}
            <a href={`tel:${studio.phone}`} className="btn btn-secondary booking-btn">
              <span className="material-symbols-outlined">call</span>
              전화 문의
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
