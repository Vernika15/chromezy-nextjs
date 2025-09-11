"use client";
import Image from "next/image";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <section className={styles.root}>
      <div className={styles.bg}>
        <Image
          src="/images/p1-bg.svg"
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

      {/* 2) image 1 — centered layer */}
      <div className={styles.centerArt} aria-hidden="true">
        <Image
          src="/images/image1.svg"
          alt=""
          fill
          style={{ objectFit: "contain" }}
          priority
          className={styles.centerImgBlend}
        />
      </div>

      {/* 3) image 2 — left layer */}
      <div className={styles.leftArt} aria-hidden="true">
        <Image
          src="/images/triangle.svg"
          alt=""
          fill
          style={{ objectFit: "contain" }}
          priority
          className={styles.leftImgBlend}
        />
      </div>

      {/* 4) image 3 — right orb */}
      <div className={styles.rightArt} aria-hidden="true">
        <Image
          src="/images/p1-sphere.svg"
          alt=""
          fill
          sizes="(min-width:1024px) 24vw, 40vw"
          style={{ objectFit: "contain" }}
          priority
        />
      </div>

      {/* 5) Foreground text */}
      <div className={styles.inner}>
        <div className={styles.stack}>
          <p className={styles.kicker}>Introducing AI Automation</p>

          <h1 className={styles.h1}>
            from <span className={styles.concept}>CONCEPT</span>
            <br />
            to <span className={styles.reality}>REALITY</span>
          </h1>

          <div className={styles.tag}>
            We Engineer your Software Success &amp; Digital Transformation.
          </div>

          <div className={styles.sub}>
            At Chromezy, we translate your ideas into market-ready solutions
            quickly and
            <br />
            precisely. Leveraging the power of technology and prioritizing user
            needs, we deliver
            <br />
            products that are both cutting-edge and user-centric.
          </div>
        </div>
      </div>

      <div className={styles.metrics}>
        <div className={styles.metricsPanel}>
          <div className={styles.metric}>
            <h3 className={styles.metricValue}>200%</h3>
            <div className={styles.metricLabel}>Revenue Growth</div>
          </div>
          <div className={styles.metric}>
            <h3 className={styles.metricValue}>4X</h3>
            <div className={styles.metricLabel}>Speed to Market</div>
          </div>
          <div className={styles.metric}>
            <h3 className={styles.metricValue}>73%</h3>
            <div className={styles.metricLabel}>New Orders</div>
          </div>
          <div className={styles.metric}>
            <h3 className={styles.metricValue}>10K+</h3>
            <div className={styles.metricLabel}>Active Users</div>
          </div>
        </div>
      </div>

      {/* === Clients strip === */}
      <div className={styles.clientsWrap}>
        <div className={styles.clientsDivider} />
        <div className={styles.clients}>
          <ul className={styles.clientsRow}>
            <li className={styles.client}>
              <Image
                src="/images/client1.svg"
                alt=""
                width={149}
                height={72}
                className={styles.clientImg}
              />
            </li>
            <li className={styles.client}>
              <Image
                src="/images/client2.svg"
                alt=""
                width={149}
                height={72}
                className={styles.clientImg}
              />
            </li>
            <li className={styles.client}>
              <Image
                src="/images/client3.svg"
                alt=""
                width={149}
                height={72}
                className={styles.clientImg}
              />
            </li>
            <li className={styles.client}>
              <Image
                src="/images/client4.svg"
                alt=""
                width={149}
                height={72}
                className={styles.clientImg}
              />
            </li>
            <li className={styles.client}>
              <Image
                src="/images/client5.svg"
                alt=""
                width={149}
                height={72}
                className={styles.clientImg}
              />
            </li>
            <li className={styles.client}>
              <Image
                src="/images/client6.svg"
                alt=""
                width={149}
                height={72}
                className={styles.clientImg}
              />
            </li>
            <li className={styles.client}>
              <Image
                src="/images/client7.svg"
                alt=""
                width={149}
                height={72}
                className={styles.clientImg}
              />
            </li>
          </ul>
        </div>
        <div className={styles.clientsDivider} />
      </div>
    </section>
  );
}
