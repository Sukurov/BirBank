
import "./Mobile.css";

function Mobile() {
  return (
    <div className="mobile-main">
      <span>Yenilənmiş mobil tətbiqimiz hər zaman xidmətindədir.</span>

      <h6>iOS və Android əməliyyat sistemlərində mövcuddur.</h6>

      <div className="mobile-download">
        <div className="app-store">
          <div className="app-store-black-div">
            <img src="/src/assets/img/app-store.svg" alt="" />
            <div className="app-store-black-div-txt">
              <span>App Store</span>
              <span>mobil tətbiqi yüklə</span>
            </div>
          </div>

          <div className="app-store-black-div">
            <img src="/src/assets/img/google_play.svg" alt="" />
            <div className="app-store-black-div-txt">
              <span>Google Play</span>
              <span>mobil tətbiqi yüklə</span>
            </div>
          </div>
        </div>

        <div className="qr-scane">
          <img src="/src/assets/img/app_qr.webp" alt="" />
        </div>
      </div>

      <div className="mobile-birbank">
        <img src="/src/assets/img/mobile_birbank.webp" alt="" />
      </div>

      <div className="backgorund-img">
        <img src="/src/assets/img/mobile_img_backround.png" alt="" />
      </div>
    </div>
  );
}

export default Mobile;
