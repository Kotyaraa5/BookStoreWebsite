import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

const Home = () => {
  const containerStyle = {
    display: 'flex',
    height: '100vh',
    width: '100%',
  };

  const mainContentStyle = {
    flex: 7,
    padding: '40px 80px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
  };

  const sidePanelStyle = {
    flex: 3,
    backgroundColor: '#5c4d43',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    padding: '40px',
  };

  const heroStyle = {
    maxWidth: '600px',
    marginTop: '100px',
  };

  const h1Style = {
    fontFamily: 'serif',
    fontSize: '72px',
    lineHeight: 0.9,
    textTransform: 'uppercase',
    marginBottom: '30px',
    fontWeight: 400,
  };

  const descriptionStyle = {
    color: '#6b665f',
    lineHeight: 1.6,
    marginBottom: '40px',
    maxWidth: '450px',
  };

  const btnBuyStyle = {
    display: 'inline-block',
    backgroundColor: '#5c4d43',
    color: '#dcd3c1',
    padding: '20px 50px',
    textDecoration: 'none',
    fontSize: '18px',
    boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
  };

  const bookImgStyle = {
    position: 'absolute',
    right: '-150px',
    top: '55%',
    transform: 'translateY(-50%)',
    zIndex: 5,
    width: '650px',
  };

  const decorBookStyle = {
    position: 'absolute',
    bottom: '-50px',
    left: '-50px',
    width: '250px',
    opacity: 0.7,
    filter: 'blur(2px)',
  };

  const scrollDownStyle = {
    position: 'absolute',
    bottom: '40px',
    right: '40px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  };

  const circleArrowStyle = {
    width: '40px',
    height: '40px',
    border: '1px solid rgba(255,255,255,0.5)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
  };

  const lineStyle = {
    height: '60px',
    width: '1px',
    background: 'rgba(255,255,255,0.3)',
  };

  return (
    <div style={containerStyle}>
      <main style={mainContentStyle}>
        <Header variant="light" />
        <section style={heroStyle}>
          <h1 style={h1Style}>ПОКУПАЙТЕ КНИГИ<br />ПО ЛУЧШИМ ЦЕНАМ</h1>
          <p style={descriptionStyle}>
            Исследуйте бесконечные миры знаний! Совершите покупку своего следующего любимого чтива прямо сейчас
          </p>
          <Link to="/shop" style={btnBuyStyle}>Купить сейчас</Link>
        </section>
        <img src="https://via.placeholder.com/200x200?text=Book+Blur" alt="" style={decorBookStyle} />
      </main>

      <aside style={sidePanelStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', color: 'white' }}>
          <Link to="/cart" style={{ color: 'white', textDecoration: 'none', fontSize: '14px' }}>Корзина</Link>
        </div>
        <img src="https://via.placeholder.com/600x400?text=Open+Book" alt="Книга" style={bookImgStyle} />
        <div style={scrollDownStyle}>
          <div style={lineStyle}></div>
          <div style={circleArrowStyle}>↓</div>
        </div>
      </aside>
    </div>
  );
};

export default Home;