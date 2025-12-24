import React from 'react'
import './App.css'
import images from './assets/assest.js'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(SplitText);

const App = () => {

  useGSAP(() => {
    document.fonts.ready.then(() => {
      function createSplitTexts(elements) {
        const splits = {}
        elements.forEach(({ key, selector, type }) => {
          const config = { type, mask: type };
          if (type === 'chars') config.charsClass = 'char';
          if (type === 'lines') config.linesClass = 'line';
          splits[key] = new SplitText(selector, config)
        });
        return splits;
      }

      const splitElements = [
        { key: "logoChars", selector: ".preloader-logo h1", type: "chars" },
        { key: "footerLines", selector: ".preloader-footer p", type: "lines" },
        { key: "headerChars", selector: ".header h1", type: "chars" },
        { key: "headerFooterH3", selector: ".hero-footer h3", type: "lines" },
        { key: "heroFooterP", selector: ".hero-footer p", type: "lines" },
        { key: "btnLabels", selector: ".btn-label span", type: "lines" },
      ];

      const splits = createSplitTexts(splitElements);

      // Reset positions
      gsap.set(splits.logoChars.chars, { x: "100%" });
      gsap.set(
        [
          splits.footerLines.lines,
          splits.headerChars.chars,
          splits.headerFooterH3.lines,
          splits.heroFooterP.lines,
          splits.btnLabels.lines,
        ],
        { y: "100%" }
      );

      gsap.set(".btn-icon", { clipPath: "circle(0% at 50% 50%)" });
      gsap.set(".btn", { scale: 0 });
      gsap.set(".preloader-progress-bar", { scaleX: 0, transformOrigin: "left" });

      function animateProgress(duration = 4) {
        const progressTl = gsap.timeline();
        const counterSteps = 5;
        let currentProgress = 0;

        for (let i = 0; i < counterSteps; i++) {
          const finalStep = i === counterSteps - 1;
          const targetProgress = finalStep ? 1 : Math.min(currentProgress + Math.random() * 0.3 + 0.1, 0.9);
          currentProgress = targetProgress;

          progressTl.to(".preloader-progress-bar", {
            scaleX: targetProgress,
            duration: duration / counterSteps,
            ease: "power2.inOut",
          });
        }
        return progressTl;
      }

      const tl = gsap.timeline({ delay: 0.5 });

      tl.to(splits.logoChars.chars, {
        x: "0%",
        stagger: 0.05,
        duration: 1,
        ease: "power4.inOut"
      })
      .to(splits.footerLines.lines, {
        y: "0%",
        stagger: 0.1,
        duration: 1,
        ease: "power4.inOut",
      }, "0.25")
      .add(animateProgress(), "<")
      .set(".preloader-progress", { backgroundColor: "#f5f5f5" })
      .to(splits.logoChars.chars, {
        x: "-100%",
        stagger: 0.05,
        duration: 1,
        ease: "power4.inOut",
      }, "-=0.5")
      .to(splits.footerLines.lines, {
        y: "-100%",
        stagger: 0.1,
        duration: 1,
        ease: "power4.inOut",
      }, "<")
      .to(".preloader-progress", {
        opacity: 0,
        duration: 0.5,
        ease: "power3.inOut"
      }, "-=0.25")
      .to(".preloader-mask", {
        scale: 5,
        duration: 2.5,
        ease: 'power3.out'
      }, "<")
      .to(".hero-img", {
        scale: 1,
        duration: 1.5,
        ease: 'power3.out'
      }, "<")
      .to(splits.headerChars.chars, {
        y: 0,
        stagger: 0.05,
        duration: 1,
        ease: "power4.out"
      }, "-=2") // Fixed delay logic here
      .to([splits.headerFooterH3.lines, splits.heroFooterP.lines], {
        y: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power4.out"
      }, "-=1.5")
      .to(".btn", { // Moved inside .then() so tl is accessible
        scale: 1,
        duration: 1,
        ease: "power4.out",
        onStart: () => {
          gsap.to(".btn-icon", { // Use gsap.to or a nested timeline here
            clipPath: "circle(100% at 50% 50%)", // Fixed missing closing bracket
            duration: 1,
            ease: "power2.out",
          });
          gsap.to(splits.btnLabels.lines, {
            y: 0,
            duration: 1,
            ease: "power4.out", // Fixed "power$.out" typo
          });
        },
      }, "<");
    });
  }, []);

  return (
    <>
      <div className="preloader-progress">
        <div className="preloader-progress-bar"></div>
        <div className="preloader-logo"><h1>FLOWYY</h1></div>
      </div>

      <div className="preloader-mask"></div>

      <div className="preloader-content">
        <div className="preloader-footer">
          <p>In the stillness of purpose, the greatest works are born.</p>
        </div>
      </div>

      <div className="container">
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-img">
              <img src={images.heroimg} alt="" />
            </div>

            <div className="hero-content">
              <div className="header">
                <h1>FLOWYY</h1>
              </div>

              <div className="contact-btn">
                <div className="btn">
                  <div className="btn-label">
                    <span>Contact</span>
                  </div>
                  <div className="btn-icon">
                    <ion-icon name="arrow-forward-sharp"></ion-icon>
                  </div>
                </div>
              </div>

              <div className="menu-btn">
                <div className="btn">
                  <div className="btn-label">
                    <span>Menu</span>
                  </div>
                  <div className="btn-icon">
                    <ion-icon name="menu-sharp"></ion-icon>
                  </div>
                </div>
              </div>

              <div className="hero-footer">
                <h3>Stop Chasing. Start Flowing.</h3>
                <p>Flowyy streamlines your marketing—from social to SEO—removing friction to make your brand’s expansion feel unstoppable..</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default App