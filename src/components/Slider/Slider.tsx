import { useState } from "react";
import "./Slider.css";
import {
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight,
} from "react-icons/fa6";

import starKart from "../../assets/img/star_kart.webp";
import moneyCalendar from "../../assets/img/money_calendar.webp";
import card3 from "../../assets/img/card3_img.webp";
import card4 from "../../assets/img/card4_img.webp";
import card5 from "../../assets/img/card5_img.webp";

interface Slide {
  title: string;
  description?: string;
  button: string;
  image: string;
}

const slides: Slide[] = [
  {
    title: "Sehrli Dekabr",
    description: "Birbank-da təklifləri kəşf elə",
    button: "Ətraflı",
    image: "https://birbank.az/file/Sehrli_Dekabr_480x304_1_d21c594957.png",
  },
  {
    title: "Birbank Taksit kartı ilə dekabrda əlavə 5% bonus!",
    description: "Yalnız saytımızda qeydiyyatdan keçdikdən sonra",
    button: "Ətraflı",
    image: "https://birbank.az/file/Sehrli_Dekabr_480x304_2_3e119e4fd4.png",
  },
  {
    title: "“Yığ və qazan” lotereyası",
    description:
      "Yığım hesabınla tapşırıqları tamamla, şanslar topla və pul mükafatlarından birini qazan!",
    button: "Ətraflı",
    image: "https://birbank.az/file/480x304_house_a69d39551c.png",
  },
  {
    title: "Nağd kreditinin ödəniş tarixini özün seç",
    description: "Ödəniş tarixini özünə uyğun müəyyən et",
    button: "Ətraflı",
    image: "https://birbank.az/file/slider_1_e8bc000a25.png",
  },
  {
    title: "Zəhməti sevgi ilə çəkdiyin üçün çox sağ ol",
    description: "",
    button: "Ətraflı",
    image: "https://birbank.az/file/updated2_d71e542b42.png",
  },
  {
    title: "Onlayn kredit 5%-dək daha sərfəli",
    description: "80 000 ₼-dək nağd pulu indi əldə et",
    button: "Kredit götür",
    image: "https://birbank.az/file/Birbank_e2e_480x304_8520fab27a.png",
  },
  {
    title: "Səyahət xərclərini millərinlə əvəz et",
    description: "Hotel və tur agentliklərində də millərinlə ödə",
    button: "Ətraflı",
    image: "https://birbank.az/file/Group_2087326021_2_fec961d77f.png",
  },
  {
    title: "Qafqazın ilk tam inteqrasiyalı rəqəmsal platforması",
    button: "Ətraflı",
    image: "https://birbank.az/file/Bir_pay0000_19_1_052deb3374.png",
  },
];

export default function Slider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  // Növbəti slayd
  function nextSlide() {
    setDirection("next");
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }

  // Əvvəlki slayd
  function prevSlide() {
    setDirection("prev");
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }

  const activeSlide = slides[activeIndex];

  return (
    <div className="slider-main">
      <div className="slider">

        {/* Əsas slider hissəsi */}
        <div className="slider-hero">
          <div
            key={activeIndex}
            className={`slider-content ${
              direction === "next" ? "slide-next" : "slide-prev"
            }`}
          >
            <div className="slider-text">
              <h1>{activeSlide.title}</h1>

              <p>{activeSlide.description}</p>

              <button className="details-btn" type="button">
                {activeSlide.button}
                <FaArrowRight />
              </button>
            </div>

            <div className="slider-image">
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
              />
            </div>
          </div>

          {/* Sol ox */}
          <button
            className="slider-arrow left-arrow"
            onClick={prevSlide}
            aria-label="Əvvəlki slayd"
            type="button"
          >
            <FaChevronLeft />
          </button>

          {/* Sağ ox */}
          <button
            className="slider-arrow right-arrow"
            onClick={nextSlide}
            aria-label="Növbəti slayd"
            type="button"
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Kartlar */}
        <div className="slider-cards">

          {/* Yuxarıda 2 card */}
          <div className="slider-cards-top">

            <div className="slider-card-child">
              <div className="slider-card-child-txt">
                <span>Birbank Star kartı</span>

                <p>
                  Üstünlüklərlə dolu bu kartla ürəyincə xərclə,
                  məbləği ay sonu geri qaytardıqda əlavə heç nə ödəmə.
                </p>
              </div>

              <div className="slider-card-child-img">
                <img src={starKart} alt="Star kartı" />
              </div>
            </div>

            <div className="slider-card-child">
              <div className="slider-card-child-txt">
                <span>Birbank Cashback kartı</span>

                <p>
                  Hər alış-verişində keşbek qazan, xərclədikcə
                  daha çox üstünlük əldə et.
                </p>
              </div>

              <div className="slider-card-child-img">
                <img src={moneyCalendar} alt="Cashback kartı" />
              </div>
            </div>

          </div>

          {/* Aşağıda 3 card */}
          <div className="slider-cards-bottom">

            <div className="slider-card-child">
              <div className="slider-card-child-txt">
                <span>İstiqraz</span>

                <p>
                  Yüksək gəlirli və etibarlı istiqrazlarımıza
                  yatırım etməklə daha çox gəlir qazana bilərsən.
                </p>
              </div>

              <div className="slider-card-child-img">
                <img
                  className="card-img3"
                  src={card3}
                  alt="Birbank istiqraz"
                />
              </div>
            </div>

            <div className="slider-card-child">
              <div className="slider-card-child-txt">
                <span>Depozit</span>

                <p>
                  Birbank tətbiqi ilə depozit yatır,
                  gəlirini yüksək faizlə artır.
                </p>
              </div>

              <div className="slider-card-child-img">
                <img
                  className="card-img3"
                  src={card4}
                  alt="Birbank depozit"
                />
              </div>
            </div>

            <div className="slider-card-child">
              <div className="slider-card-child-txt">
                <span>Birbank Kartı</span>

                <p>
                  Bu kart sənə bol-bol bonus,
                  ödənişlərinə rahatlıq gətirəcək.
                </p>
              </div>

              <div className="slider-card-child-img">
                <img
                  className="card-img3"
                  src={card5}
                  alt="Birbank kartı"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}