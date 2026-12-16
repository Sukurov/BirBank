// import React from 'react'
import "./Footer.css";
import { FaFacebook, FaInstagram, FaYoutube, FaLinkedin, FaTiktok } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer-main">
      <div className="footer-main-2">
        <div className="footer-logo">
          <img src="https://birbank.az/file/new_logo_5fe2b40e30.svg" alt="" />
        </div>
        <nav>
          <ul>
            <li>
              <a href="">Kartlar</a>
            </li>
            <li>
              <a href="">Partnyorlar</a>
            </li>
            <li>
              <a href="">Partnyorlar</a>
            </li>
            <li>
              <a href="">Avtomobil lizinqi</a>
            </li>
            <li>
              <a href="">Sığortalar</a>
            </li>
            <li>
              <a href="">Haqqımızda</a>
            </li>
            <li>
              <a href="">Xəbərlər</a>
            </li>
            <li>
              <a href="">Tariflər</a>
            </li>
            <li>
              <a href="">FAQ</a>
            </li>
            <li>
              <a href="">Ninja</a>
            </li>
            <li>
              <a href="">Birbank tətbiqi</a>
            </li>
            <li>
              <a href="">Ekosistem</a>
            </li>
            <li>
              <a href="">Bloqlar</a>
            </li>
            <li>
              <a href="">Kapital Bank Hesabatları</a>
            </li>
            <li>
              <a href="">Təklif və şikayətlər</a>
            </li>
          </ul>
        </nav>

        <div className="mobile-download">
          <div className="app-store">
            <div className="app-store-black-div">
              <img
                src="https://birbank.az/file/app_store_b14b046bdf.svg"
                alt=""
              />
              <div className="app-store-black-div-txt">
                <span>App Store</span>
                <span>mobil tətbiqi yüklə</span>
              </div>
            </div>
            <div className="app-store-black-div">
              <img
                src="https://birbank.az/file/google_play_79d98b6f9f.svg"
                alt=""
              />
              <div className="app-store-black-div-txt">
                <span>Google Play</span>
                <span>mobil tətbiqi yüklə</span>
              </div>
            </div>
          </div>
          <div className="qr-scane">
            <img
              src="https://birbank.az/file/footer_qr_433f402218.png"
              alt=""
            />
          </div>
        </div>
        <div className="footer-end">
          <p>© 2026 «Kapital Bank» ASC. Bütün hüquqlar qorunur.</p>
          <div className="footer-end-rigth">
            <a href="">Məxfilik sənədi</a>

            <a href="">
              <img
                src="https://birbank.az/file/call_fill_9596153726.svg"
                alt=""
              />
              196
            </a>
            <img src="https://birbank.az/file/Bot_24b1f82f9f.png" alt="" />
            <FaFacebook className="footer-icon" />
            <FaInstagram className="footer-icon" />
            <FaYoutube className="footer-icon" />
            <FaLinkedin className="footer-icon" />
            <FaTiktok className="footer-icon" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
