
import "./Mobile.css";

import AppStore from "../../assets/img/app-store.svg";
import GooglePlay from "../../assets/img/google_play.svg";
import AppQR from "../../assets/img/app_qr.webp";
import MobileBirbank from "../../assets/img/mobile_birbank.webp";
import MobileBackground from "../../assets/img/mobile_img_backround.png";

function Mobile() {
  return (
    <div className="mobile-main">
      <span>Yenilənmiş mobil tətbiqimiz hər zaman xidmətindədir.</span>

      <h6>iOS və Android əməliyyat sistemlərində mövcuddur.</h6>

      <div className="mobile-download">
        <div className="app-store">
          <div className="app-store-black-div">
            <img src={AppStore} alt="App Store" />
            <div className="app-store-black-div-txt">
              <span>App Store</span>
              <span>mobil tətbiqi yüklə</span>
            </div>
          </div>

          <div className="app-store-black-div">
            <img src={GooglePlay} alt="Google Play" />
            <div className="app-store-black-div-txt">
              <span>Google Play</span>
              <span>mobil tətbiqi yüklə</span>
            </div>
          </div>
        </div>

        <div className="qr-scane">
          <img src={AppQR} alt="QR kod" />
        </div>
      </div>

      <div className="mobile-birbank">
        <img src={MobileBirbank} alt="Birbank mobil tətbiqi" />
      </div>

      <div className="backgorund-img">
        <img src={MobileBackground} alt="" />
      </div>
    </div>
  );
}

export default Mobile;
