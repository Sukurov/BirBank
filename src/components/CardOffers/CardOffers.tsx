import "./CardOffers.css";
import arrowRightIcon from "../../assets/img/arrow_right_black_icon.svg";
import birbankCardsAll from "../../assets/img/birbank_cards_all.webp";

function CardOffers() {
  return (
    <div className="card-offers-main">
      <div className="card-offers">
        <div className="card-text">
          <span>
            Birbank kartları ilə xüsusi təklif və imkanlardan yararlan
          </span>

          <p>
            Visa və MasterCard® beynəlxalq ödəniş sistemlərini dəstəkləyən
            kartlarla dünyanın istənilən yerində ödənişlər etmək imkanına
            sahib ol.
          </p>

          <a href="">
            Daha ətraflı
            <img src={arrowRightIcon} alt="" />
          </a>
        </div>

        <div className="card-img">
          <img src={birbankCardsAll} alt="" />
        </div>
      </div>
    </div>
  );
}

export default CardOffers;