import "./Navbar.css";
import { FaLocationDot } from "react-icons/fa6";
import BirBankLogo from "../../assets/img/BirBank_Logo.svg";
import { useState, useEffect } from "react";
import type { MouseEvent } from "react";

export default function Navbar() {
  const [isFixed, setIsFixed] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);

  useEffect(() => {
    function handleScroll() {
      setIsFixed(window.scrollY > 100);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function toggleMobileSubmenu(
    event: MouseEvent<HTMLAnchorElement>,
    menuName: string
  ) {
    if (window.innerWidth <= 1060) {
      event.preventDefault();

      setOpenMobileSubmenu((current) =>
        current === menuName ? null : menuName
      );
    }
  }

  return (
    <>
      <div className="navbar-wrapper">
        {/* Yuxarı navbar */}
        <div className="navbar-main">
          <ul>
            <li><a href="">Fiziki</a></li>
            <li><a href="">Biznes</a></li>
            <li><a href="">Invest</a></li>
            <li><a href="">Private</a></li>
          </ul>

          <div className="navbar-container">
            <span>
              'Birbank' brendi 'Kapital Bank' ASC-nin əmtəə nişanıdır.
            </span>

            <a href="" className="xidmet-button">
              <FaLocationDot className="location-icon" />
              Xidmət şəbəkəsi
            </a>

            <div className="language">
              <a href="">EN</a>
              <a href="">RU</a>
            </div>
          </div>
        </div>

        {/* Aşağı navbar */}
        <div
          className={`navbar-bottom-main ${
            isMenuOpen ? "mobile-menu-open" : ""
          }`}
        >
          <a href="">
            <img src={BirBankLogo} alt="Birbank Logo" />
          </a>

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => {
              setIsMenuOpen((current) => !current);
              setOpenMobileSubmenu(null);
            }}
            aria-label="Menyunu aç və ya bağla"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>

          <ul id="mobile-navigation">
            <li>
              <a href="#">Kartlar</a>
            </li>

            {/* Kreditlər */}
            <li
              className={`mega-menu-item ${
                openMobileSubmenu === "kreditler"
                  ? "mobile-submenu-open"
                  : ""
              }`}
            >
              <a
                href="#"
                onClick={(event) =>
                  toggleMobileSubmenu(event, "kreditler")
                }
                aria-expanded={openMobileSubmenu === "kreditler"}
              >
                Kreditlər
                <span className="mobile-arrow">⌄</span>
              </a>

              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-links">
                    <a href="#">Nağd pul krediti</a>
                    <a href="#">Mikro biznes krediti</a>
                    <a href="#">Əmanət təminatlı kredit</a>
                    <a href="#">Avans</a>
                    <a href="#">İpoteka</a>
                  </div>

                  <div className="mega-menu-image-txt">
                    <div className="mega-menu-txt">
                      <span className="mega-menu-title">
                        Nağd pul krediti
                      </span>

                      <span className="mega-menu-desc">
                        80000 AZN dək Nağd pul krediti
                      </span>

                      <button type="button">Sifariş et</button>
                    </div>

                    <img
                      src="/src/assets/img/money.png"
                      alt="Kreditlər"
                    />
                  </div>
                </div>
              </div>
            </li>

            {/* Əmanətlər */}
            <li
              className={`mega-menu-item ${
                openMobileSubmenu === "emanetler"
                  ? "mobile-submenu-open"
                  : ""
              }`}
            >
              <a
                href="#"
                onClick={(event) =>
                  toggleMobileSubmenu(event, "emanetler")
                }
                aria-expanded={openMobileSubmenu === "emanetler"}
              >
                Əmanətlər
                <span className="mobile-arrow">⌄</span>
              </a>

              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-links">
                    <a href="#">Depozit</a>
                    <a href="#">Yığım hesabı</a>
                    <a href="#">Müddətsiz depozit</a>
                    <a href="#">Depozit seyfləri</a>
                  </div>

                  <div className="mega-menu-image-txt">
                    <div className="mega-menu-txt">
                      <span className="mega-menu-title">
                        Depozit
                      </span>

                      <span className="mega-menu-desc">
                        Yüksək faizlər əldə etməklə yanaşı, siz müqavilənin
                        bitmə tarixinə 1 ay (30 təqvim günü) qalanadək
                        depozit məbləğini artıra bilərsiniz.
                      </span>

                      <button type="button">Sifariş et</button>
                    </div>

                    <img
                      src="/src/assets/img/deposite.png"
                      alt="Depozit"
                    />
                  </div>
                </div>
              </div>
            </li>

            <li><a href="#">İstiqraz</a></li>
            <li><a href="#">Pul köçürmələri</a></li>
            <li><a href="#">Partnyorlar</a></li>
            <li><a href="#">Kampaniyalar</a></li>
            <li><a href="#">Xəbərlər</a></li>
          </ul>
        </div>
      </div>

      {/* Mobil və planşetdə navbar üçün boşluq */}
      <div className="navbar-mobile-spacer"></div>

      {/* Scroll zamanı görünən desktop navbar */}
      {isFixed && (
        <div className="navbar-bottom-main navbar-bottom-fixed">
          <a href="">
            <img src={BirBankLogo} alt="Birbank Logo" />
          </a>

          <ul>
            <li><a href="#">Kartlar</a></li>

            <li className="mega-menu-item">
              <a href="#">Kreditlər</a>

              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-links">
                    <a href="#">Nağd pul krediti</a>
                    <a href="#">Mikro biznes krediti</a>
                    <a href="#">Əmanət təminatlı kredit</a>
                    <a href="#">Avans</a>
                    <a href="#">İpoteka</a>
                  </div>

                  <div className="mega-menu-image-txt">
                    <div className="mega-menu-txt">
                      <span className="mega-menu-title">
                        Nağd pul krediti
                      </span>

                      <span className="mega-menu-desc">
                        80000 AZN dək Nağd pul krediti
                      </span>

                      <button type="button">Sifariş et</button>
                    </div>

                    <img
                      src="/src/assets/img/money.png"
                      alt="Kreditlər"
                    />
                  </div>
                </div>
              </div>
            </li>

            <li className="mega-menu-item">
              <a href="#">Əmanətlər</a>

              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-links">
                    <a href="#">Depozit</a>
                    <a href="#">Yığım hesabı</a>
                    <a href="#">Müddətsiz depozit</a>
                    <a href="#">Depozit seyfləri</a>
                  </div>

                  <div className="mega-menu-image-txt">
                    <div className="mega-menu-txt">
                      <span className="mega-menu-title">
                        Depozit
                      </span>

                      <span className="mega-menu-desc">
                        Yüksək faizlər əldə etməklə yanaşı, siz müqavilənin
                        bitmə tarixinə 1 ay (30 təqvim günü) qalanadək
                        depozit məbləğini artıra bilərsiniz.
                      </span>

                      <button type="button">Sifariş et</button>
                    </div>

                    <img
                      src="/src/assets/img/deposite.png"
                      alt="Depozit"
                    />
                  </div>
                </div>
              </div>
            </li>

            <li><a href="#">İstiqraz</a></li>
            <li><a href="#">Pul köçürmələri</a></li>
            <li><a href="#">Partnyorlar</a></li>
            <li><a href="#">Kampaniyalar</a></li>
            <li><a href="#">Xəbərlər</a></li>
          </ul>
        </div>
      )}
    </>
  );
}