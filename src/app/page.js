'use client';

import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

import { NavBar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ParallaxTech } from './components/TechStack';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { AboutMe } from './components/AboutMe';

function LazyComponent({ children }) {
  const { ref, inView } = useInView({ triggerOnce: true });

  return <div ref={ref}>{inView ? children : null}</div>;
}

export default function Home() {
  useEffect(() => {
    const interBubble = document.querySelector('.interactive');
    if (!interBubble) return;

    const onMouseMove = async (event) => {
      const tgX = event.clientX;
      const tgY = event.clientY;
      interBubble.style.transform = `translate(${tgX}px, ${tgY}px)`;
    };

    let isScrolling;

    const onScroll = () => {
      document.body.classList.add('scrolling');

      clearTimeout(isScrolling);
      isScrolling = setTimeout(() => {
        document.body.classList.remove('scrolling');
      }, 100);
    };

    window.addEventListener('scroll', onScroll);
    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <main className="w-100 md:snap-container">
      <div className="gradient-bg">
        <svg xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="goo">
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="10"
                result="blur"
              />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                result="goo"
              />
              <feBlend in="SourceGraphic" in2="goo" />
            </filter>
          </defs>
        </svg>
        <div className="gradients-container">
          <div className="g1"></div>
          <div className="g2"></div>
          <div className="g3"></div>
          <div className="g4"></div>
          <div className="g5"></div>
          <div className="interactive"></div>
        </div>
      </div>
      <NavBar />
      <LazyComponent>
        <Hero />
      </LazyComponent>
      <LazyComponent>
        <ParallaxTech />
      </LazyComponent>
      <LazyComponent>
        <Projects />
      </LazyComponent>
      <LazyComponent>
        <Experience />
      </LazyComponent>
      <LazyComponent>
        <Education />
      </LazyComponent>
      <LazyComponent>
        <AboutMe />
      </LazyComponent>
    </main>
  );
}
