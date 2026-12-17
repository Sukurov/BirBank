import { useState } from "react";
import "./LoanCalculator.css";
import hesablaIcon from "../../assets/img/hesabla-icon.svg";
import infoIcon from "../../assets/img/info_icon.svg";

export default function LoanCalculator() {
  const [amount, setAmount] = useState(5000);
  const [interest, setInterest] = useState(18);
  const [months, setMonths] = useState(36);

  const monthlyRate = interest / 1200;

  const monthlyPayment =
    monthlyRate === 0
      ? amount / months
      : (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

  const sliders = [
    {
      label: "Kredit məbləği",
      value: amount,
      min: 300,
      max: 80000,
      step: 100,
      unit: "₼",
      minText: "300 ₼",
      maxText: "80 000 ₼",
      setValue: setAmount,
    },
    {
      label: "İllik faiz dərəcəsi",
      value: interest,
      min: 1,
      max: 38,
      step: 1,
      unit: "%",
      minText: "1%",
      maxText: "38%",
      setValue: setInterest,
    },
    {
      label: "Kredit müddəti",
      value: months,
      min: 1,
      max: 59,
      step: 1,
      unit: "ay",
      minText: "1 ay",
      maxText: "59 ay",
      setValue: setMonths,
    },
  ];

  return (
    <div className="main-calc">
      <div className="calc-top">
        <span>Faydasını hesabla</span>

        <div className="kredit-sellect">
          <button className="active">Nağd kredit</button>
          <button>Depozit</button>
        </div>
      </div>

      <div className="calc-grey-div">
        <div className="hesabla">
          <span className="calc-title">Nağd krediti hesabla</span>

          {sliders.map((slider, index) => {
            const progress =
              ((slider.value - slider.min) / (slider.max - slider.min)) * 100;

            return (
              <div className="calc-input-group" key={index}>
                <div className="calc-label">
                  <label>{slider.label}</label>
                  <strong>
                    {slider.value.toLocaleString("az-AZ")} {slider.unit}
                  </strong>
                </div>

                <input
                  className="calc-range"
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={slider.value}
                  onChange={(e) => slider.setValue(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #ec3342 ${progress}%, #dcdde3 0%)`,
                  }}
                />

                <div className="range-limits">
                  <span>{slider.minText}</span>
                  <span>{slider.maxText}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hesabla-netice">
          <div className="hesabla-netice-top">
            <div className="hesabla-netice-img-div">
              <img src={hesablaIcon} alt="" />
            </div>

            <div className="hesabla-netice-top-txt">
              <span>
                {Number.isFinite(monthlyPayment)
                  ? monthlyPayment.toFixed(2)
                  : "0.00"}{" "}
                ₼
              </span>
              <span>Aylıq ödəniş</span>
            </div>
          </div>

          <div className="hesabla-netice-bottom">
            <div className="hesabla-netice-bottom-txt">
              <img src={infoIcon} alt="" />
              <span>
                Müştərilərimizə asanlıqla əldə edə biləcəkləri taksit kartı
                təklif edirik.
              </span>
            </div>

            <a href="https://birbank.az/kreditler">Sifariş et</a>
          </div>
        </div>
      </div>
    </div>
  );
}
