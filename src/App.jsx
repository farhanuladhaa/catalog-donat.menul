import React from 'react';
import './App.css';

function App() {
  // --- DATA MENU DONAT ---
  const donatBox3 = [
    { id: '3a', name: 'Gula', price: 'Rp 18.000', desc: 'Donat lembut dengan taburan gula halus yang bikin lumer di lidah.' },
    { id: '3b', name: 'Meses Coklat', price: 'Rp 21.000', desc: 'Coklat premium melimpah dengan meses crunchy yang manisnya pas.' },
    { id: '3c', name: 'Coklat Kacang', price: 'Rp 24.000', desc: 'Paduan coklat leleh dan taburan kacang yang bikin nagih.' },
    { id: '3d', name: 'Keju', price: 'Rp 24.000', desc: 'Donat yang fluffy dengan olesan krim dan topping keju cheddar yang gurih creamy.' },
    { id: '3e', name: 'Abon', price: 'Rp 30.000', desc: 'Taburan abon sapi spesial yang melimpah di atas donat kentang lembut.' },
    { id: '3f', name: 'Mix Topping', price: 'Menyesuaikan', desc: 'Bebas pilih varian rasa favoritmu dalam satu kemasan!' }
  ];

  const donatBox6 = [
    { id: '6a', name: 'Gula', price: 'Rp 33.000', desc: 'Donat lembut dengan taburan gula halus yang lumer di lidah.' },
    { id: '6b', name: 'Meses Coklat', price: 'Rp 39.000', desc: 'Coklat premium melimpah dengan meses crunchy yang manisnya pas.' },
    { id: '6c', name: 'Coklat Kacang', price: 'Rp 45.000', desc: 'Paduan coklat leleh dan taburan kacang yang bikin nagih.' },
    { id: '6d', name: 'Keju', price: 'Rp 45.000', desc: 'Donat yang fluffy dengan olesan krim dan topping keju cheddar yang gurih creamy.' },
    { id: '6e', name: 'Abon', price: 'Rp 57.000', desc: 'Taburan abon sapi spesial yang melimpah di atas donat kentang lembut.' },
    { id: '6f', name: 'Mix (3 Varian)', price: 'Chat Admin', desc: 'Bebas pilih 3 varian rasa favoritmu, pas buat sharing bareng teman.' }
  ];

  const donatHampers = [
    { id: 'h1', name: 'Hampers Gula', price: 'Rp 38.000', desc: 'Hadir dengan tampilan elegan, lengkap dengan Pita & Hangtag cantik.' },
    { id: 'h2', name: 'Hampers Meses Coklat', price: 'Rp 44.000', desc: 'Pilihan manis untuk hadiah spesial, lengkap dengan Pita & Hangtag.' },
    { id: 'h3', name: 'Hampers Coklat Kacang/Keju', price: 'Rp 50.000', desc: 'Kombinasi premium untuk hantaran, lengkap dengan Pita & Hangtag.' },
    { id: 'h4', name: 'Hampers Abon', price: 'Rp 62.000', desc: 'Hampers abon sapi melimpah untuk momen berkesan, lengkap dengan Pita & Hangtag.' }
  ];

  // --- DATA MENU MAKARONI & BOLEN ---
  const makaroni = [
    { id: 'm1', name: 'Pouch 150gram', price: 'Rp 23.000', desc: 'Cemilan gurih dalam kemasan pouch praktis.' },
    { id: 'm2', name: 'Kriwil Toples 1000ml', price: 'Rp 36.000', desc: 'Makaroni kriwil super renyah dalam toples besar higienis.' },
    { id: 'm3', name: 'Elbow Toples 1000ml', price: 'Rp 45.000', desc: 'Makaroni elbow klasik dengan bumbu rahasia yang bikin ketagihan.' },
    { id: 'm4', name: 'Kemasan 500g', price: 'Rp 75.000', desc: 'Porsi besar setengah kilo, puas buat stok nyemil.' },
    { id: 'm5', name: 'Kemasan 1kg', price: 'Rp 145.000', desc: 'Stok makaroni satu kilo untuk keluarga besar!' },
  ];

  const bolen = [
    { id: 'b1', name: 'Bolen Pisang Keju', price: 'Rp 35.000', desc: '1 Box isi 8. Pisang manis berpadu keju gurih dalam pastry yang renyah.' }
  ];

  // --- SETUP WHATSAPP ---
  const waNumber = "6282140285603";
  const waMessage = encodeURIComponent("Halo Donat Menul Ponorogo! Saya mau pesan: \n\n");
  const waLink = `https://wa.me/${waNumber}?text=${waMessage}`;

  return (
    <div className="app-container">
      {/* --- Navbar --- */}
      <nav className="navbar">
        <div className="nav-brand">Donat Menul Ponorogo 👩🏻‍🍳</div>
        <div className="nav-links">
          <a href="#home">Beranda</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Kontak</a>
        </div>
      </nav>

      {/* --- Hero Banner --- */}
      <header id="home" className="hero-section">
        <div className="hero-content">
          <div className="badge-po">✨ Fresh Made By Order (Min. H-1)</div>
          <h1 className="hero-title-main">Donat Menul Ponorogo</h1>
          <h2 className="hero-subtitle">Satu Gigitan Nggak Akan Pernah Cukup. 🤫</h2>
          <p className="tagline-desc">
            Bukan cuma jualan Donat Kentang Premium aja, tapi kami juga punya Makaroni Keju, dan Bolen Pisang paling <i>menul</i> buat nemenin hari mu!
          </p>
          <a href={waLink} target="_blank" rel="noreferrer" className="cta-button wa-btn">
            📱 Pesan Sekarang
          </a>
        </div>
      </header>

      {/* --- Bagian Pricelist/Menu --- */}
      <main id="menu" className="menu-section">
        <div className="section-title">
          <h2>Pricelist Kami</h2>
          <div className="title-underline"></div>
        </div>
        
        {/* --- DONAT KENTANG --- */}
        <div className="category-header">
          <h3>🍩 Donat Kentang - Box isi 3 🍩</h3>
        </div>
        <div className="menu-grid">
          {donatBox3.map((item) => (
            <div className="menu-card" key={item.id}>
              <div className="card-content">
                <h3>{item.name}</h3>
                <p className="detail">{item.desc}</p>
                <div className="card-footer">
                  <span className="price">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="category-header">
          <h3>🍩 Donat Kentang - Box isi 6 🍩</h3>
        </div>
        <div className="menu-grid">
          {donatBox6.map((item) => (
            <div className="menu-card" key={item.id}>
              <div className="card-content">
                <h3>{item.name}</h3>
                <p className="detail">{item.desc}</p>
                <div className="card-footer">
                  <span className="price">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="category-header">
          <h3>🎁 Paket Hampers Donat 🎁</h3>
          <p className="category-note">*Sudah termasuk hiasan Pita & Hangtag cantik untuk orang tersayang</p>
        </div>
        <div className="menu-grid">
          {donatHampers.map((item) => (
            <div className="menu-card hampers-card" key={item.id}>
              <div className="card-content">
                <h3>{item.name}</h3>
                <p className="detail">{item.desc}</p>
                <div className="card-footer">
                  <span className="price">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- MAKARONI --- */}
        <div className="category-header">
          <h3>🧀 Makaroni Keju Premium 🧀</h3>
        </div>
        <div className="menu-grid">
          {makaroni.map((item) => (
            <div className="menu-card" key={item.id}>
              <div className="card-content">
                <h3>{item.name}</h3>
                <p className="detail">{item.desc}</p>
                <div className="card-footer">
                  <span className="price">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- BOLEN --- */}
        <div className="category-header">
          <h3>🍌 Bolen Pisang Keju 🍌</h3>
        </div>
        <div className="menu-grid">
          {bolen.map((item) => (
            <div className="menu-card" key={item.id}>
              <div className="card-content">
                <h3>{item.name}</h3>
                <p className="detail">{item.desc}</p>
                <div className="card-footer">
                  <span className="price">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- Footer & Kontak --- */}
      <footer id="contact" className="contact-section">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Donat Menul Ponorogo</h3>
            <p>Bikin harimu makin manis.</p>
          </div>
          <div className="footer-info">
            <h4>Hubungi Kami</h4>
            <p>📞 WA: 0821-4028-5603</p>
            <p>📸 Instagram: <a href="https://instagram.com/donat.menul" target="_blank" rel="noreferrer" style={{color: '#f4b41a', textDecoration: 'none', fontWeight: 'bold'}}>@donat.menul</a></p>
            <p>📍 Lokasi: Ponorogo</p>
            <p>ℹ️ Info Pemesanan: Min. H-1 (Sistem PO)</p>
            <br />
            <a href={waLink} target="_blank" rel="noreferrer" className="cta-button wa-btn-small">
              Chat WhatsApp Admin
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Donat Menul Ponorogo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;