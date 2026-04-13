import { useState } from 'react';
import { bands, events } from '../data/bands';
import './CommunityPage.css';

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState('bands');

  return (
    <div className="community-page">
      <div className="container">
        <div className="community-header">
          <h1 className="page-title">커뮤니티</h1>
          <p className="page-subtitle">밴드를 소개하고, 공연 일정을 확인하세요</p>
        </div>

        {/* Tab Switcher */}
        <div className="community-tabs">
          <button
            className={`community-tab ${activeTab === 'bands' ? 'active' : ''}`}
            onClick={() => setActiveTab('bands')}
          >
            <span className="material-symbols-outlined">groups</span>
            밴드 디렉토리
          </button>
          <button
            className={`community-tab ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            <span className="material-symbols-outlined">event</span>
            공연 캘린더
          </button>
        </div>

        {/* Band Directory */}
        {activeTab === 'bands' && (
          <div className="band-grid">
            {bands.map(band => (
              <div key={band.id} className="band-card card">
                <div className="band-card-image">
                  <img src={band.image} alt={band.name} loading="lazy" />
                  <span className="band-genre-badge">{band.genre}</span>
                </div>
                <div className="band-card-body">
                  <h3 className="band-name">{band.name}</h3>
                  <div className="band-meta">
                    <span className="band-members">
                      <span className="material-symbols-outlined">group</span>
                      {band.members}인조
                    </span>
                  </div>
                  <p className="band-description">{band.description}</p>
                  <div className="band-links">
                    {band.youtube && (
                      <a href={band.youtube} target="_blank" rel="noopener noreferrer" className="band-link">
                        <span className="material-symbols-outlined">smart_display</span>
                        YouTube
                      </a>
                    )}
                    {band.instagram && (
                      <a href={band.instagram} target="_blank" rel="noopener noreferrer" className="band-link">
                        <span className="material-symbols-outlined">photo_camera</span>
                        Instagram
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Events */}
        {activeTab === 'events' && (
          <div className="events-list">
            {events.map(event => {
              const eventDate = new Date(event.date);
              const months = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
              const days = ['일', '월', '화', '수', '목', '금', '토'];

              return (
                <div key={event.id} className="event-card card">
                  <div className="event-date-box">
                    <span className="event-month">{months[eventDate.getMonth()]}</span>
                    <span className="event-day">{eventDate.getDate()}</span>
                    <span className="event-weekday">{days[eventDate.getDay()]}</span>
                  </div>
                  <div className="event-body">
                    <h3 className="event-title">{event.title}</h3>
                    <div className="event-meta">
                      <span className="event-info">
                        <span className="material-symbols-outlined">location_on</span>
                        {event.venue}
                      </span>
                      <span className="event-info">
                        <span className="material-symbols-outlined">schedule</span>
                        {event.time}
                      </span>
                      <span className="event-info">
                        <span className="material-symbols-outlined">sell</span>
                        {event.price.toLocaleString()}원
                      </span>
                    </div>
                    <p className="event-description">{event.description}</p>
                    <div className="event-bands">
                      {event.bands.map((band, i) => (
                        <span key={i} className="chip">{band}</span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
