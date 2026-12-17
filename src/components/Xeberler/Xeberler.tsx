import "./Xeberler.css";
import arrowRightRedIcon from "../../assets/img/arrow_right_red_icon.svg";
import birbankBiznesKartiImg from "../../assets/img/Birbank_Biznes_karti_sifarisi_new.png";
import sehrliDekabrImg from "../../assets/img/Sehrli_dekabr_new.png";
import nagdKreditTarixiImg from "../../assets/img/Nagd_kredit_tarixi_new.png";

function Xeberler() {
  return (
    <div className="news-main">
      <div className="new">
        <div className="new-top">
          <span>Xəbərlər</span>
          <a href="">
            Bütün xəbərlər
            <img src={arrowRightRedIcon} alt="" />
          </a>
        </div>

        <div className="new-later-child">
          <div className="news-card">
            <div className="news-card-img">
              <img src={birbankBiznesKartiImg} alt="Xəbər" />
            </div>
            <div className="news-card-text">
              <span>Birbank Biznes kredit kartı artıq Birbank tətbiqində </span>
              <p>2026-12-14</p>
            </div>
          </div>

          <div className="news-card">
            <div className="news-card-img">
              <img src={sehrliDekabrImg} alt="Xəbər" />
            </div>
            <div className="news-card-text">
              <span>“Sehrli Dekabr”da Böl-ödə ilə 6 ayadək komissiyasız ödəniş imkanı</span>
              <p>2026-12-14</p>
            </div>
          </div>

          <div className="news-card">
            <div className="news-card-img">
              <img src={nagdKreditTarixiImg} alt="Xəbər" />
            </div>
            <div className="news-card-text">
              <span>Kredit ödənişinin tarixini özünüzə uyğun seçin – yeni imkan Birbank-da</span>
              <p>2026-12-11</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Xeberler;
