// ===== CyberSec Platform Changelog Data =====
window.__changelogData = {
  version: "2026-07-06-v10", // Change this to trigger notifications for all users
  release: "Version 1.1.0",
  date: "July 6, 2026",
  sections: [
    {
      title: "New Features",
      color: "#34d399",
      icon: "✨",
      items: [
        "<strong>Update Notifications:</strong> Added a clean SVG notification bell (🔔) next to the theme toggle.",
        "<strong>Pulsing Notification Dot:</strong> Alerts returning visitors dynamically when a new update is released.",
        "<strong>Floating Changelog Modal:</strong> View a detailed changelog pop-up directly on the site."
      ]
    },
    {
      title: "Database Clean-up & Sync",
      color: "#38bdf8",
      icon: "📦",
      items: [
        "<strong>Safe Deduplication:</strong> Removed 8 duplicate tools from the resources database and 56 duplicates from the OSINT database.",
        "<strong>Full Tool Synchronization:</strong> Added 318 missing tools to website databases from original Markdown lists.",
        "<strong>Category Migration:</strong> Moved the <em>OSINT & Reconnaissance</em> category entirely to the OSINT Arsenal page to centralize OSINT resources."
      ]
    },
    {
      title: "Formatting & Additions",
      color: "#fb7185",
      icon: "📝",
      items: [
        "<strong>Book Details Formatting:</strong> Cleaned up 22 book titles and moved author/year details into description fields.",
        "<strong>Description Fixes:</strong> Wrote custom descriptions for 11 previously empty fields (Vim cheatsheets, Unix commands, Kubernetes methodology etc.).",
        "<strong>New Resource:</strong> Added the famous <strong>Z-Library</strong> book repository to the databases."
      ]
    }
  ]
};
