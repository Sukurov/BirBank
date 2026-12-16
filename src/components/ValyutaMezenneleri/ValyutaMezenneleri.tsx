
import { useState } from "react";
import "./ValyutaMezenneleri.css";

type Currency = {
  code: string;
  name: string;
  image: string;
  central: string;
  cash: string;
  cashless: string;
};

type Service = {
  title: string;
  description: string;
  image: string;
  link: string;
};

const buyCurrencies: Currency[] = [
  {
    code: "USD",
    name: "USD",
    image: "https://birbank.az/file/usd_3b70aee56d.svg",
    central: "1.7000",
    cash: "1.6950",
    cashless: "1.6960",
  },
  {
    code: "EUR",
    name: "EUR",
    image: "https://birbank.az/file/eur_749f7bb080.svg",
    central: "1.8315",
    cash: "1.8050",
    cashless: "1.7870",
  },
  {
    code: "GBP",
    name: "GBP",
    image: "https://birbank.az/file/gbp_446c241805.svg",
    central: "2.1939",
    cash: "2.1490",
    cashless: "2.1490",
  },
  {
    code: "RUB",
    name: "100 RUB",
    image: "https://birbank.az/file/rub_81c69ee007.svg",
    central: "2.0635",
    cash: "1.4300",
    cashless: "1.6500",
  },
];

const sellCurrencies: Currency[] = [
  {
    code: "USD",
    name: "USD",
    image: "https://birbank.az/file/usd_3b70aee56d.svg",
    central: "1.7000",
    cash: "1.7020",
    cashless: "1.7200",
  },
  {
    code: "EUR",
    name: "EUR",
    image: "https://birbank.az/file/eur_749f7bb080.svg",
    central: "1.8315",
    cash: "1.8570",
    cashless: "1.9220",
  },
  {
    code: "GBP",
    name: "GBP",
    image: "https://birbank.az/file/gbp_446c241805.svg",
    central: "2.1939",
    cash: "2.2190",
    cashless: "2.2540",
  },
  {
    code: "RUB",
    name: "100 RUB",
    image: "https://birbank.az/file/rub_81c69ee007.svg",
    central: "2.0635",
    cash: "2.0640",
    cashless: "2.4200",
  },
];

const services: Service[] = [
  {
    title: "Xidmət şəbəkəsi",
    description: "Sənə ən yaxın filial və bankomatı tap",
    image:
      "https://birbank.az/file/service_network_d79e752cee_c2ec434a57.webp",
    link: "https://birbank.az/xidmet-sebekesi",
  },
  {
    title: "Necə etməli",
    description:
      "Məhsul və xidmətlərimizdən daha rahat istifadə üçün təlimatlar burada",
    image:
      "https://birbank.az/file/how_to_313efa7618_5098741f02.webp",
    link: "https://birbank.az/how-to",
  },
  {
    title: "Tez-tez verilən suallar",
    description:
      "Ən çox verilən sualların cavablarını sənin üçün bir araya gətirdik",
    image:
      "https://birbank.az/file/faq_d65e355c7e_653e8b9cfa.webp",
    link: "https://birbank.az/faq",
  },
];

function ValyutaMezenneleri() {
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");

  const currencies =
    activeTab === "buy" ? buyCurrencies : sellCurrencies;

  return (
    <div className="valyuta_main">
      <div className="valyuta">
        <span className="services-title">Xidmətlər</span>

        <div className="valyuta-later-child">
          <div className="alis_satis_main">
            <h2>Valyuta məzənnələri</h2>

            <div className="alis-satis-buttons">
              <button
                className={activeTab === "buy" ? "active" : ""}
                onClick={() => setActiveTab("buy")}
              >
                Alış
              </button>

              <button
                className={activeTab === "sell" ? "active" : ""}
                onClick={() => setActiveTab("sell")}
              >
                Satış
              </button>
            </div>
          </div>

          <div className="currency-table">
            <table>
              <thead>
                <tr>
                  <th>Valyuta</th>
                  <th>Mərkəzi bank</th>
                  <th>Nağd</th>
                  <th>Nağdsız</th>
                </tr>
              </thead>

              <tbody>
                {currencies.map((currency) => (
                  <tr key={currency.code}>
                    <td>
                      <div className="currency-name">
                        <img src={currency.image} alt={currency.code} />
                        <span>{currency.name}</span>
                      </div>
                    </td>

                    <td>{currency.central}</td>
                    <td>{currency.cash}</td>
                    <td>{currency.cashless}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="currency-bottom">
            <span>
              Kurslar bu tarixə təyin edilmişdir: 11-12-2026
            </span>

            <a href="https://birbank.az/currency-rates">
              Bütün məzənnələr
              <img
                src="https://birbank.az/file/arrow_right_red_45cf2d45c7.svg"
                alt=""
              />
            </a>
          </div>
        </div>

        <div className="service-cards">
          {services.map((service) => (
            <a
              href={service.link}
              className="service-card"
              key={service.title}
            >
              <div className="service-card-text">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <img
                src={service.image}
                alt={service.title}
                className="service-image"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ValyutaMezenneleri;
