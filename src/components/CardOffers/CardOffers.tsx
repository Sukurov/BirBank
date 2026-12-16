
import "./CardOffers.css";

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
            <img
              src="/src/assets/img/arrow_right_black_icon.svg"
              alt=""
            />
          </a>
        </div>

        <div className="card-img">
          <img src="/src/assets/img/birbank_cards_all.webp" alt="" />
        </div>
      </div>
    </div>
  );
}

export default CardOffers;
