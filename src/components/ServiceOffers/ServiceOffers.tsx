// import React from 'react'
import "./ServiceOffers.css";
function ServiceOffers() {
  return (
    <div className="ServiceOffers_main">
      <div className="ServiceOffers">
        <div className="ServiceOffers_Sol">
          <div className="Servicebox">
            <div className="Servicebox_txt">
              <span>Onlayn kredit</span>
              <p>Krediti banka gəlmədən və növbə gözləmədən əldə et</p>
              <a href="">
                Sifariş et{" "}
                <img src="/src/assets/img/arrow_right_red_icon.svg" alt="" />
              </a>
            </div>
            <div className="Servicebox_img">
              <img src="/src/assets/img/servicebox_img1.webp" alt="" />
            </div>
          </div>

          <div className="Servicebox">
            <div className="Servicebox_txt">
              <span>Depozit</span>
              <p>stər filialda, istərsə də onlayn depozit yerləşdir, qazancını çoxalt</p>
              <a href="">
                Sifariş et{" "}
                <img src="/src/assets/img/arrow_right_red_icon.svg" alt="" />
              </a>
            </div>
            <div className="Servicebox_img">
              <img src="/src/assets/img/servicebox_img2.webp" alt="" />
            </div>
          </div>
        </div>
        <div className="ServiceOffers_Sag">
            <div className="ServiceOffers_Sag_txt">
                <span>Kampaniyalar</span>
                <p>Sərfəli təklif və endirimlərimizi vaxt itirmədən dəyərləndir</p>
            </div>
            <div className="ServiceOffers_Sag_etrafli">
                <a href="">Daha ətraflı <img src="/src/assets/img/arrow_right_red_icon.svg" alt=""/></a>
            </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceOffers;
