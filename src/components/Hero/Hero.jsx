import { useTranslation } from "react-i18next";
import css from "./Hero.module.css";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className={css.hero}>
      <div className={css.container}>
        <div className={css["hero-content"]}>
          <div>
            <h1 className={css["hero-title"]}>{t("hero.title")}</h1>
            <p className={css["hero-text"]}> {t("hero.text")}</p>
            <a href="#" className={css["blue-button"]}>
              {t("hero.button")}
            </a>
          </div>
          <img className={css["hero-img"]} src="./hero-img.svg" alt="hero" />
        </div>
      </div>
    </section>
  );
}
