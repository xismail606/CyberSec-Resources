// ===== CyberSec Platform Update Notification System =====
(() => {
  "use strict";

  const STORAGE_KEY = "platform_update_seen";
  
  // Load CSS dynamically
  const cssLink = document.createElement("link");
  cssLink.rel = "stylesheet";
  cssLink.href = "./css/writeup-toast.css";
  document.head.appendChild(cssLink);

  function init() {
    const data = window.__changelogData;
    if (!data) return;

    const lastSeenVersion = localStorage.getItem(STORAGE_KEY);
    const isNewUpdate = lastSeenVersion !== data.version;

    // Function to open the floating changelog modal
    function openChangelogModal() {
      let modal = document.getElementById("changelogModal");
      if (!modal) {
        modal = document.createElement("div");
        modal.className = "changelog-modal-overlay";
        modal.id = "changelogModal";
        
        let sectionsHtml = "";
        data.sections.forEach(sec => {
          sectionsHtml += `
            <h4 style="color: ${sec.color}; margin: 0 0 8px 0; font-size: 13px; font-weight: 600;">${sec.icon} ${sec.title}</h4>
            <ul style="margin: 0 0 16px 0; padding-left: 20px; list-style-type: square; font-size: 13px;">
              ${sec.items.map(item => `<li style="margin-bottom: 8px; line-height: 1.5;">${item}</li>`).join("")}
            </ul>
          `;
        });

        modal.innerHTML = `
          <div class="changelog-modal" role="dialog" aria-modal="true">
            <div class="changelog-header">
              <div class="changelog-title">Changelog</div>
              <button class="changelog-close" id="changelogCloseBtn" type="button" aria-label="Close changelog">&times;</button>
            </div>
            <div class="changelog-body" style="text-align: left; direction: ltr;">
              <h3 style="color: #34d399; font-weight: 700; margin-bottom: 16px; border-bottom: 1px solid rgba(16, 185, 129, 0.2); padding-bottom: 8px;">🚀 Platform Update • ${data.release}</h3>
              <div style="max-height: 320px; overflow-y: auto; padding-right: 8px;">
                ${sectionsHtml}
              </div>
              <p style="font-size: 11px; color: #64748b; margin-top: 20px; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 12px; text-align: center; direction: ltr;">🔒 Stay safe, stay curious — Built with 💚 for security professionals</p>
            </div>
          </div>
        `;
        document.body.appendChild(modal);

        const closeBtn = document.getElementById("changelogCloseBtn");
        closeBtn.addEventListener("click", () => {
          modal.classList.remove("show");
        });
        modal.addEventListener("click", (e) => {
          if (e.target === modal) {
            modal.classList.remove("show");
          }
        });
      }

      modal.classList.add("show");

      localStorage.setItem(STORAGE_KEY, data.version);
      const dot = document.getElementById("navUpdateDot");
      if (dot) dot.style.display = "none";
    }

    // Function to show update alert toast
    function triggerUpdateAlert() {
      if (!isNewUpdate) return;
      if (window.__cyberConfig?.pageType !== 'home') return;

      let toast = document.getElementById("platformUpdateToast");
      if (!toast) {
        toast = document.createElement("div");
        toast.className = "writeup-toast platform-update-toast";
        toast.id = "platformUpdateToast";
        toast.style.top = "90px"; 
        
        toast.innerHTML = `
          <div class="writeup-toast-icon">🚀</div>
          <div class="writeup-toast-content" style="text-align: left; direction: ltr;">
            <strong>Platform Updated!</strong>
            <p style="margin-bottom: 8px; font-size: 12px; line-height: 1.5;">All duplicate tools have been filtered out and categories reorganized.</p>
            <button id="toastChangelogBtn" style="background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.4); color: #34d399; font-size: 11px; padding: 4px 10px; border-radius: 6px; cursor: pointer; transition: all 0.2s; font-family: inherit;" type="button">View Changelog</button>
          </div>
          <button class="writeup-toast-close" id="platformUpdateToastClose" type="button" aria-label="Close">&times;</button>
        `;
        document.body.appendChild(toast);

        const closeBtn = document.getElementById("platformUpdateToastClose");
        if (closeBtn) {
          closeBtn.addEventListener("click", () => {
            toast.classList.remove("show");
            toast.classList.add("hide");
            localStorage.setItem(STORAGE_KEY, data.version);
            const dot = document.getElementById("navUpdateDot");
            if (dot) dot.style.display = "none";
          });
        }

        const viewBtn = document.getElementById("toastChangelogBtn");
        if (viewBtn) {
          viewBtn.addEventListener("click", () => {
            toast.classList.remove("show");
            toast.classList.add("hide");
            openChangelogModal();
          });
        }
      }

      setTimeout(() => {
        toast.classList.add("show");
      }, 500);
    }

    // Inject bell button into the right-side of the navigation bar
    function injectUpdateButton() {
      const navPill = document.querySelector(".nav-pill");
      const themeToggle = document.getElementById("themeToggle") || navPill?.lastElementChild;
      
      if (navPill && !document.getElementById("navUpdateBtn")) {
        const btn = document.createElement("button");
        btn.id = "navUpdateBtn";
        btn.type = "button";
        btn.className = "pill-link update-nav-btn";
        btn.style.cssText = "display: inline-flex; align-items: center; justify-content: center; position: relative; background: none; border: none; color: inherit; cursor: pointer; padding: 6px; border-radius: 50%; width: 36px; height: 36px; transition: all 0.2s;";
        btn.setAttribute("aria-label", "View latest updates");
        
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" style="width: 20px; height: 20px;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a9.04 9.04 0 0 1-1.697 1.026 3 3 0 1 1-5.317-3 3 3 0 0 1-1.285-2.228m11.396-5.065A9.07 9.07 0 0 0 15.002 3.75M16.5 13.522v-1.82a9.006 9.006 0 0 0-3.75-7.485V3a1.5 1.5 0 0 0-3 0v1.217a9.007 9.007 0 0 0-3.75 7.485v1.819c0 .713-.242 1.4-.69 1.968l-.497.631c-.49.622-.16 1.53.623 1.53h11.122c.783 0 1.113-.908.622-1.53l-.497-.63a6.002 6.002 0 0 1-.69-1.969Z" />
          </svg>
          ${isNewUpdate ? '<span class="update-pulse-dot" id="navUpdateDot" style="position: absolute; top: 6px; right: 6px; margin: 0;"></span>' : ''}
        `;
        
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          openChangelogModal();
        });

        if (themeToggle) {
          navPill.insertBefore(btn, themeToggle);
        } else {
          navPill.appendChild(btn);
        }
      }
    }

    // Run initialization
    injectUpdateButton();
    if (isNewUpdate) setTimeout(triggerUpdateAlert, 100);
  }

  // Run when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
