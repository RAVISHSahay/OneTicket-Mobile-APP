import { useState, useEffect } from 'react';
import './index.css';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  const [selectedMode, setSelectedMode] = useState(null);

  const [balance, setBalance] = useState(1240.00);
  const [passBalance, setPassBalance] = useState(150.00);

  const navigateToMode = (mode) => {
    setSelectedMode(mode);
    setCurrentScreen('single-mode');
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [darkMode]);

  // Router
  let Content;
  switch(currentScreen) {
     case 'home': Content = <ScreenHome navigate={setCurrentScreen} navigateToMode={navigateToMode} darkMode={darkMode} setDarkMode={setDarkMode} passBalance={passBalance} />; break;
    case 'planner': Content = <ScreenPlanner navigate={setCurrentScreen} />; break;
    case 'single-mode': Content = <ScreenSingleMode navigate={setCurrentScreen} mode={selectedMode} />; break;
    case 'details': Content = <ScreenDetails navigate={setCurrentScreen} />; break;
    case 'checkout': Content = <ScreenCheckout navigate={setCurrentScreen} />; break;
    case 'tracking': Content = <ScreenTracking navigate={setCurrentScreen} />; break;
    case 'wallet': Content = <ScreenWallet balance={balance} setBalance={setBalance} passBalance={passBalance} />; break;
    case 'profile': Content = <ScreenProfile navigate={setCurrentScreen} />; break;
    case 'trips': Content = <ScreenTrips navigate={setCurrentScreen} />; break;
    case 'saved': Content = <ScreenSaved navigate={setCurrentScreen} />; break;
    case 'rewards': Content = <ScreenRewards navigate={setCurrentScreen} />; break;
    case 'payment': Content = <ScreenPayment navigate={setCurrentScreen} />; break;
    case 'settings': Content = <ScreenSettings navigate={setCurrentScreen} darkMode={darkMode} setDarkMode={setDarkMode} />; break;
    case 'offers': Content = <ScreenOffers navigate={setCurrentScreen} />; break;
    case 'entry-pass': Content = <ScreenEntryPass navigate={setCurrentScreen} />; break;
    default: Content = <ScreenHome navigate={setCurrentScreen} />;
  }

  // Hide bottom nav on tracking screen
  const showNav = currentScreen !== 'tracking';

  return (
    <div className="app-container">
      <div className="content-area">
        {Content}
      </div>

      {showNav && (
        <div className="bottom-nav-v2">
          <div className={`nav-btn ${currentScreen === 'home' ? 'active' : ''}`} onClick={() => setCurrentScreen('home')}>
            <span className="material-symbols-outlined">explore</span>
            <label>Home</label>
          </div>
          <div className={`nav-btn ${currentScreen === 'planner' ? 'active' : ''}`} onClick={() => setCurrentScreen('planner')}>
            <span className="material-symbols-outlined">map</span>
            <label>Journeys</label>
          </div>
          <div className={`nav-btn ${currentScreen === 'wallet' ? 'active' : ''}`} onClick={() => setCurrentScreen('wallet')}>
            <span className="material-symbols-outlined">account_balance_wallet</span>
            <label>Wallet</label>
          </div>
          <div className={`nav-btn ${currentScreen === 'profile' ? 'active' : ''}`} onClick={() => setCurrentScreen('profile')}>
            <span className="material-symbols-outlined">person</span>
            <label>Profile</label>
          </div>
        </div>
      )}
    </div>
  );
}

function ScreenHome({ navigate, navigateToMode, darkMode, setDarkMode, passBalance }) {
  return (
    <div className="fade-in">
      <div className="screen-header">
        <div>
          <h1 style={{ fontSize: '22px' }}>Good Morning, Rohan</h1>
          <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
            <div className="location-chip">
              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>pin_drop</span>
              New Delhi
            </div>
            <div className="location-chip" style={{ background: 'rgba(39, 174, 96, 0.1)', color: '#27AE60', borderColor: 'rgba(39, 174, 96, 0.2)' }} onClick={() => navigate('wallet')}>
              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>confirmation_number</span>
              Pass: ₹{passBalance.toFixed(2)}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className="material-symbols-outlined" onClick={() => setDarkMode(!darkMode)} style={{ cursor: 'pointer', fontSize: '24px', color: 'var(--color-primary)', background: 'var(--color-surface)', padding: '8px', borderRadius: '50%', border: '1px solid var(--border-color)' }}>{darkMode ? 'light_mode' : 'dark_mode'}</span>
          <div className="profile-avatar">
            <img src="https://ui-avatars.com/api/?name=Rohan&background=1F4E78&color=fff" alt="User" />
            <div className="notification-dot"></div>
          </div>
        </div>
      </div>

      <div className="screen-content">
        <div style={{ display: 'flex', alignItems: 'center', background: 'var(--color-surface)', padding: '12px 16px', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-card)', marginTop: '8px' }}>
          <span className="material-symbols-outlined" style={{ color: 'var(--text-secondary)', marginRight: '12px' }}>search</span>
          <input type="text" placeholder="Search cities, monuments, or experiences..." style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '15px', color: 'var(--text-main)' }} />
          <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)', marginLeft: '12px', cursor: 'pointer' }}>mic</span>
        </div>
      </div>

      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none' }} className="quick-access-scroll">
        <div style={{ display: 'inline-flex', gap: '12px', padding: '0 20px', whiteSpace: 'nowrap' }}>
          <div className="qa-card" onClick={() => navigate('trips')}><span className="material-symbols-outlined">history</span> My Trips</div>
          <div className="qa-card" onClick={() => navigate('saved')}><span className="material-symbols-outlined">bookmarks</span> Saved Routes</div>
          <div className="qa-card" onClick={() => navigate('rewards')}><span className="material-symbols-outlined">verified</span> Rewards</div>
          <div className="qa-card" onClick={() => navigate('offers')}><span className="material-symbols-outlined">local_offer</span> Offers</div>
        </div>
      </div>

      <div className="screen-content">
        <div style={{ padding: '16px', background: 'var(--color-surface)', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-card)', cursor: 'pointer' }} onClick={() => navigate('tracking')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', fontWeight: '700', fontSize: '12px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>schedule</span> UPCOMING TODAY
            </div>
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>14:30 PM</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(31, 78, 120, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}><span className="material-symbols-outlined">train</span></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-main)' }}>Rajiv Chowk to Airport</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Metro • 45 mins</div>
            </div>
            <span className="material-symbols-outlined" style={{ color: 'var(--text-secondary)' }}>chevron_right</span>
          </div>
        </div>
      </div>

      <div className="home-grid">
        <div className="grid-item" onClick={() => navigateToMode('metro')}>
          <img src="/metro.png" alt="Metro" className="grid-img" />
          <span className="grid-label">Metro</span>
        </div>
        <div className="grid-item" onClick={() => navigateToMode('taxi')}>
          <span className="material-symbols-outlined grid-fallback">local_taxi</span>
          <span className="grid-label">Taxi/Cabs</span>
        </div>
        <div className="grid-item" onClick={() => navigateToMode('auto')}>
          <span className="material-symbols-outlined grid-fallback">electric_rickshaw</span>
          <span className="grid-label">Auto</span>
        </div>
        <div className="grid-item" onClick={() => navigateToMode('bus')}>
          <span className="material-symbols-outlined grid-fallback">directions_bus</span>
          <span className="grid-label">Bus</span>
        </div>
        <div className="grid-item" style={{ gridColumn: 'span 2', flexDirection: 'row', gap: '16px', padding: '16px' }} onClick={() => navigate('entry-pass')}>
          <span className="material-symbols-outlined grid-fallback" style={{ margin: 0, color: 'var(--color-gold)'}}>holiday_village</span>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <span className="grid-label">Entry Pass</span>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>Monuments & Experiences</p>
          </div>
        </div>
      </div>

      <div className="ai-journey-cta" onClick={() => navigate('planner')}>
        <h2>Plan My Journey with AI <span className="material-symbols-outlined" style={{ color: 'var(--color-gold)'}}>auto_awesome</span></h2>
        <p>Get personalized multi-modal routes connecting all dots seamlessly.</p>
        <div style={{ marginTop: '16px', display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--color-surface)', color: 'var(--color-primary)', padding: '8px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: '700' }}>
          Start Planning <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
        </div>
      </div>

      <div style={{ margin: '0 var(--spacing-md) var(--spacing-md)', padding: '20px', borderRadius: '16px', background: 'linear-gradient(135deg, #FF6B35, #FF9800)', color: 'white', cursor: 'pointer', boxShadow: 'var(--shadow-hover)' }} onClick={() => navigate('offers')}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>local_fire_department</span>
          <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Hot Offers</h3>
        </div>
        <p style={{ fontSize: '13px', opacity: 0.9 }}>Flat 30% off on first multi-modal ride. Use code SUPERAPP30</p>
      </div>

      <div className="promo-banner">
        <div className="promo-info">
          <span style={{ background: 'rgba(31, 78, 120, 0.1)', color: 'var(--color-primary)', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '700'}}>INFO</span>
          <p className="promo-title">BHIM UPI Offer</p>
          <p className="promo-desc">Pay with BHIM & unlock up to ₹50 OFF on combined journeys.</p>
        </div>
      </div>
      <h3 style={{ margin: '0 var(--spacing-md) 16px', fontSize: '18px', fontWeight: '700' }}>Coming Soon</h3>
      <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '0 var(--spacing-md) 32px', msOverflowStyle: 'none', scrollbarWidth: 'none' }} className="hide-scrollbar">
        <div style={{ minWidth: '120px', padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--color-primary)', borderRadius: '12px', textAlign: 'center', boxShadow: 'var(--shadow-card)', opacity: 0.8 }}>
          <span className="material-symbols-outlined" style={{ fontSize: '32px', color: 'var(--color-primary)', marginBottom: '8px' }}>flight</span>
          <div style={{ fontWeight: '600', fontSize: '14px' }}>Air Booking</div>
        </div>
        <div style={{ minWidth: '120px', padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--color-primary)', borderRadius: '12px', textAlign: 'center', boxShadow: 'var(--shadow-card)', opacity: 0.8 }}>
          <span className="material-symbols-outlined" style={{ fontSize: '32px', color: 'var(--color-primary)', marginBottom: '8px' }}>cottage</span>
          <div style={{ fontWeight: '600', fontSize: '14px' }}>Home Stays</div>
        </div>
        <div style={{ minWidth: '120px', padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--color-primary)', borderRadius: '12px', textAlign: 'center', boxShadow: 'var(--shadow-card)', opacity: 0.8 }}>
          <span className="material-symbols-outlined" style={{ fontSize: '32px', color: 'var(--color-primary)', marginBottom: '8px' }}>directions_railway</span>
          <div style={{ fontWeight: '600', fontSize: '14px' }}>Intercity Trains</div>
        </div>
      </div>
      <div style={{ textAlign: 'center', opacity: 0.5, fontSize: '10px', paddingBottom: '20px' }}>
        Powered by SequelString AI | Enabled by ONDC NETWORK
      </div>
    </div>
  );
}

function ScreenPlanner({ navigate }) {
  const [tab, setTab] = useState('ai');
  const [filter, setFilter] = useState('fastest');
  const [selectedModes, setSelectedModes] = useState(['metro', 'auto']);
  const [origin, setOrigin] = useState('Rajiv Chowk, Delhi');
  const [destination, setDestination] = useState('India Gate');

  const handleSwap = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const aiRoutes = {
    fastest: {
      time: '75 min', cost: '₹275', badge: 'Recommended', carbon: '20kg CO₂', badgeBg: 'var(--color-accent)',
      legs: [
        { mode: 'Metro', time: '15m', fare: '₹30', icon: 'train' },
        { mode: 'Bus', time: '10m', fare: '₹20', icon: 'directions_bus' },
        { mode: 'Walk', time: '5m', fare: 'Free', icon: 'directions_walk' },
        { mode: 'Taxi', time: '20m', fare: '₹150', icon: 'local_taxi' },
        { mode: 'Auto', time: '25m', fare: '₹75', icon: 'electric_rickshaw' }
      ]
    },
    cheapest: {
      time: '90 min', cost: '₹50', badge: 'Lowest Fare', carbon: '25kg CO₂', badgeBg: '#27AE60',
      legs: [
        { mode: 'Bus', time: '45m', fare: '₹20', icon: 'directions_bus' },
        { mode: 'Walk', time: '15m', fare: 'Free', icon: 'directions_walk' },
        { mode: 'Metro', time: '30m', fare: '₹30', icon: 'train' }
      ]
    },
    eco: {
      time: '85 min', cost: '₹105', badge: 'Greenest', carbon: '45kg CO₂', badgeBg: '#1E8449',
      legs: [
        { mode: 'Walk', time: '20m', fare: 'Free', icon: 'directions_walk' },
        { mode: 'Metro', time: '40m', fare: '₹30', icon: 'train' },
        { mode: 'Auto', time: '25m', fare: '₹75', icon: 'electric_rickshaw' }
      ]
    }
  };
  const activeRoute = aiRoutes[filter];

  const availableModes = [
    { id: 'metro', name: 'Metro', time: 15, fare: 30, icon: 'train' },
    { id: 'bus', name: 'Bus', time: 10, fare: 20, icon: 'directions_bus' },
    { id: 'taxi', name: 'Taxi', time: 20, fare: 150, icon: 'local_taxi' },
    { id: 'auto', name: 'Auto', time: 25, fare: 75, icon: 'electric_rickshaw' }
  ];

  const toggleMode = (id) => {
    if (selectedModes.includes(id)) {
        setSelectedModes(selectedModes.filter(m => m !== id));
    } else {
        setSelectedModes([...selectedModes, id]);
    }
  };

  const totalSelfTime = selectedModes.reduce((sum, id) => sum + availableModes.find(m => m.id === id).time, 0) + 5;
  const totalSelfFare = selectedModes.reduce((sum, id) => sum + availableModes.find(m => m.id === id).fare, 0);
  
  return (
    <div className="fade-in">
      <div className="screen-header">
        <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('home')}>arrow_back</span>
        <h1 style={{ fontSize: '20px' }}>Plan Your Journey</h1>
      </div>

      <div className="screen-content" style={{ paddingBottom: '110px' }}>
        <div className="search-container" style={{ marginTop: 'var(--spacing-md)' }}>
        <div className="input-group">
          <span className="material-symbols-outlined" style={{ color: '#E74C3C' }}>my_location</span>
          <input type="text" value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder="Enter starting point" />
        </div>
        <div className="input-separator"></div>
        <div className="input-group">
          <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>location_on</span>
          <input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Enter destination" />
        </div>
        <div className="swap-btn" onClick={handleSwap} style={{ cursor: 'pointer' }}><span className="material-symbols-outlined">swap_vert</span></div>
      </div>

      <div className="segment-tabs">
        <div className={`segment-tab ${filter === 'fastest' ? 'active' : ''}`} onClick={() => setFilter('fastest')}>Fastest</div>
        <div className={`segment-tab ${filter === 'cheapest' ? 'active' : ''}`} onClick={() => setFilter('cheapest')}>Cheapest</div>
        <div className={`segment-tab ${filter === 'eco' ? 'active' : ''}`} onClick={() => setFilter('eco')}>Eco</div>
      </div>

      <div style={{ padding: '0 var(--spacing-md)', display: 'flex', gap: '20px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ paddingBottom: '12px', borderBottom: tab === 'ai' ? '2px solid var(--color-primary)' : 'none', fontWeight: tab === 'ai' ? '600' : '400', cursor: 'pointer' }} onClick={() => setTab('ai')}>AI Suggested Route</div>
        <div style={{ paddingBottom: '12px', borderBottom: tab === 'self' ? '2px solid var(--color-primary)' : 'none', fontWeight: tab === 'self' ? '600' : '400', cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => setTab('self')}>Self-Plan Route</div>
      </div>

      {tab === 'ai' && (
        <div className="route-card recommended fade-in" style={{ borderColor: activeRoute.badgeBg, background: filter === 'fastest' ? 'linear-gradient(180deg, rgba(2, 128, 144, 0.03) 0%, white 100%)' : 'white' }} onClick={() => navigate('details')}>
          <div className="badge-rec" style={{ background: activeRoute.badgeBg }}>{activeRoute.badge}</div>
          <div className="route-main-info">
            <div>
              <div className="r-time">{activeRoute.time}</div>
              <div className="r-sub">Arrive by 12:00 PM</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="r-cost">{activeRoute.cost}</div>
              <div className="r-sub">+ ₹50 Entry Pass</div>
            </div>
          </div>
          <div className="visual-timeline" style={{ alignItems: 'flex-start', paddingTop: '16px', paddingBottom: '16px', gap: '4px' }}>
            {activeRoute.legs.map((leg, index) => (
               <div key={index} style={{ display: 'flex', flex: index < activeRoute.legs.length - 1 ? 1 : 'initial', alignItems: 'flex-start' }}>
                 <div className="vt-node" style={{ width: '48px', textAlign: 'center' }}>
                   <div className="vt-icon" style={{ margin: '0 auto' }}><span className="material-symbols-outlined">{leg.icon}</span></div>
                   <div style={{ fontSize: '10px', fontWeight: '600', marginTop: '4px', textAlign: 'center', width: '100%' }}>{leg.mode}</div>
                   <div style={{ fontSize: '9px', color: 'var(--text-secondary)', textAlign: 'center', width: '100%' }}>{leg.time}</div>
                   <div style={{ fontSize: '10px', color: 'var(--color-primary)', fontWeight: '700', textAlign: 'center', width: '100%' }}>{leg.fare}</div>
                 </div>
                 {index < activeRoute.legs.length - 1 && (
                    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, alignItems: 'center' }}>
                      <div style={{ height: '2px', width: '100%', background: 'var(--border-color)', marginTop: '15px' }}></div>
                    </div>
                 )}
               </div>
            ))}
          </div>
          <div className="carbon-tag">🌱 {activeRoute.carbon} saved vs car</div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '16px' }}>
            <button className="btn-primary" onClick={(e) => { e.stopPropagation(); navigate('checkout'); }} style={{ flex: 1, padding: '12px', fontSize: '13px', background: activeRoute.badgeBg, boxShadow: 'none' }}>Book & Pay Now</button>
            <button className="btn-secondary" onClick={(e) => { e.stopPropagation(); navigate('wallet'); }} style={{ flex: 1, padding: '12px', fontSize: '13px', borderColor: 'var(--border-color)', color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><span className="material-symbols-outlined" style={{ fontSize: '16px', color: 'var(--color-accent)' }}>confirmation_number</span> Travel Pass</button>
          </div>
        </div>
      )}

      {tab === 'self' && (
        <div className="fade-in" style={{ padding: '0 var(--spacing-md)' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>Select preferred modes to build your journey:</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            {availableModes.map(mode => (
              <div key={mode.id} onClick={() => toggleMode(mode.id)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'var(--color-surface)', border: selectedModes.includes(mode.id) ? '2px solid var(--color-primary)' : '1px solid var(--border-color)', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s', boxShadow: selectedModes.includes(mode.id) ? '0 4px 12px rgba(31,78,120,0.1)' : 'var(--shadow-card)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className="material-symbols-outlined" style={{ color: selectedModes.includes(mode.id) ? 'var(--color-primary)' : 'var(--text-secondary)' }}>{mode.icon}</span>
                  <div>
                    <div style={{ fontWeight: '600', color: selectedModes.includes(mode.id) ? 'var(--color-primary)' : 'var(--text-main)', fontSize: '15px' }}>{mode.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>{mode.time} mins</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ fontWeight: '700', color: selectedModes.includes(mode.id) ? 'var(--color-primary)' : 'var(--text-main)' }}>{mode.fare > 0 ? `₹${mode.fare}` : 'Free'}</div>
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: selectedModes.includes(mode.id) ? 'none' : '2px solid var(--text-secondary)', background: selectedModes.includes(mode.id) ? 'var(--color-primary)' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                     {selectedModes.includes(mode.id) && <span className="material-symbols-outlined" style={{ fontSize: '16px', color: 'white', fontWeight: 'bold' }}>check</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--color-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)', textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Custom Route Estimate</div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '24px' }}>
              <div><span style={{ fontSize: '28px', fontWeight: '700' }}>{totalSelfTime}</span> <span style={{ fontSize: '14px', color: 'var(--text-secondary)'}}>min</span></div>
              <div style={{ width: '1px', height: '32px', background: 'var(--border-color)'}}></div>
              <div><span style={{ fontSize: '28px', fontWeight: '700', color: 'var(--color-primary)' }}>₹{totalSelfFare}</span></div>
            </div>
            <div style={{ fontSize: '11px', color: '#27AE60', marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
               <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>eco</span> Includes 5min walk baseline
            </div>
            <button className="btn-primary" style={{ marginTop: '16px' }} onClick={() => navigate('details')}>Proceed with Custom Route</button>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

function ScreenDetails({ navigate }) {
  return (
    <div className="fade-in">
       <div className="screen-header">
        <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('planner')}>arrow_back</span>
        <div>
          <h1 style={{ fontSize: '18px' }}>Route Summary</h1>
          <div className="subtitle">Rajiv Chowk to India Gate</div>
        </div>
      </div>

      <div className="screen-content" style={{ paddingBottom: '100px' }}>
        <div className="timeline-vertical">
        <div className="tl-step">
          <div className="tl-indicator"><span className="material-symbols-outlined">train</span></div>
          <div className="tl-content">
            <div className="tl-title">Yellow Line Metro</div>
            <div className="tl-detail"><span className="material-symbols-outlined" style={{ fontSize: '16px' }}>login</span> Board at Rajiv Chowk</div>
            <div className="tl-detail"><span className="material-symbols-outlined" style={{ fontSize: '16px' }}>logout</span> Alight at Central Sec.</div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '12px', fontWeight: '600', color: 'var(--color-primary)' }}>
              <span>15 min</span><span>₹30</span>
            </div>
          </div>
        </div>

        <div className="tl-step" style={{ minHeight: '60px' }}>
          <div className="tl-indicator" style={{ border: 'none', background: 'transparent', boxShadow: 'none', color: 'var(--text-secondary)' }}><span className="material-symbols-outlined">directions_walk</span></div>
          <div className="tl-content" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center' }}>
            5 min walk (400m)
          </div>
        </div>

        <div className="tl-step">
          <div className="tl-indicator"><span className="material-symbols-outlined">electric_rickshaw</span></div>
          <div className="tl-content">
            <div className="tl-title">Auto to India Gate</div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '12px', fontWeight: '600', color: 'var(--color-primary)' }}>
              <span>12 min</span><span>₹55 - ₹70 estimated</span>
            </div>
          </div>
        </div>
        
        <div className="tl-step">
          <div className="tl-indicator" style={{ borderColor: 'var(--color-gold)', color: 'var(--color-gold)' }}><span className="material-symbols-outlined">holiday_village</span></div>
          <div className="tl-content" style={{ background: '#FFFCF5', borderColor: 'var(--color-gold)' }}>
            <div className="tl-title" style={{ color: 'var(--color-gold)'}}>Destination Entry Pass</div>
            <div className="tl-detail">India Gate & Kartavya Path Tour</div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '12px', fontWeight: '600'}}>
              <span>₹50 / person</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 20px 120px 20px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: 'var(--text-main)' }}>On the Way</h2>
        <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', margin: '0 -20px', padding: '0 20px 8px' }}>
          {[
            { icon: 'account_balance', title: 'National Museum', price: '₹20', rating: '4.7★' },
            { icon: 'park', title: 'Lodhi Gardens', price: 'Free', rating: '4.8★' }
          ].map((item, i) => (
            <div key={i} onClick={() => navigate('entry-pass')} style={{ flex: '0 0 160px', background: 'var(--color-surface)', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-card)', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s' }}>
              <div style={{ height: '90px', background: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '40px', color: 'var(--text-secondary)' }}>{item.icon}</span>
              </div>
              <div style={{ padding: '12px' }}>
                <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '4px' }}>{item.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--color-primary)', fontWeight: '700' }}>{item.price} <span style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>• {item.rating}</span></div>
              </div>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', marginTop: '32px', color: 'var(--text-main)' }}>Close to Destination</h2>
        <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', margin: '0 -20px', padding: '0 20px 8px' }}>
          {[
            { icon: 'museum', title: 'War Memorial', price: 'Free', rating: '4.9★' },
            { icon: 'palette', title: 'Art Gallery', price: '₹50', rating: '4.6★' }
          ].map((item, i) => (
            <div key={i} onClick={() => navigate('entry-pass')} style={{ flex: '0 0 160px', background: 'var(--color-surface)', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-card)', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s' }}>
              <div style={{ height: '90px', background: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '40px', color: 'var(--color-gold)' }}>{item.icon}</span>
              </div>
              <div style={{ padding: '12px' }}>
                <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '4px' }}>{item.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--color-primary)', fontWeight: '700' }}>{item.price} <span style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>• {item.rating}</span></div>
              </div>
            </div>
          ))}
        </div>
      <div style={{ position: 'fixed', bottom: 0, left: 0, width: '100%', padding: '16px 20px 32px', background: 'var(--color-surface)', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '20px', zIndex: 10, boxShadow: '0 -4px 12px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)'}}>Total Estimate</span>
          <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)'}}>₹135</span>
        </div>
        <button className="btn-primary" style={{ flex: 1 }} onClick={() => navigate('checkout')}>Book Complete Journey</button>
      </div>
        </div>
      </div>
    </div>
  );
}

function ScreenCheckout({ navigate }) {
  return (
    <div className="fade-in">
      <div className="screen-header">
         <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('details')}>arrow_back</span>
         <h1 style={{ fontSize: '18px' }}>Checkout</h1>
      </div>

      <div className="screen-content" style={{ paddingBottom: '120px' }}>
        <h2 style={{ fontSize: '16px', marginBottom: '16px' }}>Price Breakdown</h2>
        
        <div style={{ background: 'var(--color-surface)', borderRadius: '16px', padding: '16px', border: '1px solid var(--border-color)', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}><span>Metro QR Ticket</span><span>₹30</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}><span>Auto Estimate</span><span>₹55</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}><span>Entry Pass (x1)</span><span>₹50</span></div>
          <div style={{ borderTop: '1px solid var(--border-color)', margin: '12px 0' }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-primary)', fontWeight: '600' }}>
            <span>BHIM Discount applied</span><span>-₹10</span>
          </div>
        </div>

        <h2 style={{ fontSize: '16px', marginBottom: '16px' }}>Payment Method</h2>
        <div style={{ background: 'var(--color-surface)', borderRadius: '16px', padding: '16px', border: '1px solid var(--color-primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>account_balance_wallet</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600' }}>Unified Wallet</div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Balance: ₹1,240</div>
            </div>
            <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>radio_button_checked</span>
          </div>
        </div>
      </div>

      <div style={{ position: 'fixed', bottom: 84, left: 0, width: '100%', padding: '16px 20px', background: 'var(--color-surface)', borderTop: '1px solid var(--border-color)', zIndex: 10 }}>
        <button className="btn-primary" onClick={() => navigate('tracking')}>Confirm & Pay ₹125</button>
      </div>
    </div>
  );
}

function ScreenTracking({ navigate }) {
  return (
    <div className="fade-in" style={{ height: '100%', position: 'relative' }}>
      <div className="screen-header" style={{ position: 'absolute', top: 0, width: '100%', background: 'linear-gradient(180deg, rgba(255,255,255,0.9), transparent)'}}>
         <span className="material-symbols-outlined" style={{ cursor: 'pointer', background: 'var(--color-surface)', padding: '8px', borderRadius: '50%', boxShadow: 'var(--shadow-card)' }} onClick={() => navigate('home')}>close</span>
      </div>

      <div className="map-placeholder">
        <div className="pulse-dot"></div>
      </div>

      <div className="tracker-sheet">
        <div className="sheet-handle"></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Currently on:</div>
            <div style={{ fontSize: '20px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}><span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>train</span> Yellow Line Metro</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>ETA</div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--color-primary)'}}>11:30</div>
          </div>
        </div>

        <div style={{ background: 'var(--color-surface)', padding: '16px', borderRadius: '12px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className="material-symbols-outlined">circle</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600' }}>Next: Central Secretariat</div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Arriving in 4 min • 2 stops left</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><span className="material-symbols-outlined" style={{ fontSize: '18px' }}>share</span> Share</button>
          <button className="btn-secondary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', borderColor: '#E74C3C', color: '#E74C3C' }}><span className="material-symbols-outlined" style={{ fontSize: '18px' }}>emergency</span> SOS</button>
        </div>
      </div>
    </div>
  );
}

function ScreenWallet({ balance, setBalance, passBalance }) {

  const handleAddMoney = () => {
    setBalance(prev => prev + 500);
  };

  const handleScanPay = () => {
    window.alert('Opening Device Camera to Scan UPI QR Code...');
  };

  return (
    <div className="fade-in">
      <div className="screen-header">
        <h1 style={{ fontSize: '24px', fontWeight: '700' }}>Unified Wallet</h1>
      </div>
      
      <div className="screen-content" style={{ paddingBottom: '100px' }}>
        <div style={{ background: 'linear-gradient(135deg, var(--color-primary), #2B69A3)', borderRadius: '16px', padding: '24px', color: 'white', boxShadow: 'var(--shadow-hover)', marginBottom: '32px' }}>
        <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '8px' }}>Available Balance</div>
        <div style={{ fontSize: '36px', fontWeight: '700', marginBottom: '20px' }}>₹{balance.toLocaleString('en-IN', {minimumFractionDigits: 2})}</div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={handleAddMoney} style={{ flex: 1, padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span> Add Money</button>
          <button onClick={handleScanPay} style={{ flex: 1, padding: '12px', borderRadius: '8px', background: 'var(--color-surface)', border: 'none', color: 'var(--color-primary)', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><span className="material-symbols-outlined" style={{ fontSize: '18px' }}>qr_code_scanner</span> Scan & Pay</button>
        </div>
      </div>

      <h2 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Active Passes</h2>
      <div style={{ background: 'var(--color-surface)', borderRadius: '16px', padding: '20px', border: '1px solid var(--border-color)', marginBottom: '32px', boxShadow: 'var(--shadow-card)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(2, 128, 144, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}><span className="material-symbols-outlined">confirmation_number</span></div>
            <div>
              <div style={{ fontWeight: '700', fontSize: '15px' }}>Delhi Metro NCMC Pass</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>ID: 9845 2311 0034</div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)' }}>₹{passBalance.toFixed(2)}</div>
            <div style={{ fontSize: '11px', color: '#27AE60', fontWeight: '600' }}>Active</div>
          </div>
        </div>
        <button className="btn-secondary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', borderColor: 'var(--color-primary)', color: 'var(--color-primary)', padding: '10px', fontWeight: '600' }}><span className="material-symbols-outlined" style={{ fontSize: '20px' }}>bolt</span> Recharge Travel Pass</button>
      </div>

      <h2 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Recent Transactions</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}><span className="material-symbols-outlined">train</span></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '600' }}>Metro QR Ticket</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Today, 11:30 AM</div>
          </div>
          <div style={{ fontWeight: '700' }}>-₹30</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(197, 165, 114, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-gold)' }}><span className="material-symbols-outlined">holiday_village</span></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '600' }}>India Gate Entry</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Yesterday, 02:15 PM</div>
          </div>
          <div style={{ fontWeight: '700' }}>-₹50</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(39, 174, 96, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#27AE60' }}><span className="material-symbols-outlined">account_balance</span></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '600' }}>Added to Wallet</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Today, 10:00 AM</div>
          </div>
          <div style={{ fontWeight: '700', color: '#27AE60' }}>+₹500</div>
        </div>
      </div>
      </div>
    </div>
  );
}

function ScreenProfile({ navigate }) {
  return (
    <div className="fade-in">
      <div className="screen-header" style={{ background: 'var(--color-surface)', padding: '40px var(--spacing-md) 24px', textAlign: 'center', borderBottom: '1px solid var(--border-color)', display: 'block' }}>
        <img src="https://ui-avatars.com/api/?name=Rohan&background=1F4E78&color=fff&size=128" alt="Profile" style={{ width: '96px', height: '96px', borderRadius: '50%', border: '4px solid white', boxShadow: 'var(--shadow-card)', marginBottom: '16px' }} />
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>Rohan Sharma</h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>+91 98765 43210 • rohan.s@example.com</p>
      </div>

      <div style={{ padding: '20px var(--spacing-md) 100px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { tag: 'My Trips', icon: 'history', path: 'trips' },
            { tag: 'Saved Routes', icon: 'bookmarks', path: 'saved' },
            { tag: 'Rewards', icon: 'star', path: 'rewards' },
            { tag: 'Payment Methods', icon: 'credit_card', path: 'payment' },
            { tag: 'Settings', icon: 'settings', path: 'settings' }
          ].map((item, i) => (
            <div key={i} onClick={() => navigate(item.path)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'var(--color-surface)', borderRadius: '12px', border: '1px solid var(--border-color)', cursor: 'pointer', boxShadow: 'var(--shadow-card)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span className="material-symbols-outlined" style={{ color: item.path === 'rewards' ? 'var(--color-gold)' : 'var(--color-primary)' }}>{item.icon}</span>
                <span style={{ fontWeight: '600' }}>{item.tag}</span>
              </div>
              <span className="material-symbols-outlined" style={{ color: 'var(--text-secondary)' }}>chevron_right</span>
            </div>
          ))}
        </div>
        <button className="btn-secondary" style={{ width: '100%', marginTop: '32px', borderColor: '#E74C3C', color: '#E74C3C' }}>Log Out</button>
      </div>
    </div>
  );
}

function ScreenTrips({ navigate }) {
  return (
    <div className="fade-in">
      <div className="screen-header">
        <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('profile')}>arrow_back</span>
        <h1 style={{ fontSize: '20px' }}>My Trips</h1>
      </div>
      <div style={{ padding: 'var(--spacing-sm) var(--spacing-md)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', boxShadow: 'var(--shadow-card)' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
             <span style={{ fontWeight: '700' }}>Rajiv Chowk to India Gate</span>
             <span style={{ color: '#27AE60', fontSize: '12px', fontWeight: '600' }}>Completed</span>
           </div>
           <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>11 Apr, 10:30 AM • ₹135</div>
        </div>
        <div style={{ padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', boxShadow: 'var(--shadow-card)' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
             <span style={{ fontWeight: '700' }}>CP to Okhla Phase 1</span>
             <span style={{ color: '#27AE60', fontSize: '12px', fontWeight: '600' }}>Completed</span>
           </div>
           <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>09 Apr, 09:00 AM • ₹80</div>
        </div>
      </div>
    </div>
  );
}

function ScreenSaved({ navigate }) {
  return (
    <div className="fade-in">
      <div className="screen-header">
        <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('profile')}>arrow_back</span>
        <h1 style={{ fontSize: '20px' }}>Saved Routes</h1>
      </div>
      <div style={{ padding: 'var(--spacing-sm) var(--spacing-md)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', boxShadow: 'var(--shadow-card)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <div>
             <div style={{ fontWeight: '700', marginBottom: '4px' }}>Home to Office</div>
             <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Vasant Vihar to Cyber City</div>
           </div>
           <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '12px' }} onClick={() => navigate('planner')}>Plan Now</button>
        </div>
      </div>
    </div>
  );
}

function ScreenRewards({ navigate }) {
  return (
    <div className="fade-in">
      <div className="screen-header">
        <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('profile')}>arrow_back</span>
        <h1 style={{ fontSize: '20px' }}>Rewards</h1>
      </div>
      <div style={{ padding: '0 var(--spacing-md) 20px' }}>
        <div style={{ background: 'linear-gradient(135deg, var(--color-gold), #B38F5A)', padding: '24px', borderRadius: '16px', color: 'white', boxShadow: 'var(--shadow-card)', marginBottom: '24px' }}>
          <div style={{ fontSize: '14px', opacity: 0.9 }}>Total Reward Points</div>
          <div style={{ fontSize: '36px', fontWeight: '700', marginTop: '8px', marginBottom: '8px' }}>4,500 <span style={{ fontSize: '16px' }}>pts</span></div>
          <div style={{ display: 'inline-block', background: 'rgba(0,0,0,0.2)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>Gold Tier Member</div>
        </div>
        <h2 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Redeem Offers</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: '600' }}>50% Off Metro Ride</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Valid for 30 days</div>
            </div>
            <button onClick={() => window.alert('Reward Successfully Claimed! 1,000 pts deducted.')} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-gold)', color: 'var(--color-gold)', fontWeight: '700', padding: '6px 12px', borderRadius: '8px', cursor:'pointer' }}>Claim (1k pts)</button>
          </div>
          <div style={{ padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: '600' }}>Free Monument Pass</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Select Locations</div>
            </div>
            <button onClick={() => window.alert('Reward Successfully Claimed! 2,500 pts deducted.')} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-gold)', color: 'var(--color-gold)', fontWeight: '700', padding: '6px 12px', borderRadius: '8px', cursor:'pointer' }}>Claim (2.5k pts)</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScreenPayment({ navigate }) {
  return (
    <div className="fade-in">
      <div className="screen-header">
        <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('profile')}>arrow_back</span>
        <h1 style={{ fontSize: '20px' }}>Payment Methods</h1>
      </div>
      <div style={{ padding: 'var(--spacing-sm) var(--spacing-md)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '8px' }}>Linked Accounts</h2>
        <div style={{ padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: 'var(--shadow-card)' }}>
           <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
             <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>account_balance</span>
             <div>
               <div style={{ fontWeight: '600' }}>HDFC Bank **** 1234</div>
               <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Primary Account</div>
             </div>
           </div>
           <span className="material-symbols-outlined" style={{ color: '#E74C3C', cursor: 'pointer' }} onClick={() => window.alert('Removing account...')}>delete</span>
        </div>
        <button className="btn-secondary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderColor: 'var(--color-primary)', color: 'var(--color-primary)', cursor: 'pointer' }} onClick={() => window.alert('Opening UI to link new payment method...')}><span className="material-symbols-outlined">add_circle</span> Add New Payment Method</button>
      </div>
    </div>
  );
}

function ScreenSettings({ navigate, darkMode, setDarkMode }) {
  return (
    <div className="fade-in">
      <div className="screen-header">
        <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('profile')}>arrow_back</span>
        <h1 style={{ fontSize: '20px' }}>Settings</h1>
      </div>
      <div style={{ padding: 'var(--spacing-sm) var(--spacing-md)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: 'var(--shadow-card)', cursor: 'pointer' }} onClick={() => setDarkMode(!darkMode)}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
             <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>dark_mode</span>
             <span style={{ fontWeight: '600' }}>Dark Mode</span>
           </div>
           <span className="material-symbols-outlined" style={{ color: darkMode ? '#27AE60' : 'var(--text-secondary)' }}>{darkMode ? 'toggle_on' : 'toggle_off'}</span>
        </div>
        <div style={{ padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: 'var(--shadow-card)', cursor: 'pointer' }} onClick={() => window.alert('Toggling Push Notifications...')}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
             <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>notifications</span>
             <span style={{ fontWeight: '600' }}>Push Notifications</span>
           </div>
           <span className="material-symbols-outlined" style={{ color: '#27AE60' }}>toggle_on</span>
        </div>
        <div style={{ padding: '16px', background: 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: 'var(--shadow-card)', cursor: 'pointer' }} onClick={() => window.alert('Opening Language options...')}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
             <span className="material-symbols-outlined" style={{ color: 'var(--color-primary)' }}>language</span>
             <span style={{ fontWeight: '600' }}>Language</span>
           </div>
           <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>English</span>
        </div>
      </div>
    </div>
  );
}

function ScreenOffers({ navigate }) {
  const offers = [
    { title: 'Flat 30% Off Multi-Modal Ride', code: 'SUPERAPP30', desc: 'Valid on first combined journey', icon: 'local_fire_department', color: '#FF6B35' },
    { title: '₹50 Off Metro + Auto Combo', code: 'METRO50', desc: 'Min. fare ₹150 • Valid till April 30', icon: 'train', color: 'var(--color-primary)' },
    { title: 'Free Monument Pass', code: 'MONUMENT1', desc: 'With any ride booking above ₹200', icon: 'museum', color: '#9B59B6' },
    { title: 'Weekend Special: ₹99 Flat Fare', code: 'WEEKEND99', desc: 'Any intra-city ride on Sat & Sun', icon: 'calendar_month', color: '#27AE60' },
  ];
  return (
    <div className="fade-in">
      <div className="screen-header">
        <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('home')}>arrow_back</span>
        <h1 style={{ fontSize: '20px' }}>Offers & Deals</h1>
      </div>
      <div style={{ padding: '0 var(--spacing-md) 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {offers.map((o, i) => (
          <div key={i} style={{ background: 'var(--color-surface)', borderRadius: '16px', border: '1px solid var(--border-color)', padding: '20px', boxShadow: 'var(--shadow-card)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${o.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="material-symbols-outlined" style={{ color: o.color, fontSize: '24px' }}>{o.icon}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-main)' }}>{o.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>{o.desc}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ background: 'var(--color-bg)', border: '1px dashed var(--color-primary)', padding: '6px 12px', borderRadius: '8px', fontWeight: '700', fontSize: '13px', color: 'var(--color-primary)', letterSpacing: '1px' }}>{o.code}</span>
              <button onClick={() => { navigator.clipboard.writeText(o.code); window.alert(`Code "${o.code}" copied to clipboard!`); }} style={{ background: 'var(--color-primary)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: '600', fontSize: '13px', cursor: 'pointer' }}>Copy Code</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenSingleMode({ navigate, mode }) {
  const modeData = {
    metro: { name: 'Metro', icon: 'train', fare: '₹30 - ₹60', time: '15 - 40 mins', color: '#1F4E78', providers: ['Delhi Metro (DMRC)', 'Rapid Metro'] },
    taxi: { name: 'Taxi / Cab', icon: 'local_taxi', fare: '₹150 - ₹400', time: '20 - 50 mins', color: '#F39C12', providers: ['Ola', 'Uber', 'BluSmart'] },
    auto: { name: 'Auto Rickshaw', icon: 'electric_rickshaw', fare: '₹50 - ₹150', time: '15 - 35 mins', color: '#27AE60', providers: ['Ola Auto', 'Uber Auto', 'Rapido'] },
    bus: { name: 'Bus', icon: 'directions_bus', fare: '₹10 - ₹30', time: '25 - 60 mins', color: '#E74C3C', providers: ['DTC', 'Cluster Bus', 'DIMTS'] },
  };
  const info = modeData[mode] || modeData.metro;
  const [from, setFrom] = useState('Rajiv Chowk, Delhi');
  const [to, setTo] = useState('India Gate');

  return (
    <div className="fade-in">
      <div className="screen-header">
        <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('home')}>arrow_back</span>
        <h1 style={{ fontSize: '20px' }}>Book {info.name}</h1>
      </div>

      <div className="screen-content">
        <div style={{ background: 'var(--color-surface)', borderRadius: '16px', border: '1px solid var(--border-color)', padding: '20px', marginBottom: '24px', boxShadow: 'var(--shadow-card)' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#E74C3C', flexShrink: 0 }}></div>
            <input type="text" value={from} onChange={e => setFrom(e.target.value)} placeholder="Enter pickup point" style={{ flex: 1, border: 'none', borderBottom: '1px solid var(--border-color)', padding: '8px 0', fontSize: '15px', fontWeight: '600', background: 'transparent', color: 'var(--text-main)', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--color-primary)', flexShrink: 0 }}></div>
            <input type="text" value={to} onChange={e => setTo(e.target.value)} placeholder="Enter drop-off point" style={{ flex: 1, border: 'none', borderBottom: '1px solid var(--border-color)', padding: '8px 0', fontSize: '15px', fontWeight: '600', background: 'transparent', color: 'var(--text-main)', outline: 'none' }} />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: `${info.color}10`, borderRadius: '16px', padding: '20px', marginBottom: '24px', border: `1px solid ${info.color}30` }}>
          <span className="material-symbols-outlined" style={{ fontSize: '48px', color: info.color }}>{info.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '700', fontSize: '18px', color: 'var(--text-main)' }}>{info.name}</div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
              <div><span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Estimated Fare</span><div style={{ fontWeight: '700', color: 'var(--text-main)' }}>{info.fare}</div></div>
              <div><span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Est. Time</span><div style={{ fontWeight: '700', color: 'var(--text-main)' }}>{info.time}</div></div>
            </div>
          </div>
        </div>

        <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '12px' }}>Available Providers</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          {info.providers.map((p, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'var(--color-surface)', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-card)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="material-symbols-outlined" style={{ color: info.color }}>{info.icon}</span>
                <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>{p}</span>
              </div>
              <span className="material-symbols-outlined" style={{ color: 'var(--text-secondary)' }}>chevron_right</span>
            </div>
          ))}
        </div>

        <button className="btn-primary" style={{ marginBottom: '32px' }} onClick={() => navigate('checkout')}>Book Now</button>
      </div>
    </div>
  );
}

function ScreenEntryPass({ navigate }) {
  const monuments = [
    { name: 'India Gate', location: 'Rajpath, New Delhi', price: 0, img: 'fort' },
    { name: 'National Museum', location: 'Janpath, New Delhi', price: 20, img: 'account_balance' },
    { name: 'Lodhi Gardens', location: 'Lodhi Road, Delhi', price: 0, img: 'park' },
    { name: 'Qutub Minar', location: 'Mehrauli, New Delhi', price: 35, img: 'mosque' },
    { name: 'Red Fort', location: 'Chandni Chowk, Delhi', price: 50, img: 'castle' },
    { name: 'War Memorial', location: 'India Gate, Delhi', price: 0, img: 'museum' },
    { name: 'Art Gallery', location: 'Jaipur House, Delhi', price: 50, img: 'palette' },
    { name: 'Humayun\'s Tomb', location: 'Nizamuddin, New Delhi', price: 40, img: 'temple_hindu' },
    { name: 'Lotus Temple', location: 'Bahapur, New Delhi', price: 0, img: 'temple_buddhist' },
  ];
  const timeSlots = ['9:00 AM', '10:30 AM', '12:00 PM', '2:00 PM', '4:00 PM'];
  const foodItems = [
    { name: 'Veg Thali Combo', price: 199, icon: 'lunch_dining' },
    { name: 'Sandwich + Cold Coffee', price: 149, icon: 'bakery_dining' },
    { name: 'Biryani Box', price: 249, icon: 'rice_bowl' },
    { name: 'Snacks & Beverages', price: 99, icon: 'local_cafe' },
  ];

  const [selected, setSelected] = useState(null);
  const [time, setTime] = useState(null);
  const [persons, setPersons] = useState(1);
  const [transport, setTransport] = useState(null);
  const [showFood, setShowFood] = useState(false);
  const [selectedFood, setSelectedFood] = useState([]);
  const [deliverTo, setDeliverTo] = useState('At Monument Gate');

  const toggleFood = (idx) => {
    setSelectedFood(prev => prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]);
  };

  const totalFoodCost = selectedFood.reduce((s, i) => s + foodItems[i].price, 0);
  const monumentCost = selected !== null ? monuments[selected].price * persons : 0;

  return (
    <div className="fade-in">
      <div className="screen-header">
        <span className="material-symbols-outlined" style={{ cursor: 'pointer' }} onClick={() => navigate('home')}>arrow_back</span>
        <h1 style={{ fontSize: '20px' }}>Entry Pass</h1>
      </div>

      <div className="screen-content" style={{ paddingBottom: '32px' }}>
        <h3 style={{ fontWeight: '700', fontSize: '16px', color: 'var(--text-main)', marginBottom: '12px' }}>Select Monument</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          {monuments.map((m, i) => (
            <div key={i} onClick={() => setSelected(i)} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', background: 'var(--color-surface)', borderRadius: '12px', border: selected === i ? '2px solid var(--color-primary)' : '1px solid var(--border-color)', cursor: 'pointer', boxShadow: selected === i ? 'var(--shadow-hover)' : 'var(--shadow-card)', transition: 'all 0.2s' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '32px', color: selected === i ? 'var(--color-primary)' : 'var(--color-gold)' }}>{m.img}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '700', color: 'var(--text-main)' }}>{m.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{m.location}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: '700', color: 'var(--text-main)' }}>{m.price === 0 ? 'Free' : `₹${m.price}`}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>per person</div>
              </div>
            </div>
          ))}
        </div>

        {selected !== null && (
          <>
            <h3 style={{ fontWeight: '700', fontSize: '16px', color: 'var(--text-main)', marginBottom: '12px' }}>Select Time Slot</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
              {timeSlots.map((t, i) => (
                <div key={i} onClick={() => setTime(i)} style={{ padding: '10px 16px', borderRadius: '8px', background: time === i ? 'var(--color-primary)' : 'var(--color-surface)', color: time === i ? 'white' : 'var(--text-main)', border: '1px solid var(--border-color)', cursor: 'pointer', fontWeight: '600', fontSize: '13px', transition: 'all 0.2s' }}>{t}</div>
              ))}
            </div>

            <h3 style={{ fontWeight: '700', fontSize: '16px', color: 'var(--text-main)', marginBottom: '12px' }}>Number of Persons</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <button onClick={() => setPersons(Math.max(1, persons - 1))} style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid var(--border-color)', background: 'var(--color-surface)', fontSize: '20px', cursor: 'pointer', color: 'var(--text-main)' }}>−</button>
              <span style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', minWidth: '30px', textAlign: 'center' }}>{persons}</span>
              <button onClick={() => setPersons(persons + 1)} style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid var(--border-color)', background: 'var(--color-surface)', fontSize: '20px', cursor: 'pointer', color: 'var(--text-main)' }}>+</button>
            </div>

            <h3 style={{ fontWeight: '700', fontSize: '16px', color: 'var(--text-main)', marginBottom: '12px' }}>How will you reach there?</h3>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <div onClick={() => { setTransport('ai'); navigate('planner'); }} style={{ flex: 1, padding: '16px', background: transport === 'ai' ? 'rgba(2,128,144,0.1)' : 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', textAlign: 'center', cursor: 'pointer' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '28px', color: 'var(--color-primary)', display: 'block', marginBottom: '8px' }}>auto_awesome</span>
                <div style={{ fontWeight: '700', fontSize: '13px', color: 'var(--text-main)' }}>AI Suggested</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>Multi-modal route</div>
              </div>
              <div onClick={() => { setTransport('self'); navigate('planner'); }} style={{ flex: 1, padding: '16px', background: transport === 'self' ? 'rgba(2,128,144,0.1)' : 'var(--color-surface)', border: '1px solid var(--border-color)', borderRadius: '12px', textAlign: 'center', cursor: 'pointer' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '28px', color: 'var(--color-primary)', display: 'block', marginBottom: '8px' }}>tune</span>
                <div style={{ fontWeight: '700', fontSize: '13px', color: 'var(--text-main)' }}>Self Configure</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>Choose your mode</div>
              </div>
            </div>

            <div onClick={() => setShowFood(!showFood)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'linear-gradient(135deg, #FF6B35, #FF9800)', borderRadius: '12px', cursor: 'pointer', marginBottom: showFood ? '16px' : '24px', color: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>restaurant</span>
                <div>
                  <div style={{ fontWeight: '700' }}>Add Food & Beverages</div>
                  <div style={{ fontSize: '12px', opacity: 0.9 }}>Pre-order meals for your visit</div>
                </div>
              </div>
              <span className="material-symbols-outlined">{showFood ? 'expand_less' : 'expand_more'}</span>
            </div>

            {showFood && (
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                  {foodItems.map((f, i) => (
                    <div key={i} onClick={() => toggleFood(i)} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '14px', background: 'var(--color-surface)', borderRadius: '12px', border: selectedFood.includes(i) ? '2px solid #FF9800' : '1px solid var(--border-color)', cursor: 'pointer', transition: 'all 0.2s' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '6px', border: selectedFood.includes(i) ? 'none' : '2px solid var(--text-secondary)', background: selectedFood.includes(i) ? '#FF9800' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {selectedFood.includes(i) && <span className="material-symbols-outlined" style={{ fontSize: '16px', color: 'white' }}>check</span>}
                      </div>
                      <span className="material-symbols-outlined" style={{ color: '#FF9800' }}>{f.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>{f.name}</div>
                      </div>
                      <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>₹{f.price}</span>
                    </div>
                  ))}
                </div>
                {selectedFood.length > 0 && (
                  <div style={{ padding: '16px', background: 'var(--color-surface)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontWeight: '700', fontSize: '13px', color: 'var(--text-main)', marginBottom: '8px' }}>Deliver food to:</div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {['At Monument Gate', 'Nearby Food Court', 'Inside Premises'].map((loc, i) => (
                        <div key={i} onClick={() => setDeliverTo(loc)} style={{ padding: '8px 14px', borderRadius: '8px', background: deliverTo === loc ? 'var(--color-primary)' : 'var(--color-bg)', color: deliverTo === loc ? 'white' : 'var(--text-main)', border: '1px solid var(--border-color)', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>{loc}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div style={{ padding: '16px', background: 'var(--color-surface)', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Entry ({persons} person{persons > 1 ? 's' : ''})</span>
                <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>₹{monumentCost}</span>
              </div>
              {selectedFood.length > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Food ({selectedFood.length} items)</span>
                  <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>₹{totalFoodCost}</span>
                </div>
              )}
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>Total</span>
                <span style={{ fontWeight: '700', fontSize: '18px', color: 'var(--color-primary)' }}>₹{monumentCost + totalFoodCost}</span>
              </div>
            </div>

            <button className="btn-primary" onClick={() => navigate('checkout')}>Book Entry Pass</button>
          </>
        )}
      </div>
    </div>
  );
}
