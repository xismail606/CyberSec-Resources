// ===== HOME PAGE ANIMATIONS & INTERACTIVE ELEMENTS =====
document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // --- TERMINAL SIMULATION ---
  const terminal = document.getElementById("heroTerminal");
  let lineIdx = 0;
  let charIdx = 0;
  let lines = [];

  if (terminal) {
    // Accessibility: If reduced motion is preferred, show static content instantly
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      terminal.innerHTML = `
        <div class="terminal-line"><span class="terminal-prompt">$</span> npx cybersec-resources init</div>
        <div class="terminal-line success"><span class="terminal-prompt">&gt;</span> Loading security modules... [OK]</div>
        <div class="terminal-line"><span class="terminal-prompt">&gt;</span> 1,200+ vulnerability reports active</div>
        <div class="terminal-line"><span class="terminal-prompt">&gt;</span> OSINT & PenTest tools loaded</div>
        <div class="terminal-line blink"><span class="terminal-prompt">$</span> <span class="cursor">_</span></div>
      `;
    } else {
      lines = [
        { text: "npx cybersec-resources init", isCommand: true },
        { text: "Loading security modules... [OK]", isCommand: false, delay: 300, className: "success" },
        { text: "Indexed 1,200+ vulnerability writeups", isCommand: false, delay: 200 },
        { text: "Loaded 42 PenTest & OSINT modules", isCommand: false, delay: 150 },
        { text: "Monitoring active threat vectors...", isCommand: false, delay: 250, className: "pulse-text" },
        { text: "System initialized. Ready.", isCommand: false, delay: 200, className: "success" }
      ];
      terminal.innerHTML = "";
    }
  }

  function createLineElement(className) {
    const div = document.createElement("div");
    div.className = "terminal-line" + (className ? " " + className : "");
    return div;
  }

  function typeNextLine() {
    if (!terminal || lineIdx >= lines.length) {
      if (terminal) {
        const finalPrompt = createLineElement("blink");
        finalPrompt.innerHTML = `<span class="terminal-prompt">$</span> <span class="cursor">_</span>`;
        terminal.appendChild(finalPrompt);
      }
      return;
    }

    const currentLine = lines[lineIdx];
    const lineEl = createLineElement(currentLine.className);
    
    if (currentLine.isCommand) {
      lineEl.innerHTML = `<span class="terminal-prompt">$</span> <span class="typed-text"></span><span class="cursor">_</span>`;
      terminal.appendChild(lineEl);
      const textSpan = lineEl.querySelector(".typed-text");
      const cursorSpan = lineEl.querySelector(".cursor");
      
      function typeChar() {
        if (charIdx < currentLine.text.length) {
          textSpan.textContent += currentLine.text.charAt(charIdx);
          charIdx++;
          setTimeout(typeChar, 15 + Math.random() * 20);
        } else {
          cursorSpan.remove();
          charIdx = 0;
          lineIdx++;
          setTimeout(typeNextLine, currentLine.delay || 250);
        }
      }
      typeChar();
    } else {
      lineEl.innerHTML = `<span class="terminal-prompt">&gt;</span> ${currentLine.text}`;
      terminal.appendChild(lineEl);
      lineIdx++;
      setTimeout(typeNextLine, currentLine.delay || 200);
    }
  }

  // Expose trigger globally so GSAP can call it when the terminal finishes fading/sliding in
  window.startTerminalTyping = function () {
    if (lineIdx === 0 && charIdx === 0) {
      typeNextLine();
    }
  };

  function triggerTerminalIfReady() {
    if (typeof window.startTerminalTyping === "function") {
      window.startTerminalTyping();
    }
  }

  // --- GSAP SCROLL & LOAD ANIMATIONS ---
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("GSAP CDN failed to load. Falling back to default layout.");
    document.documentElement.classList.remove("js-enabled");
    triggerTerminalIfReady();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.remove("js-enabled");
    triggerTerminalIfReady();
    return;
  }

  const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.7 } });
  
  heroTimeline
    .fromTo(".navbar", { y: -15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.1 })
    .fromTo(".hero-badge", { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.6")
    .fromTo(".hero-content h1", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.5")
    .fromTo(".hero-content p", { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.5")
    .fromTo(".hero-actions", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.4")
    .fromTo(".hero-visual", { scale: 0.96, opacity: 0, rotateY: 8 }, { 
      scale: 1.0, 
      opacity: 1, 
      rotateY: 0, 
      duration: 0.9,
      ease: "power4.out",
      onComplete: triggerTerminalIfReady
    }, "-=0.4");

  // Bento Grid Scroll Animation
  const bentoCells = document.querySelectorAll(".home-grid-cell-large, .home-grid-cell-small, .home-grid-cell-third, .home-grid-cell-full");
  bentoCells.forEach((cell, index) => {
    gsap.fromTo(cell, 
      { y: 40, opacity: 0, scale: 0.95 },
      {
        scrollTrigger: {
          trigger: cell,
          start: "top 90%",
          toggleActions: "play none none none"
        },
        y: 0,
        opacity: 1,
        scale: 1.0,
        duration: 1.0,
        ease: "power3.out",
        delay: (index % 2) * 0.15
      }
    );
  });

  // About Section Scroll Animation
  gsap.fromTo(".about-title", 
    { y: 20, opacity: 0 },
    {
      scrollTrigger: {
        trigger: ".about-section",
        start: "top 85%"
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out"
    }
  );

  const aboutCards = document.querySelectorAll(".about-card-shell");
  aboutCards.forEach((card, index) => {
    gsap.fromTo(card, 
      { x: index === 0 ? -40 : 40, opacity: 0 },
      {
        scrollTrigger: {
          trigger: card,
          start: "top 90%"
        },
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out"
      }
    );
  });

  // Footer Column Scroll Animations
  gsap.fromTo(".footer-col", 
    { y: 30, opacity: 0 },
    {
      scrollTrigger: {
        trigger: ".footer",
        start: "top 92%"
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out"
    }
  );

  gsap.fromTo(".footer-bottom", 
    { opacity: 0 },
    {
      scrollTrigger: {
        trigger: ".footer-bottom",
        start: "top 98%"
      },
      opacity: 1,
      duration: 1.0,
      ease: "power2.out"
    }
  );

  // --- 3D-TILT HOVER PHYSICS ---
  const interactiveCards = document.querySelectorAll(".home-card-shell, .about-card-shell");
  interactiveCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      if (window.innerWidth < 768) return; // Disable 3D tilt on mobile viewports
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const factorX = y / (rect.height / 2);
      const factorY = -x / (rect.width / 2);
      
      gsap.to(card, {
        rotateX: factorX * 6,
        rotateY: factorY * 6,
        transformPerspective: 1000,
        ease: "power2.out",
        duration: 0.5
      });
    });

    card.addEventListener("mouseleave", () => {
      if (window.innerWidth < 768) return;
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        ease: "power3.out",
        duration: 0.8
      });
    });
  });
});
