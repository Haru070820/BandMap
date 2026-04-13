import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

const navItems = [
  { path: '/', label: '홈', icon: 'home' },
  { path: '/search', label: '검색', icon: 'search' },
  { path: '/venues', label: '공연장', icon: 'stadium' },
  { path: '/community', label: '커뮤니티', icon: 'groups' },
];

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="layout">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <button className="menu-btn" onClick={() => setSidebarOpen(true)} aria-label="메뉴 열기">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <Link to="/" className="logo">
            <span className="material-symbols-outlined logo-icon">music_note</span>
            <span className="logo-text">BandMap</span>
          </Link>
          <nav className="desktop-nav">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                <span className="material-symbols-outlined nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Sidebar (Mobile) */}
      <div className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)} />
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="logo" onClick={() => setSidebarOpen(false)}>
            <span className="material-symbols-outlined logo-icon">music_note</span>
            <span className="logo-text">BandMap</span>
          </Link>
          <button className="close-btn" onClick={() => setSidebarOpen(false)} aria-label="메뉴 닫기">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="sidebar-info">
            <p className="sidebar-info-title">서비스 안내</p>
            <p className="sidebar-info-text">
              합주실 정보는 네이버 예약 기반으로 수집되며, 실시간 정보와 차이가 있을 수 있습니다.
            </p>
          </div>
          <div className="sidebar-contact">
            <span className="material-symbols-outlined">mail</span>
            <span>문의: contact@bandmap.kr</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>

      {/* Bottom Tab Bar (Mobile) */}
      <nav className="bottom-nav">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`bottom-nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="bottom-nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
