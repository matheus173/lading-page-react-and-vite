import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "bootstrap-icons/font/bootstrap-icons.css";
import banner from "./assets/rocket.jpg"
import './App.css'

function App() {
  return (
    <div>
      <header>
        <div className='div-header'>
        <div className='div-logo'>
          <h1 className='Logo'>Tier</h1>
        </div>

        <nav className='top-navgation'>
          <ul>
            <li><a href="#">What We do</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Podcast</a></li>
            <li><a href="#">Carers</a></li>
            <li><a href="#"><span className='featured-option'>Work with us</span></a></li>
          </ul>
        </nav>
        </div>
      </header>
      <main>
        <div className='div-left'>
          <div className="text-principal">
            <h2>UNLOCK YOUR BUSINESS PONTENTIAL WITH FACEBOOK & INSTAGRAM ADVERTISING</h2>
          </div>
          <div className="subtittle-left">
            <h3>Facebook premier level partner Agency</h3>
          </div>
          <div className="button-left">
            <button>Work with us</button>
          </div>
        </div>
        <div className="div-right">
          <img src={banner} alt="banner do sistema" />
        </div>
      </main>
      <footer>
        <div className="Social">

          <div className="facebook">
            <div className="facebook--icon">
              <i class="bi bi-facebook"></i>
              <p>Marketing Partner</p>
            </div>
            <div className="facebook--subtittle">
              <p>Facebook premier level Agency Partner</p>
            </div>
          </div>

          <div className="google">
            <div className="google--icon">
              <i class="bi bi-google"></i>
            </div>
            <div className="google--subtittle">
              <p>Google Endorsed Marketing patner</p>
            </div>
          </div>

          <div className="whatsapp">
            <div className="whatsapp--icon">
              <i class="bi bi-whatsapp"></i>
            </div>
            <div className="whatsapp--subtittle">
              <p>Forbes agency councll member</p>
            </div>
          </div>

          <div className="linkedin">
            <div className="linkedin--icon">
              <i class="bi bi-linkedin"></i>
            </div>
            <div className="linkedin--subtittle">
              <p>inc. 5000 fastest growng company</p>
            </div>
          </div>

          <div className="rocket">
            <div className="rocket--icon">
              <i class="bi bi-rocket-fill"></i>
            </div>
            <div className="rocket--subtittle">
              <p>in annual digital ad spend</p>
            </div>
          </div>

          <div className="instagram">
            <div className="instagram--icon">
              <i class="bi bi-instagram"></i>
            </div>
            <div className="instagram--subtittle">
              <p>Years of facebook advertising experience</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

