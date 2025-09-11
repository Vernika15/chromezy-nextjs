"use client";

import Image from "next/image";
import styles from "./Products.module.css";

export default function Products() {
  return (
    <section className={styles.root}>
      <div className={styles.bg}>
        <Image
          src="/images/p2-bg.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className={styles.bg1}>
        <Image
          src="/images/p1-texture-bg.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Right orb (parallax) */}
      <div className={styles.rightArt} aria-hidden="true">
        <Image
          src="/images/p2-sphere.svg"
          alt=""
          priority
          width={639}
          height={639}
          style={{ objectFit: "contain" }}
        />
      </div>

      {/* Foreground content */}
      <div className={styles.container}>
        <h2 className={styles.h2}>PRODUCT ENGINEERING</h2>
        <p className={styles.lead}>
          Discover the impact of bespoke digital solutions tailored precisely to
          your business&apos;s distinct requirements. Our experienced team of
          professionals ensures you receive outstanding results that
          consistently exceed your expectations.
        </p>

        {/* Cards grid placeholder – we’ll build these next */}
        <div className={styles.grid}>
          {/* MVP */}
          <article className={`${styles.card} ${styles.cardBlue}`}>
            <div className={styles.cardInner}>
              <div className={styles.kicker}>Our Services</div>

              <Image
                src="/images/product1.svg"
                alt=""
                width={149.28}
                height={177}
                priority
                style={{ objectFit: "contain" }}
                className={styles.pImages}
              />

              <h3 className={styles.title}>MVP</h3>
              <p className={styles.desc}>
                We specialize in custom MVP development, focusing on tailored
                prototyping services to meet diverse client needs and ensure
                rapid market launch.
              </p>
              <a className={styles.cta} href="#Contact">
                Talk to a Product Expert
              </a>
            </div>
          </article>

          {/* SaaS */}
          <article className={`${styles.card} ${styles.cardBerry}`}>
            <div className={styles.cardInner}>
              <div className={styles.kicker}>Our Services</div>

              <Image
                src="/images/product2.svg"
                alt=""
                width={149.28}
                height={177}
                priority
                style={{ objectFit: "contain" }}
                className={styles.pImages}
              />

              <h3 className={styles.title}>SaaS</h3>
              <p className={styles.desc}>
                Take your business to new heights with our all-inclusive SaaS
                development services, delivering seamless digital experiences
                that are platform-agnostic and tailored to your customers&apos;
                needs.
              </p>
              <a className={styles.cta} href="#Contact">
                Talk to a Product Expert
              </a>
            </div>
          </article>

          {/* AI */}
          <article className={`${styles.card} ${styles.cardMustard}`}>
            <div className={styles.cardInner}>
              <div className={styles.kicker}>Our Services</div>

              <Image
                src="/images/product3.svg"
                alt=""
                width={149.28}
                height={177}
                priority
                style={{ objectFit: "contain" }}
                className={styles.pImages}
              />

              <h3 className={styles.title}>AI</h3>
              <p className={styles.desc}>
                We develop tailored AI solutions, leveraging machine learning,
                NLP, and computer vision to automate, optimize, and enhance
                decision-making processes.
              </p>
              <a className={styles.cta} href="#Contact">
                Talk to a Product Expert
              </a>
            </div>
          </article>

          {/* Commerce */}
          <article className={`${styles.card} ${styles.cardGreen}`}>
            <div className={styles.cardInner}>
              <div className={styles.kicker}>Our Services</div>

              <Image
                src="/images/product4.svg"
                alt=""
                width={149.28}
                height={177}
                priority
                style={{ objectFit: "contain" }}
                className={styles.pImages}
              />

              <h3 className={styles.title}>
                B2B &amp; B2C Commerce Transformation
              </h3>
              <p className={styles.desc}>
                We elevate B2B and B2C commerce, specializing in Shopify,
                Prestashop, Magento, and Woocommerce to boost online orders and
                enhance customer shopping experiences, keeping you competitive.
              </p>
              <a className={styles.cta} href="#Contact">
                Talk to a Ecommerce
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
