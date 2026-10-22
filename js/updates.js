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
        const releases = data.releases?.length ? data.releases : [{
          version: data.release, date: data.date, dateAr: data.dateAr,
          summary: "", summaryAr: "", sections: data.sections || []
        }];
        modal.innerHTML = `
          <div class="changelog-modal" role="dialog" aria-modal="true" aria-labelledby="changelogTitle">
            <div class="changelog-header">
              <div class="changelog-title" id="changelogTitle">Changelog</div>
              <div class="changelog-actions">
                <button class="changelog-language" id="changelogLanguageBtn" type="button">العربية</button>
              <button class="changelog-close" id="changelogCloseBtn" type="button" aria-label="Close changelog">&times;</button>
              </div>
            </div>
            <div class="changelog-body">
              <label class="changelog-search-wrap" for="changelogSearch"><span class="changelog-search-label">Search releases</span><input id="changelogSearch" class="changelog-search" type="search" placeholder="Search releases and updates…"></label>
              <div class="changelog-release-list" id="changelogReleaseList"></div>
            </div>
          </div>
        `;
        document.body.appendChild(modal);

        let language = "en";
        const list = modal.querySelector("#changelogReleaseList");
        const search = modal.querySelector("#changelogSearch");
        const renderReleases = () => {
          const query = search.value.trim().toLocaleLowerCase();
          const visible = releases.filter(release => {
            const content = [release.version, release.date, release.dateAr, release.summary, release.summaryAr,
              ...release.sections.flatMap(section => [section.title, section.titleAr, ...section.items, ...(section.itemsAr || [])])]
              .join(" ").replace(/<[^>]*>/g, " ").toLocaleLowerCase();
            return !query || content.includes(query);
          });
          list.dir = language === "ar" ? "rtl" : "ltr";
          list.innerHTML = visible.length ? visible.map((release, index) => {
            const title = language === "ar" ? (release.summaryAr || release.summary || "سجل التغييرات") : (release.summary || "Release updates");
            const date = language === "ar" ? (release.dateAr || release.date || "") : (release.date || release.dateAr || "");
            const sections = release.sections.map(section => {
              const sectionTitle = language === "ar" ? (section.titleAr || section.title) : section.title;
              const items = language === "ar" ? (section.itemsAr || section.items) : section.items;
              return `<section class="changelog-section"><h4 style="--section-color:${section.color || "#10b981"}">${section.icon || "•"} ${sectionTitle}</h4><ul>${items.map(item => `<li>${item}</li>`).join("")}</ul></section>`;
            }).join("");
            return `<article class="changelog-release"><div class="changelog-release-meta"><span class="changelog-version">${release.version}</span><time>${date}</time>${release === releases[0] ? `<span class="changelog-latest">${language === "ar" ? "الأحدث" : "Latest"}</span>` : ""}</div><p class="changelog-summary">${title}</p>${sections}</article>`;
          }).join("") : `<p class="changelog-empty">${language === "ar" ? "لا توجد نتائج مطابقة." : "No matching releases found."}</p>`;
        };
        renderReleases();
        search.addEventListener("input", renderReleases);
        modal.querySelector("#changelogLanguageBtn").addEventListener("click", event => {
          language = language === "en" ? "ar" : "en";
          event.currentTarget.textContent = language === "en" ? "العربية" : "English";
          modal.querySelector("#changelogTitle").textContent = language === "en" ? "Changelog" : "سجل التغييرات";
          modal.querySelector(".changelog-search-label").textContent = language === "en" ? "Search releases" : "ابحث في الإصدارات";
          search.placeholder = language === "en" ? "Search releases and updates…" : "ابحث في الإصدارات والتحديثات…";
          search.dir = language === "ar" ? "rtl" : "ltr";
          renderReleases();
        });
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
          <div class="writeup-toast-content">
            <strong>Platform updated</strong>
            <p class="platform-update-message">Explore the latest additions and improvements.</p>
            <button id="toastChangelogBtn" class="platform-update-link" type="button">View changelog</button>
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
