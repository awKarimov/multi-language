import React from "react";
import { useTranslation } from "react-i18next";
import css from "./Advertisement.module.css";

const Advertisement = () => {
  const { t } = useTranslation();

  return (
    <section className={css["advertisement-section"]}>
      <div className={css.container}>
        <div className={css.info}>
          <h2 className={css["info-title"]}>{t("advertisement.title")}</h2>
          <p className={css["info-text"]}>{t("advertisement.text")}</p>
        </div>

        <div className={css.advertisement}>
          <div className={`${css.dominance} ${css.first}`}>
            <div className={css.circle}>
              <img
                src="/chart.svg"
                alt="brand recognition"
                className={css["statistics-img"]}
              />
            </div>
            <h3 className="statistics-title">
              {t("advertisement.cards.brand.title")}
            </h3>
            <p className="statistics-text">
              {t("advertisement.cards.brand.text")}
            </p>
          </div>

          <div className={`${css.dominance} ${css.second}`}>
            <div className={css.circle}>
              <img
                src="/combined-shape.svg"
                alt="detailed records"
                className={css["statistics-img"]}
              />
            </div>
            <h3 className="statistics-title">
              {t("advertisement.cards.records.title")}
            </h3>
            <p className="statistics-text">
              {t("advertisement.cards.records.text")}
            </p>
          </div>

          <div className={`${css.dominance} ${css.third}`}>
            <div className={css.circle}>
              <img
                src="/pens.svg"
                alt="fully customizable"
                className={css["statistics-img"]}
              />
            </div>
            <h3 className={css["statistics-title"]}>
              {t("advertisement.cards.customizable.title")}
            </h3>
            <p className="statistics-text">
              {t("advertisement.cards.customizable.text")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advertisement;
