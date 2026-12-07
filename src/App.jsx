import React, { useEffect, useMemo, useRef, useState } from "react";

const RECYCLEHUB_STYLES = "@import url(\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap\");\n\n:root {\n  --bg: #f4f7f6;\n  --surface: #ffffff;\n  --surface-alt: #f8fafc;\n  --border: #e2e8f0;\n  --text: #0f172a;\n  --text-muted: #64748b;\n  --primary: #10b981;\n  --primary-dark: #059669;\n  --primary-soft: #ecfdf5;\n  --admin: #6366f1;\n  --admin-dark: #4f46e5;\n  --danger: #ef4444;\n  --warning: #f59e0b;\n  --info: #3b82f6;\n  --radius: 14px;\n  --shadow: 0 4px 20px rgba(15, 23, 42, 0.05);\n}\n\n* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nbody {\n  font-family: \"Inter\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n  background: var(--bg);\n  color: var(--text);\n  line-height: 1.5;\n  -webkit-font-smoothing: antialiased;\n}\n\nbutton,\ninput,\nselect {\n  font-family: inherit;\n  font-size: 0.9rem;\n}\n\n/* Layout */\n.rh-app {\n  display: flex;\n  min-height: 100vh;\n}\n\n/* Sidebar */\n.rh-sidebar {\n  width: 264px;\n  background: #0f172a;\n  color: #e2e8f0;\n  display: flex;\n  flex-direction: column;\n  padding: 22px 16px;\n  position: sticky;\n  top: 0;\n  height: 100vh;\n  flex-shrink: 0;\n  overflow-y: auto;\n  z-index: 30;\n}\n\n.rh-brand {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 4px 8px 20px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n\n.rh-logo {\n  width: 40px;\n  height: 40px;\n  border-radius: 11px;\n  background: linear-gradient(135deg, #10b981, #059669);\n  color: #fff;\n  font-weight: 800;\n  font-size: 1.2rem;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\n\n.rh-brand strong {\n  display: block;\n  font-size: 1.1rem;\n  color: #fff;\n  letter-spacing: -0.02em;\n}\n\n.rh-brand strong span {\n  color: #34d399;\n}\n\n.rh-brand small {\n  display: block;\n  font-size: 0.65rem;\n  letter-spacing: 0.08em;\n  color: #94a3b8;\n  margin-top: 2px;\n}\n\n.rh-workspace-label {\n  font-size: 0.7rem;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  color: #64748b;\n  padding: 20px 10px 8px;\n}\n\n.rh-navigation {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  flex: 1;\n}\n\n.rh-nav-item {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  width: 100%;\n  padding: 10px 12px;\n  border: none;\n  border-radius: 10px;\n  background: transparent;\n  color: #cbd5e1;\n  font-weight: 500;\n  cursor: pointer;\n  text-align: left;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n\n.rh-nav-item:hover {\n  background: rgba(255, 255, 255, 0.07);\n  color: #fff;\n}\n\n.rh-nav-item.selected {\n  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.15));\n  color: #34d399;\n  font-weight: 600;\n}\n\n.rh-nav-item span {\n  width: 20px;\n  text-align: center;\n  font-size: 1rem;\n}\n\n.rh-nav-item b {\n  margin-left: auto;\n  background: var(--primary);\n  color: #fff;\n  font-size: 0.72rem;\n  padding: 2px 7px;\n  border-radius: 999px;\n}\n\n.rh-sidebar-bottom {\n  margin-top: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.rh-green-card {\n  background: linear-gradient(145deg, rgba(16, 185, 129, 0.16), rgba(15, 23, 42, 0.6));\n  border: 1px solid rgba(52, 211, 153, 0.22);\n  border-radius: 12px;\n  padding: 14px;\n}\n\n.rh-green-card span {\n  font-size: 1.2rem;\n}\n\n.rh-green-card strong {\n  display: block;\n  color: #fff;\n  font-size: 0.88rem;\n  margin-top: 6px;\n}\n\n.rh-green-card p {\n  font-size: 0.78rem;\n  color: #94a3b8;\n  margin: 4px 0 10px;\n}\n\n.rh-progress {\n  height: 6px;\n  background: rgba(255, 255, 255, 0.12);\n  border-radius: 999px;\n  overflow: hidden;\n  margin-bottom: 6px;\n}\n\n.rh-progress i {\n  display: block;\n  width: 68%;\n  height: 100%;\n  background: linear-gradient(90deg, #10b981, #34d399);\n  border-radius: 999px;\n}\n\n.rh-green-card small {\n  font-size: 0.65rem;\n  letter-spacing: 0.08em;\n  color: #34d399;\n  font-weight: 600;\n}\n\n.rh-profile {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.05);\n}\n\n.rh-profile strong {\n  display: block;\n  font-size: 0.88rem;\n  color: #fff;\n}\n\n.rh-profile small {\n  color: #94a3b8;\n  font-size: 0.75rem;\n}\n\n.rh-avatar {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #10b981, #0d9488);\n  color: #fff;\n  font-weight: 700;\n  font-size: 0.82rem;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\n\n/* Main Area */\n.rh-main {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n\n.rh-topbar {\n  height: 64px;\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(10px);\n  border-bottom: 1px solid var(--border);\n  padding: 0 28px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  position: sticky;\n  top: 0;\n  z-index: 20;\n}\n\n.rh-top-left {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n\n.rh-menu-btn {\n  display: none;\n  border: 1px solid var(--border);\n  background: var(--surface);\n  border-radius: 8px;\n  padding: 6px 10px;\n  cursor: pointer;\n}\n\n.rh-breadcrumb {\n  font-size: 0.9rem;\n  font-weight: 600;\n  color: var(--text);\n}\n\n.rh-breadcrumb span {\n  color: var(--text-muted);\n  margin: 0 6px;\n}\n\n.rh-top-right {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n\n.rh-live {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--primary-dark);\n  background: var(--primary-soft);\n  padding: 5px 12px;\n  border-radius: 999px;\n}\n\n.rh-live i {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--primary);\n  display: inline-block;\n}\n\n.rh-top-right select {\n  padding: 7px 12px;\n  border-radius: 9px;\n  border: 1px solid var(--border);\n  background: var(--surface);\n  color: var(--text);\n  font-weight: 500;\n  cursor: pointer;\n}\n\n.rh-content {\n  padding: 28px;\n  max-width: 1280px;\n  width: 100%;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  gap: 22px;\n}\n\n/* Headings & Buttons */\n.rh-page-heading {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n\n.rh-kicker {\n  display: inline-block;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.09em;\n  color: var(--primary-dark);\n  margin-bottom: 4px;\n}\n\n.rh-page-heading h2 {\n  font-size: 1.65rem;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.rh-page-heading p {\n  color: var(--text-muted);\n  font-size: 0.92rem;\n  margin-top: 2px;\n}\n\n.rh-date-chip {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: var(--primary-dark);\n  background: var(--primary-soft);\n  padding: 6px 12px;\n  border-radius: 999px;\n}\n\n.rh-primary {\n  background: linear-gradient(135deg, #10b981, #059669);\n  color: #fff;\n  border: none;\n  padding: 10px 18px;\n  border-radius: 10px;\n  font-weight: 600;\n  cursor: pointer;\n  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.28);\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n\n.rh-primary:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 6px 16px rgba(16, 185, 129, 0.36);\n}\n\n.rh-secondary {\n  background: var(--surface-alt);\n  color: var(--text);\n  border: 1px solid var(--border);\n  padding: 10px 18px;\n  border-radius: 10px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.rh-danger {\n  background: #fee2e2;\n  color: #b91c1c;\n  border: 1px solid #fecaca;\n  padding: 10px 16px;\n  border-radius: 10px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.rh-danger:hover {\n  background: #fecaca;\n}\n\n.rh-link {\n  background: none;\n  border: none;\n  color: var(--primary-dark);\n  font-weight: 600;\n  cursor: pointer;\n}\n\n/* Hero Banner */\n.rh-hero {\n  background: linear-gradient(135deg, #064e3b 0%, #047857 55%, #10b981 100%);\n  color: #fff;\n  border-radius: 18px;\n  padding: 32px 36px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 24px;\n  box-shadow: 0 12px 28px rgba(4, 120, 87, 0.22);\n}\n\n.rh-hero span {\n  display: inline-block;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  background: rgba(255, 255, 255, 0.15);\n  padding: 5px 12px;\n  border-radius: 999px;\n  margin-bottom: 12px;\n}\n\n.rh-hero h2 {\n  font-size: 2rem;\n  line-height: 1.15;\n  font-weight: 800;\n}\n\n.rh-hero h2 em {\n  font-style: normal;\n  color: #a7f3d0;\n}\n\n.rh-hero p {\n  color: rgba(255, 255, 255, 0.88);\n  max-width: 480px;\n  margin: 10px 0 20px;\n}\n\n.rh-hero button {\n  background: #fff;\n  color: #065f46;\n  border: none;\n  padding: 11px 20px;\n  border-radius: 10px;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.rh-hero-art {\n  font-size: 4.5rem;\n  position: relative;\n  opacity: 0.92;\n  user-select: none;\n}\n\n.rh-hero-art span {\n  position: absolute;\n  bottom: -6px;\n  right: -12px;\n  font-size: 2rem;\n  background: none;\n  padding: 0;\n  margin: 0;\n}\n\n/* Stats Grid */\n.rh-stat-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 16px;\n}\n\n.rh-stat-grid.three {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n\n.rh-stat {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 20px;\n  box-shadow: var(--shadow);\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.rh-stat-icon {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  font-size: 1.15rem;\n  margin-bottom: 6px;\n}\n\n.rh-stat-icon.green { background: #ecfdf5; color: #059669; }\n.rh-stat-icon.blue { background: #eff6ff; color: #2563eb; }\n.rh-stat-icon.orange { background: #fff7ed; color: #ea580c; }\n.rh-stat-icon.purple { background: #f5f3ff; color: #7c3aed; }\n\n.rh-stat span {\n  font-size: 0.82rem;\n  color: var(--text-muted);\n  font-weight: 500;\n}\n\n.rh-stat strong {\n  font-size: 1.6rem;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.rh-stat small {\n  font-size: 0.76rem;\n  color: var(--text-muted);\n}\n\n/* Cards */\n.rh-card {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 22px;\n  box-shadow: var(--shadow);\n}\n\n.rh-card h3 {\n  font-size: 1.05rem;\n  font-weight: 700;\n  margin-bottom: 4px;\n}\n\n.rh-card-heading {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n\n.rh-card-heading p {\n  font-size: 0.84rem;\n  color: var(--text-muted);\n}\n\n.rh-status-tag {\n  font-size: 0.7rem;\n  font-weight: 700;\n  background: var(--primary-soft);\n  color: var(--primary-dark);\n  padding: 4px 10px;\n  border-radius: 999px;\n}\n\n.rh-overview-list {\n  display: flex;\n  flex-direction: column;\n}\n\n.rh-overview-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 11px 0;\n  border-bottom: 1px solid var(--border);\n  font-size: 0.9rem;\n}\n\n.rh-overview-row:last-child {\n  border-bottom: none;\n}\n\n.rh-overview-row span {\n  color: var(--text-muted);\n}\n\n/* Distribution Bars */\n.rh-distribution {\n  margin-bottom: 14px;\n}\n\n.rh-distribution:last-child {\n  margin-bottom: 0;\n}\n\n.rh-distribution > div:first-child {\n  display: flex;\n  justify-content: space-between;\n  font-size: 0.86rem;\n  margin-bottom: 6px;\n}\n\n.rh-bar {\n  height: 8px;\n  background: #e2e8f0;\n  border-radius: 999px;\n  overflow: hidden;\n}\n\n.rh-bar i {\n  display: block;\n  height: 100%;\n  background: linear-gradient(90deg, #10b981, #34d399);\n  border-radius: 999px;\n  transition: width 0.3s ease;\n}\n\n/* Tables */\n.rh-table-wrap {\n  overflow-x: auto;\n}\n\ntable {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.88rem;\n}\n\nth {\n  text-align: left;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  color: var(--text-muted);\n  padding: 12px 14px;\n  border-bottom: 1px solid var(--border);\n  background: var(--surface-alt);\n}\n\ntd {\n  padding: 13px 14px;\n  border-bottom: 1px solid var(--border);\n  vertical-align: middle;\n}\n\ntbody tr:hover {\n  background: #f8fafc;\n}\n\ntbody tr:last-child td {\n  border-bottom: none;\n}\n\n.rh-status {\n  display: inline-block;\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 999px;\n}\n\n.rh-status.success { background: #dcfce7; color: #166534; }\n.rh-status.warning { background: #fef3c7; color: #92400e; }\n.rh-status.info { background: #dbeafe; color: #1e40af; }\n\n.rh-role-chip {\n  font-size: 0.75rem;\n  font-weight: 600;\n  background: #f1f5f9;\n  color: #334155;\n  padding: 4px 10px;\n  border-radius: 999px;\n}\n\n.rh-action-button {\n  background: var(--surface-alt);\n  border: 1px solid var(--border);\n  color: var(--text);\n  padding: 6px 12px;\n  border-radius: 8px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.rh-action-button:hover {\n  border-color: #cbd5e1;\n  background: #e2e8f0;\n}\n\n.rh-status-select {\n  padding: 6px 10px;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  background: var(--surface);\n  font-size: 0.82rem;\n  font-weight: 500;\n}\n\n/* Marketplace */\n.rh-search {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n\n.rh-search input {\n  flex: 1;\n  min-width: 220px;\n  padding: 11px 14px;\n  border-radius: 10px;\n  border: 1px solid var(--border);\n  background: var(--surface);\n}\n\n.rh-search select {\n  padding: 11px 14px;\n  border-radius: 10px;\n  border: 1px solid var(--border);\n  background: var(--surface);\n}\n\n.rh-market-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 18px;\n}\n\n.rh-market-card {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 20px;\n  box-shadow: var(--shadow);\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n\n.rh-market-card:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);\n}\n\n.rh-market-emoji {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  background: var(--primary-soft);\n  display: grid;\n  place-items: center;\n  font-size: 1.5rem;\n  margin-bottom: 6px;\n}\n\n.rh-available {\n  position: absolute;\n  top: 18px;\n  right: 18px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  background: #dcfce7;\n  color: #166534;\n  padding: 3px 9px;\n  border-radius: 999px;\n}\n\n.rh-market-card small {\n  font-size: 0.75rem;\n  font-weight: 700;\n  color: var(--primary-dark);\n  text-transform: uppercase;\n}\n\n.rh-market-card h3 {\n  font-size: 1.05rem;\n  font-weight: 700;\n}\n\n.rh-market-card p {\n  font-size: 0.83rem;\n  color: var(--text-muted);\n}\n\n.rh-market-bottom {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: 10px;\n  padding-top: 12px;\n  border-top: 1px solid var(--border);\n}\n\n.rh-market-bottom strong {\n  font-size: 1.2rem;\n}\n\n.rh-market-bottom strong small {\n  font-size: 0.75rem;\n  color: var(--text-muted);\n  text-transform: none;\n  font-weight: 500;\n}\n\n.rh-market-bottom button {\n  background: var(--primary);\n  color: #fff;\n  border: none;\n  padding: 8px 14px;\n  border-radius: 8px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.rh-market-bottom button:hover {\n  background: var(--primary-dark);\n}\n\n/* Collections */\n.rh-collection-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: 16px;\n}\n\n.rh-collection {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.rh-collection-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.rh-collection p {\n  font-size: 0.85rem;\n  color: var(--text-muted);\n}\n\n.rh-collection label {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  font-size: 0.78rem;\n  font-weight: 600;\n  color: var(--text-muted);\n  margin-top: 8px;\n}\n\n.rh-collection select {\n  padding: 8px 10px;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n}\n\n/* Admin Console */\n.rh-admin {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n\n.rh-admin-banner {\n  background: linear-gradient(135deg, #1e1b4b, #4338ca);\n  color: #fff;\n  border-radius: 18px;\n  padding: 28px 32px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n\n.rh-admin-tag {\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  color: #c7d2fe;\n}\n\n.rh-admin-banner h1 {\n  font-size: 1.85rem;\n  margin: 4px 0;\n}\n\n.rh-admin-banner p {\n  color: #e0e7ff;\n  font-size: 0.92rem;\n}\n\n.rh-admin-badge {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: rgba(255, 255, 255, 0.12);\n  padding: 12px 16px;\n  border-radius: 12px;\n}\n\n.rh-admin-badge span {\n  font-size: 1.4rem;\n}\n\n.rh-admin-badge small {\n  display: block;\n  color: #c7d2fe;\n  font-size: 0.75rem;\n}\n\n.rh-admin-tabs {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.rh-admin-tabs button {\n  padding: 8px 14px;\n  border-radius: 9px;\n  border: 1px solid var(--border);\n  background: var(--surface);\n  color: var(--text-muted);\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.rh-admin-tabs button.active {\n  background: var(--admin);\n  border-color: var(--admin);\n  color: #fff;\n}\n\n.rh-admin-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 18px;\n}\n\n.rh-reward-admin {\n  background: linear-gradient(135deg, #065f46, #10b981);\n  color: #fff;\n  border-radius: 16px;\n  padding: 26px 30px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.rh-reward-admin span {\n  font-size: 0.75rem;\n  font-weight: 700;\n  letter-spacing: 0.1em;\n  color: #a7f3d0;\n}\n\n.rh-reward-admin strong {\n  display: block;\n  font-size: 2.5rem;\n  font-weight: 800;\n  margin: 4px 0;\n}\n\n.rh-reward-symbol {\n  font-size: 3rem;\n  opacity: 0.85;\n}\n\n.rh-export {\n  align-self: flex-start;\n}\n\n.rh-settings p {\n  color: var(--text-muted);\n  font-size: 0.88rem;\n  margin: 6px 0 14px;\n}\n\n.rh-footnote {\n  font-size: 0.8rem;\n  color: var(--text-muted);\n}\n\n.rh-warning {\n  background: #fffbeb;\n  border: 1px solid #fde68a;\n  color: #92400e;\n  padding: 14px 18px;\n  border-radius: 12px;\n  font-size: 0.85rem;\n}\n\n/* Modal */\n.rh-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.55);\n  backdrop-filter: blur(4px);\n  display: grid;\n  place-items: center;\n  padding: 20px;\n  z-index: 50;\n}\n\n.rh-modal {\n  background: var(--surface);\n  border-radius: 16px;\n  width: 100%;\n  max-width: 520px;\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  box-shadow: 0 24px 48px rgba(15, 23, 42, 0.25);\n}\n\n.rh-modal-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 12px;\n}\n\n.rh-modal-head button {\n  border: none;\n  background: var(--surface-alt);\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n  font-size: 1.2rem;\n  cursor: pointer;\n}\n\n.rh-modal label {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  font-size: 0.82rem;\n  font-weight: 600;\n  color: var(--text);\n}\n\n.rh-modal input,\n.rh-modal select {\n  padding: 10px 12px;\n  border-radius: 9px;\n  border: 1px solid var(--border);\n}\n\n.rh-form-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.rh-modal-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 8px;\n}\n\n/* Empty State & Toast */\n.rh-empty {\n  text-align: center;\n  padding: 36px 20px;\n  color: var(--text-muted);\n}\n\n.rh-empty span {\n  font-size: 2rem;\n  display: block;\n  margin-bottom: 8px;\n}\n\n.rh-toast {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  background: #0f172a;\n  color: #fff;\n  padding: 12px 18px;\n  border-radius: 10px;\n  font-size: 0.88rem;\n  font-weight: 600;\n  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.25);\n  border-left: 4px solid var(--primary);\n  z-index: 60;\n  animation: toastIn 0.2s ease;\n}\n\n@keyframes toastIn {\n  from { opacity: 0; transform: translateY(10px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n/* Responsive */\n@media (max-width: 1024px) {\n  .rh-stat-grid,\n  .rh-stat-grid.three,\n  .rh-admin-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n\n@media (max-width: 768px) {\n  .rh-menu-btn {\n    display: inline-block;\n  }\n\n  .rh-sidebar {\n    position: fixed;\n    left: -280px;\n    transition: left 0.2s ease;\n  }\n\n  .rh-sidebar.open {\n    left: 0;\n  }\n\n  .rh-stat-grid,\n  .rh-stat-grid.three,\n  .rh-admin-grid,\n  .rh-form-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .rh-hero {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n\n  .rh-content {\n    padding: 18px;\n  }\n}\n\n/* Request monitoring and role-based workflow additions */\n.rh-request-readonly {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 5px;\n  min-width: 130px;\n}\n\n.rh-request-readonly > span {\n  color: var(--text-muted);\n  font-size: 0.76rem;\n  font-weight: 600;\n}\n\n.rh-request-readonly small,\n.rh-table-subtext {\n  color: var(--text-muted);\n  font-size: 0.72rem;\n  font-weight: 500;\n}\n\n.rh-status-select {\n  min-width: 150px;\n  cursor: pointer;\n}\n\n.rh-table-wrap table {\n  min-width: 760px;\n}\n\n.rh-market-card .rh-market-bottom button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n";

const starterListings = [
  { id: 1, name: "Clean PET Bottles", category: "Plastic", quantity: 42, price: 18, seller: "Green Homes", location: "Indiranagar", status: "Available" },
  { id: 2, name: "Newspapers & Magazines", category: "Paper", quantity: 65, price: 12, seller: "Paper Planet", location: "Jayanagar", status: "Available" },
  { id: 3, name: "Aluminium Cans", category: "Metal", quantity: 28, price: 95, seller: "Eco Metals", location: "HSR Layout", status: "Available" },
  { id: 4, name: "Cardboard Boxes", category: "Paper", quantity: 50, price: 10, seller: "Recycle Point", location: "Whitefield", status: "Available" },
  { id: 5, name: "Copper Scrap", category: "Metal", quantity: 12, price: 420, seller: "Metal Works", location: "BTM Layout", status: "Available" }
];

const starterRequests = [
  { id: "RH-1042", item: "Clean PET Bottles", buyer: "Green Earth Recyclers", quantity: 10, status: "Pickup Scheduled", date: "01 Dec 2026" },
  { id: "RH-1043", item: "Newspapers & Magazines", buyer: "Paper World", quantity: 15, status: "Pending", date: "01 Dec 2026" },
  { id: "RH-1044", item: "Aluminium Cans", buyer: "Eco Industries", quantity: 8, status: "Completed", date: "30 Nov 2026" }
];

const starterUsers = [
  { id: 1, name: "Kumar", email: "kumar@example.com", role: "Seller", status: "Active" },
  { id: 2, name: "Green Earth Recyclers", email: "greenearth@example.com", role: "Buyer", status: "Active" },
  { id: 3, name: "Paper Planet", email: "paperplanet@example.com", role: "Seller", status: "Active" },
  { id: 4, name: "Eco Industries", email: "eco@example.com", role: "Buyer", status: "Active" }
];

const currency = value => "₹" + Number(value).toLocaleString("en-IN");

const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [role, setRole] = useState("Seller");
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [page, setPage] = useState("Overview");
  const [adminTab, setAdminTab] = useState("Dashboard");
  const [listings, setListings] = useState(() => readStore("rh3_listings", starterListings));
  const [requests, setRequests] = useState(() => readStore("rh3_requests", starterRequests));
  const [users, setUsers] = useState(() => readStore("rh3_users", starterUsers));
  const [points, setPoints] = useState(() => Number(localStorage.getItem("rh3_points") || 450));
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [showForm, setShowForm] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState({ name: "", category: "Plastic", quantity: "", price: "", location: "" });
  const toastTimer = useRef(null);

  useEffect(() => localStorage.setItem("rh3_listings", JSON.stringify(listings)), [listings]);
  useEffect(() => localStorage.setItem("rh3_requests", JSON.stringify(requests)), [requests]);
  useEffect(() => localStorage.setItem("rh3_users", JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem("rh3_points", String(points)), [points]);

  useEffect(() => {
    const onKeyDown = e => {
      if (e.key === "Escape") setShowForm(false);
    };
    if (showForm) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showForm]);

  const totalKg = listings.reduce((sum, item) => sum + Number(item.quantity), 0);
  const totalValue = listings.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const completed = requests.filter(item => item.status === "Completed").length;
  const pending = requests.filter(item => item.status === "Pending").length;
  const active = requests.filter(item => !["Completed", "Cancelled"].includes(item.status)).length;

  const filteredListings = useMemo(() => {
    const result = listings.filter(item =>
      (category === "All" || item.category === category) &&
      `${item.name} ${item.category} ${item.location} ${item.seller}`.toLowerCase().includes(query.toLowerCase())
    );
    if (sortBy === "price-asc") return [...result].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...result].sort((a, b) => b.price - a.price);
    if (sortBy === "qty-desc") return [...result].sort((a, b) => b.quantity - a.quantity);
    return result;
  }, [listings, category, query, sortBy]);

  function notify(message) {
    setNotice(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setNotice(""), 2600);
  }

  function changeRole(nextRole) {
    setMenuOpen(false);

    if (nextRole === "Admin") {
      const pin = window.prompt("Enter administrator PIN to open Admin Console:");
      if (pin !== "zxcvbnm") {
        setAdminAuthenticated(false);
        notify("Admin access denied. Incorrect PIN.");
        return;
      }
      setAdminAuthenticated(true);
      setRole("Admin");
      setPage("Admin Console");
      setAdminTab("Dashboard");
      notify("Administrator access granted.");
      return;
    }

    setAdminAuthenticated(false);
    setRole(nextRole);
    setPage(nextRole === "Buyer" ? "Marketplace" : "Overview");
  }

  function addListing(event) {
    event.preventDefault();
    if (role !== "Seller") {
      notify("Only seller accounts can publish material listings.");
      return;
    }
    if (!form.name.trim() || !form.location.trim() || Number(form.quantity) <= 0 || Number(form.price) <= 0) {
      notify("Please enter valid listing details.");
      return;
    }
    const item = {
      ...form,
      name: form.name.trim(),
      location: form.location.trim(),
      id: Date.now(),
      quantity: Number(form.quantity),
      price: Number(form.price),
      seller: "Kumar",
      owner: "Kumar",
      status: "Available"
    };
    setListings(previous => [item, ...previous]);
    setPoints(value => value + 10);
    setForm({ name: "", category: "Plastic", quantity: "", price: "", location: "" });
    setShowForm(false);
    notify("Listing added! +10 reward points earned.");
  }

  function createRequest(item) {
    if (role !== "Buyer") {
      notify("Switch to Buyer view to request recyclable materials.");
      return;
    }
    const currentItem = listings.find(listing => listing.id === item.id);
    if (!currentItem || Number(currentItem.quantity) <= 0) {
      notify("This item is no longer available.");
      return;
    }

    const requestedText = window.prompt(
      `Available: ${currentItem.quantity} kg\nEnter quantity to request (kg):`,
      String(Math.min(5, Number(currentItem.quantity)))
    );
    if (requestedText === null) return;

    const quantity = Number(requestedText);
    if (!Number.isFinite(quantity) || quantity <= 0 || quantity > Number(currentItem.quantity)) {
      notify(`Enter a quantity between 1 and ${currentItem.quantity} kg.`);
      return;
    }

    const request = {
      id: "RH-" + Date.now().toString().slice(-8),
      listingId: currentItem.id,
      item: currentItem.name,
      category: currentItem.category,
      seller: currentItem.seller,
      buyer: "Kumar",
      quantity,
      unitPrice: Number(currentItem.price),
      totalAmount: quantity * Number(currentItem.price),
      status: "Pending",
      date: new Date().toLocaleDateString("en-IN")
    };

    // Reserve the requested stock immediately to prevent another buyer
    // from requesting the same quantity in this browser demo.
    setListings(previous => previous.map(listing =>
      listing.id === currentItem.id
        ? {
            ...listing,
            quantity: Number(listing.quantity) - quantity,
            status: Number(listing.quantity) - quantity === 0 ? "Sold Out" : "Available"
          }
        : listing
    ));
    setRequests(previous => [request, ...previous]);
    notify(`Request ${request.id} submitted. ${quantity} kg reserved.`);
    setPage("Requests");
  }

  function updateRequest(id, status) {
    if (role !== "Admin" || !adminAuthenticated) {
      notify("Only an authenticated administrator can update request status.");
      return;
    }

    const old = requests.find(item => item.id === id);
    if (!old || old.status === status) return;
    if (old.status === "Completed" || old.status === "Cancelled") {
      notify("Completed or cancelled requests are locked.");
      return;
    }

    setRequests(previous => previous.map(item =>
      item.id === id ? { ...item, status, updatedAt: new Date().toLocaleString("en-IN") } : item
    ));

    // If admin cancels a request, return its reserved quantity to the listing.
    if (status === "Cancelled" && old.status !== "Cancelled" && old.listingId) {
      setListings(previous => previous.map(listing =>
        listing.id === old.listingId
          ? { ...listing, quantity: Number(listing.quantity) + Number(old.quantity), status: "Available" }
          : listing
      ));
    }

    if (status === "Completed" && old.status !== "Completed") {
      setPoints(value => value + 50);
      notify("Collection completed! +50 reward points.");
      return;
    }
    notify("Request status updated by admin.");
  }

  function removeListing(id) {
    const listing = listings.find(item => item.id === id);
    if (role !== "Admin" && listing?.seller !== "Kumar") {
      notify("You can remove only your own listings.");
      return;
    }
    if (!window.confirm("Remove this listing from the marketplace?")) return;
    setListings(previous => previous.filter(item => item.id !== id));
    notify("Listing removed.");
  }

  function toggleUser(id) {
    setUsers(previous =>
      previous.map(user =>
        user.id === id ? { ...user, status: user.status === "Active" ? "Suspended" : "Active" } : user
      )
    );
    notify("User account status updated.");
  }

  const normalNav = [
    { label: "Overview", icon: "⌂" },
    { label: "Marketplace", icon: "⌕" },
    { label: "My Listings", icon: "▤" },
    { label: "Requests", icon: "⇄" },
    { label: "Collections", icon: "◷" },
    { label: "Rewards", icon: "✧" },
    { label: "Analytics", icon: "▥" }
  ];

  const adminNav = [
    { label: "Dashboard", icon: "▦" },
    { label: "User Management", icon: "♙" },
    { label: "All Listings", icon: "▤" },
    { label: "All Requests", icon: "⇄" },
    { label: "Collections", icon: "◷" },
    { label: "Rewards", icon: "✧" },
    { label: "Reports", icon: "▥" },
    { label: "Settings", icon: "⚙" }
  ];

  const admin = role === "Admin" && adminAuthenticated;
  const workspaceNav = role === "Buyer"
    ? normalNav.filter(item => item.label !== "My Listings")
    : normalNav;
  const myListings = listings.filter(item => item.seller === "Kumar");
  const visibleRequests = role === "Buyer"
    ? requests.filter(item => item.buyer === "Kumar")
    : requests.filter(item => item.seller === "Kumar" || !item.seller);

  return (
    <>
      <style>{RECYCLEHUB_STYLES}</style>
      <div className="rh-app">
      <aside className={`rh-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="rh-brand">
          <div className="rh-logo">R</div>
          <div>
            <strong>
              ReCycle<span>Hub</span>
            </strong>
            <small>WASTE EXCHANGE PLATFORM</small>
          </div>
        </div>

        <div className="rh-workspace-label">{admin ? "ADMINISTRATION" : "WORKSPACE"}</div>

        <nav className="rh-navigation">
          {(admin ? adminNav : workspaceNav).map(item => {
            const selected = admin ? adminTab === item.label : page === item.label;
            return (
              <button
                key={item.label}
                className={`rh-nav-item ${selected ? "selected" : ""}`}
                onClick={() => {
                  admin ? setAdminTab(item.label) : setPage(item.label);
                  setMenuOpen(false);
                }}
              >
                <span>{item.icon}</span>
                {item.label}
                {item.label === "Requests" && active > 0 && !admin && <b>{active}</b>}
                {item.label === "All Requests" && active > 0 && admin && <b>{active}</b>}
              </button>
            );
          })}
        </nav>

        <div className="rh-sidebar-bottom">
          <div className="rh-green-card">
            <span>🌱</span>
            <strong>Building a greener future</strong>
            <p>Every recycled item makes a difference.</p>
            <div className="rh-progress">
              <i />
            </div>
            <small>YOUR GREEN JOURNEY</small>
          </div>
          <div className="rh-profile">
            <div className="rh-avatar">VK</div>
            <div>
              <strong>Kumar</strong>
              <small>{role} account</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="rh-main">
        <header className="rh-topbar">
          <div className="rh-top-left">
            <button className="rh-menu-btn" onClick={() => setMenuOpen(v => !v)}>
              ☰
            </button>
            <div className="rh-breadcrumb">
              ReCycleHub <span>/</span> {admin ? "Admin Console" : page}
            </div>
          </div>
          <div className="rh-top-right">
            <span className="rh-live">
              <i /> System active
            </span>
            <select value={role} onChange={event => changeRole(event.target.value)}>
              <option value="Seller">Seller view</option>
              <option value="Buyer">Buyer view</option>
              <option value="Admin">Admin console</option>
            </select>
            <div className="rh-avatar">VK</div>
          </div>
        </header>

        <div className="rh-content">
          {admin ? (
            <AdminConsole
              tab={adminTab}
              setTab={setAdminTab}
              listings={listings}
              requests={requests}
              users={users}
              totalKg={totalKg}
              totalValue={totalValue}
              completed={completed}
              pending={pending}
              active={active}
              points={points}
              updateRequest={updateRequest}
              removeListing={removeListing}
              toggleUser={toggleUser}
              notify={notify}
            />
          ) : (
            <UserWorkspace
              page={page}
              setPage={setPage}
              role={role}
              listings={listings}
              myListings={myListings}
              requests={visibleRequests}
              filteredListings={filteredListings.filter(item => Number(item.quantity) > 0)}
              category={category}
              setCategory={setCategory}
              query={query}
              setQuery={setQuery}
              sortBy={sortBy}
              setSortBy={setSortBy}
              points={points}
              totalKg={totalKg}
              totalValue={totalValue}
              active={active}
              completed={completed}
              showForm={() => setShowForm(true)}
              createRequest={createRequest}
              updateRequest={updateRequest}
              removeListing={removeListing}
            />
          )}
        </div>
      </main>

      {showForm && (
        <div className="rh-overlay" onMouseDown={event => event.target === event.currentTarget && setShowForm(false)}>
          <form className="rh-modal" onSubmit={addListing}>
            <div className="rh-modal-head">
              <div>
                <span className="rh-kicker">SELLER WORKSPACE</span>
                <h2>Add material listing</h2>
                <p>Enter the details of your recyclable material.</p>
              </div>
              <button type="button" onClick={() => setShowForm(false)}>
                ×
              </button>
            </div>
            <label>
              Material name
              <input
                required
                placeholder="Example: Plastic bottles"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <div className="rh-form-grid">
              <label>
                Category
                <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                  <option>Plastic</option>
                  <option>Paper</option>
                  <option>Metal</option>
                  <option>E-Waste</option>
                  <option>Glass</option>
                </select>
              </label>
              <label>
                Quantity (kg)
                <input
                  required
                  type="number"
                  min="1"
                  value={form.quantity}
                  onChange={e => setForm({ ...form, quantity: e.target.value })}
                />
              </label>
              <label>
                Price per kg (₹)
                <input
                  required
                  type="number"
                  min="1"
                  value={form.price}
                  onChange={e => setForm({ ...form, price: e.target.value })}
                />
              </label>
              <label>
                Location
                <input
                  required
                  value={form.location}
                  onChange={e => setForm({ ...form, location: e.target.value })}
                  placeholder="Your area"
                />
              </label>
            </div>
            <div className="rh-modal-actions">
              <button type="button" className="rh-secondary" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button className="rh-primary">Publish listing</button>
            </div>
          </form>
        </div>
      )}

      {notice && <div className="rh-toast">✓ &nbsp;{notice}</div>}
      </div>
    </>
  );
}

function AdminConsole({
  tab,
  setTab,
  listings,
  requests,
  users,
  totalKg,
  totalValue,
  completed,
  pending,
  active,
  points,
  updateRequest,
  removeListing,
  toggleUser,
  notify
}) {
  return (
    <div className="rh-admin">
      <div className="rh-admin-banner">
        <div>
          <span className="rh-admin-tag">✦ CONTROL CENTRE / ADMINISTRATOR</span>
          <h1>Admin Console</h1>
          <p>Manage your ReCycleHub platform from one central workspace.</p>
        </div>
        <div className="rh-admin-badge">
          <span>⚙</span>
          <div>
            <strong>Administrator</strong>
            <small>Full demo access</small>
          </div>
        </div>
      </div>

      <div className="rh-admin-tabs">
        {["Dashboard", "User Management", "All Listings", "All Requests", "Collections", "Rewards", "Reports", "Settings"].map(
          name => (
            <button className={tab === name ? "active" : ""} key={name} onClick={() => setTab(name)}>
              {name}
            </button>
          )
        )}
      </div>

      {tab === "Dashboard" && (
        <>
          <div className="rh-page-heading">
            <div>
              <span className="rh-kicker">PLATFORM OVERVIEW</span>
              <h2>Dashboard overview</h2>
              <p>Here's the latest activity across your platform.</p>
            </div>
            <span className="rh-date-chip">● Live platform data</span>
          </div>
          <div className="rh-stat-grid">
            <AdminStat icon="♙" label="Registered users" value={users.length} color="purple" note="Buyer and seller accounts" />
            <AdminStat icon="♻" label="Total listings" value={listings.length} color="green" note={`${totalKg} kg listed materials`} />
            <AdminStat icon="⇄" label="Total requests" value={requests.length} color="orange" note={`${pending} awaiting action`} />
            <AdminStat icon="✓" label="Completed collections" value={completed} color="blue" note="Successfully completed" />
          </div>
          <div className="rh-admin-grid">
            <section className="rh-card">
              <div className="rh-card-heading">
                <div>
                  <h3>Platform activity</h3>
                  <p>Current operational summary</p>
                </div>
                <span className="rh-status-tag">LIVE</span>
              </div>
              <div className="rh-overview-list">
                <OverviewRow label="Total material quantity" value={`${totalKg} kg`} />
                <OverviewRow label="Estimated inventory value" value={currency(totalValue)} />
                <OverviewRow label="Active requests" value={active} />
                <OverviewRow label="Pending requests" value={pending} />
                <OverviewRow label="Registered accounts" value={users.length} />
                <OverviewRow label="Reward points balance" value={`${points} pts`} />
              </div>
            </section>
            <section className="rh-card">
              <div className="rh-card-heading">
                <div>
                  <h3>Request distribution</h3>
                  <p>Requests by current status</p>
                </div>
              </div>
              {["Pending", "Pickup Scheduled", "In Transit", "Completed"].map(status => {
                const count = requests.filter(item => item.status === status).length;
                const percent = requests.length ? (count / requests.length) * 100 : 0;
                return (
                  <div className="rh-distribution" key={status}>
                    <div>
                      <span>{status}</span>
                      <strong>{count}</strong>
                    </div>
                    <div className="rh-bar">
                      <i style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                );
              })}
            </section>
          </div>
          <section className="rh-card rh-table-card">
            <div className="rh-card-heading">
              <div>
                <h3>Latest requests</h3>
                <p>Most recent buyer transactions</p>
              </div>
              <button className="rh-link" onClick={() => setTab("All Requests")}>
                View all →
              </button>
            </div>
            <RequestTable requests={requests.slice(0, 5)} updateRequest={updateRequest} editable />
          </section>
        </>
      )}

      {tab === "User Management" && (
        <>
          <PageHeading
            kicker="ACCOUNT ADMINISTRATION"
            title="User management"
            subtitle="Review and manage registered buyer and seller accounts."
          />
          <div className="rh-stat-grid three">
            <AdminStat icon="♙" label="All accounts" value={users.length} color="purple" />
            <AdminStat icon="✓" label="Active accounts" value={users.filter(u => u.status === "Active").length} color="green" />
            <AdminStat icon="⊘" label="Suspended accounts" value={users.filter(u => u.status === "Suspended").length} color="orange" />
          </div>
          <section className="rh-card rh-table-card">
            <div className="rh-card-heading">
              <div>
                <h3>Registered users</h3>
                <p>Demo account directory</p>
              </div>
            </div>
            <div className="rh-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>USER</th>
                    <th>EMAIL</th>
                    <th>ROLE</th>
                    <th>STATUS</th>
                    <th>ADMIN ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id}>
                      <td>
                        <strong>{user.name}</strong>
                      </td>
                      <td>{user.email}</td>
                      <td>
                        <span className="rh-role-chip">{user.role}</span>
                      </td>
                      <td>
                        <Status status={user.status} />
                      </td>
                      <td>
                        <button className="rh-action-button" onClick={() => toggleUser(user.id)}>
                          {user.status === "Active" ? "Suspend" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <p className="rh-footnote">
            These are sample records for this frontend demonstration. Real user accounts must come from your backend database.
          </p>
        </>
      )}

      {tab === "All Listings" && (
        <>
          <PageHeading
            kicker="MARKETPLACE CONTROL"
            title="All material listings"
            subtitle="Review, monitor and remove marketplace listings."
          />
          <div className="rh-stat-grid three">
            <AdminStat icon="▤" label="Total listings" value={listings.length} color="purple" />
            <AdminStat icon="♻" label="Total quantity" value={`${totalKg} kg`} color="green" />
            <AdminStat icon="₹" label="Estimated value" value={currency(totalValue)} color="orange" />
          </div>
          <section className="rh-card rh-table-card">
            <div className="rh-card-heading">
              <div>
                <h3>Marketplace inventory</h3>
                <p>All material listings currently stored in this browser</p>
              </div>
            </div>
            <ListingTable listings={listings} removeListing={removeListing} />
          </section>
        </>
      )}

      {tab === "All Requests" && (
        <>
          <PageHeading
            kicker="TRANSACTION MANAGEMENT"
            title="All buyer requests"
            subtitle="View every request and manage its collection status."
          />
          <div className="rh-stat-grid three">
            <AdminStat icon="⇄" label="Total requests" value={requests.length} color="purple" />
            <AdminStat icon="◷" label="Awaiting action" value={pending} color="orange" />
            <AdminStat icon="✓" label="Completed" value={completed} color="green" />
          </div>
          <section className="rh-card rh-table-card">
            <div className="rh-card-heading">
              <div>
                <h3>Request records</h3>
                <p>Update request status directly from this table.</p>
              </div>
            </div>
            <RequestTable requests={requests} updateRequest={updateRequest} editable />
          </section>
        </>
      )}

      {tab === "Collections" && (
        <>
          <PageHeading
            kicker="LOGISTICS CONTROL"
            title="Collection management"
            subtitle="Monitor scheduled, in-transit and completed collections."
          />
          <div className="rh-collection-grid">
            {requests.map(request => (
              <div className="rh-card rh-collection" key={request.id}>
                <div className="rh-collection-top">
                  <span>{request.id}</span>
                  <Status status={request.status} />
                </div>
                <h3>{request.item}</h3>
                <p>Buyer: {request.buyer}</p>
                <p>Quantity: {request.quantity} kg</p>
                <label>
                  Update collection status
                  <select value={request.status} onChange={e => updateRequest(request.id, e.target.value)}>
                    <option>Pending</option>
                    <option>Pickup Scheduled</option>
                    <option>In Transit</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </label>
              </div>
            ))}
          </div>
          {requests.length === 0 && <EmptyState title="No collections found" text="New buyer requests will appear here." />}
        </>
      )}

      {tab === "Rewards" && (
        <>
          <PageHeading
            kicker="REWARDS ADMINISTRATION"
            title="Rewards management"
            subtitle="Review reward activity and points in the demo platform."
          />
          <div className="rh-reward-admin">
            <div>
              <span>✧ TOTAL DEMO POINTS</span>
              <strong>{points.toLocaleString("en-IN")}</strong>
              <small>Points currently stored in this browser</small>
            </div>
            <div className="rh-reward-symbol">✦</div>
          </div>
          <div className="rh-stat-grid three">
            <AdminStat icon="♙" label="Reward accounts" value={users.length} color="purple" />
            <AdminStat icon="✓" label="Completed collections" value={completed} color="green" />
            <AdminStat icon="✧" label="Points per completion" value="50 pts" color="orange" />
          </div>
          <section className="rh-card">
            <h3>Reward rules preview</h3>
            <div className="rh-overview-list">
              <OverviewRow label="Successful collection" value="+50 points" />
              <OverviewRow label="Add a new listing" value="+10 points" />
              <OverviewRow label="Reward wallet" value="Browser storage" />
            </div>
            <p className="rh-footnote">
              For a production rewards system, calculate points on the server after verifying a collection.
            </p>
          </section>
        </>
      )}

      {tab === "Reports" && (
        <>
          <PageHeading
            kicker="BUSINESS INTELLIGENCE"
            title="Reports & analytics"
            subtitle="A snapshot of the current marketplace data."
          />
          <div className="rh-stat-grid three">
            <AdminStat icon="♻" label="Materials listed" value={listings.length} color="green" />
            <AdminStat icon="⚖" label="Material quantity" value={`${totalKg} kg`} color="blue" />
            <AdminStat icon="₹" label="Estimated value" value={currency(totalValue)} color="orange" />
          </div>
          <div className="rh-admin-grid">
            <section className="rh-card">
              <h3>Category report</h3>
              {["Plastic", "Paper", "Metal", "E-Waste", "Glass"].map(name => {
                const quantity = listings
                  .filter(item => item.category === name)
                  .reduce((sum, item) => sum + Number(item.quantity), 0);
                const pct = totalKg ? (quantity / totalKg) * 100 : 0;
                return (
                  <div className="rh-distribution" key={name}>
                    <div>
                      <span>{name}</span>
                      <strong>{quantity} kg</strong>
                    </div>
                    <div className="rh-bar">
                      <i style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </section>
            <section className="rh-card">
              <h3>Request report</h3>
              {["Pending", "Pickup Scheduled", "In Transit", "Completed"].map(status => (
                <OverviewRow
                  key={status}
                  label={status}
                  value={requests.filter(item => item.status === status).length}
                />
              ))}
            </section>
          </div>
          <button
            className="rh-primary rh-export"
            onClick={() => {
              const csv = [
                "Material,Category,Quantity,Price,Seller,Location,Status",
                ...listings.map(x =>
                  [x.name, x.category, x.quantity, x.price, x.seller, x.location, x.status]
                    .map(v => `"${String(v).replaceAll('"', '""')}"`)
                    .join(",")
                )
              ].join("\n");
              const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
              const a = document.createElement("a");
              a.href = url;
              a.download = "recyclehub-listings-report.csv";
              a.click();
              URL.revokeObjectURL(url);
              notify("Listings report exported.");
            }}
          >
            ↓ Export listings CSV
          </button>
        </>
      )}

      {tab === "Settings" && (
        <>
          <PageHeading
            kicker="PLATFORM CONFIGURATION"
            title="Admin settings"
            subtitle="Review platform configuration and demo controls."
          />
          <section className="rh-card rh-settings">
            <h3>Platform information</h3>
            <OverviewRow label="Platform name" value="ReCycleHub" />
            <OverviewRow label="Application version" value="3.1 Frontend Demo" />
            <OverviewRow label="Storage" value="Browser localStorage" />
            <OverviewRow label="Backend connection" value="Not connected" />
            <OverviewRow label="Authentication" value="Demo role switcher" />
          </section>
          <section className="rh-card rh-settings">
            <h3>Data management</h3>
            <p>Reset the local demo data to its original sample records. This action cannot be undone.</p>
            <button
              className="rh-danger"
              onClick={() => {
                if (window.confirm("Reset all ReCycleHub demo data in this browser?")) {
                  localStorage.removeItem("rh3_listings");
                  localStorage.removeItem("rh3_requests");
                  localStorage.removeItem("rh3_users");
                  localStorage.removeItem("rh3_points");
                  window.location.reload();
                }
              }}
            >
              Reset demo data
            </button>
          </section>
          <div className="rh-warning">
            Security note: this Admin Console is a frontend demonstration. It does not provide secure admin authentication or server-side access control.
          </div>
        </>
      )}
    </div>
  );
}

function UserWorkspace({
  page,
  setPage,
  role,
  listings,
  myListings,
  requests,
  filteredListings,
  category,
  setCategory,
  query,
  setQuery,
  sortBy,
  setSortBy,
  points,
  totalKg,
  totalValue,
  active,
  completed,
  showForm,
  createRequest,
  updateRequest,
  removeListing
}) {
  return (
    <>
      {page === "Overview" && (
        <>
          <PageHeading
            kicker="YOUR RECYCLING WORKSPACE"
            title="Welcome back, Sir!"
            subtitle="Here's your ReCycleHub activity at a glance."
            action={
              <button className="rh-primary" onClick={showForm}>
                ＋ Add material
              </button>
            }
          />
          <div className="rh-hero">
            <div>
              <span>♻ THE CIRCULAR ECONOMY STARTS HERE</span>
              <h2>
                Give your waste
                <br />
                <em>a second life.</em>
              </h2>
              <p>Connect with recycling partners, exchange materials and build a cleaner tomorrow.</p>
              <button onClick={() => setPage("Marketplace")}>Explore marketplace →</button>
            </div>
            <div className="rh-hero-art">
              ♻<span>🌿</span>
            </div>
          </div>
          <div className="rh-stat-grid">
            <AdminStat icon="▤" label="Material listings" value={listings.length} color="green" note="Available platform listings" />
            <AdminStat icon="⚖" label="Material quantity" value={`${totalKg} kg`} color="blue" note="Total listed quantity" />
            <AdminStat icon="⇄" label="Active requests" value={active} color="orange" note="Awaiting completion" />
            <AdminStat icon="✧" label="Reward points" value={points} color="purple" note="Your demo reward wallet" />
          </div>
          <div className="rh-card">
            <div className="rh-card-heading">
              <div>
                <h3>Recent materials</h3>
                <p>Explore the latest listings</p>
              </div>
              <button className="rh-link" onClick={() => setPage("Marketplace")}>
                Marketplace →
              </button>
            </div>
            <ListingTable listings={listings.slice(0, 5)} removeListing={removeListing} />
          </div>
          <div className="rh-card rh-summary-card">
            <h3>Your recycling impact</h3>
            <OverviewRow label="Estimated inventory value" value={currency(totalValue)} />
            <OverviewRow label="Completed requests" value={completed} />
            <OverviewRow label="Reward balance" value={`${points} pts`} />
          </div>
        </>
      )}

      {page === "Marketplace" && (
        <>
          <PageHeading
            kicker="DISCOVER MATERIALS"
            title="Recycling market"
            subtitle="Find recyclable materials available from your community."
          />
          <div className="rh-search">
            <input
              placeholder="Search material, seller, or location..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <select value={category} onChange={e => setCategory(e.target.value)}>
              {["All", "Plastic", "Paper", "Metal", "E-Waste", "Glass"].map(x => (
                <option key={x}>{x}</option>
              ))}
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="qty-desc">Highest Quantity</option>
            </select>
          </div>
          <div className="rh-market-grid">
            {filteredListings.map(item => (
              <div className="rh-market-card" key={item.id}>
                <div className="rh-market-emoji">
                  {item.category === "Plastic"
                    ? "♻️"
                    : item.category === "Paper"
                    ? "📰"
                    : item.category === "Metal"
                    ? "🔩"
                    : "📦"}
                </div>
                <span className="rh-available">Available</span>
                <small>{item.category}</small>
                <h3>{item.name}</h3>
                <p>⌖ {item.location}</p>
                <div className="rh-market-bottom">
                  <strong>
                    {currency(item.price)} <small>/ kg</small>
                  </strong>
                  {role === "Buyer" ? <button onClick={() => createRequest(item)}>Request</button> : <small>Buyer access required</small>}
                </div>
                <p>
                  {item.quantity} kg · Listed by {item.seller}
                </p>
              </div>
            ))}
          </div>
          {filteredListings.length === 0 && <EmptyState title="No materials found" text="Try another search or category." />}
        </>
      )}

      {page === "My Listings" && (
        <>
          <PageHeading
            kicker="SELLER WORKSPACE"
            title="My material listings"
            subtitle="Manage your recyclable material listings."
            action={
              <button className="rh-primary" onClick={showForm}>
                ＋ Add listing
              </button>
            }
          />
          <div className="rh-card rh-table-card">
            <ListingTable listings={myListings} removeListing={removeListing} />
          </div>
        </>
      )}

      {page === "Requests" && (
        <>
          <PageHeading
            kicker="TRANSACTION CENTRE"
            title={role === "Buyer" ? "My requests" : "Requests on my listings"}
            subtitle={role === "Buyer"
              ? "Monitor every material request you have submitted."
              : "Monitor buyer requests received for your listed materials."}
          />
          <div className="rh-card rh-table-card">
            <RequestTable requests={requests} updateRequest={updateRequest} />
          </div>
        </>
      )}

      {page === "Collections" && (
        <>
          <PageHeading
            kicker="COLLECTION TRACKING"
            title="My collections"
            subtitle="Track the status of material collections."
          />
          <div className="rh-collection-grid">
            {requests.map(r => (
              <div className="rh-card rh-collection" key={r.id}>
                <div className="rh-collection-top">
                  <span>{r.id}</span>
                  <Status status={r.status} />
                </div>
                <h3>{r.item}</h3>
                <p>
                  {r.buyer} · {r.quantity} kg
                </p>
                <div className="rh-request-readonly">
                  <span>Collection status</span>
                  <Status status={r.status} />
                  <small>Only the administrator can change this status.</small>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {page === "Rewards" && (
        <>
          <PageHeading
            kicker="REWARDS PROGRAMME"
            title="Your green rewards"
            subtitle="Earn points when recycling collections are completed."
          />
          <div className="rh-reward-admin">
            <div>
              <span>✧ YOUR REWARD BALANCE</span>
              <strong>{points.toLocaleString("en-IN")}</strong>
              <small>Points stored in this browser demo</small>
            </div>
            <div className="rh-reward-symbol">✦</div>
          </div>
          <div className="rh-card">
            <h3>How to earn points</h3>
            <OverviewRow label="Complete a collection" value="+50 points" />
            <OverviewRow label="Add a new listing" value="+10 points" />
            <OverviewRow label="Redeem rewards" value="Coming in future version" />
          </div>
        </>
      )}

      {page === "Analytics" && (
        <>
          <PageHeading
            kicker="YOUR ACTIVITY"
            title="Recycling analytics"
            subtitle="An overview of current materials and requests."
          />
          <div className="rh-stat-grid">
            <AdminStat icon="♻" label="Listed materials" value={listings.length} color="green" />
            <AdminStat icon="⚖" label="Total quantity" value={`${totalKg} kg`} color="blue" />
            <AdminStat icon="₹" label="Estimated value" value={currency(totalValue)} color="orange" />
            <AdminStat icon="✓" label="Completed requests" value={completed} color="purple" />
          </div>
          <div className="rh-card">
            <h3>Material categories</h3>
            {["Plastic", "Paper", "Metal", "E-Waste", "Glass"].map(name => {
              const quantity = listings
                .filter(item => item.category === name)
                .reduce((sum, item) => sum + item.quantity, 0);
              const percent = totalKg ? (quantity / totalKg) * 100 : 0;
              return (
                <div className="rh-distribution" key={name}>
                  <div>
                    <span>{name}</span>
                    <strong>{quantity} kg</strong>
                  </div>
                  <div className="rh-bar">
                    <i style={{ width: `${percent}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

function PageHeading({ kicker, title, subtitle, action }) {
  return (
    <div className="rh-page-heading">
      <div>
        <span className="rh-kicker">{kicker}</span>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function AdminStat({ icon, label, value, color, note }) {
  return (
    <div className="rh-stat">
      <div className={`rh-stat-icon ${color}`}>{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note || "Current platform data"}</small>
    </div>
  );
}

function OverviewRow({ label, value }) {
  return (
    <div className="rh-overview-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Status({ status }) {
  const style =
    status === "Completed" || status === "Active"
      ? "success"
      : status === "Pending" || status === "Suspended"
      ? "warning"
      : "info";
  return <span className={`rh-status ${style}`}>{status}</span>;
}

function ListingTable({ listings, removeListing }) {
  return (
    <div className="rh-table-wrap">
      <table>
        <thead>
          <tr>
            <th>MATERIAL</th>
            <th>CATEGORY</th>
            <th>SELLER</th>
            <th>QUANTITY</th>
            <th>PRICE / KG</th>
            <th>STATUS</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {listings.map(item => (
            <tr key={item.id}>
              <td>
                <strong>{item.name}</strong>
              </td>
              <td>{item.category}</td>
              <td>{item.seller}</td>
              <td>{item.quantity} kg</td>
              <td>{currency(item.price)}</td>
              <td>
                <Status status={item.status} />
              </td>
              <td>
                <button className="rh-action-button" onClick={() => removeListing(item.id)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {listings.length === 0 && <EmptyState title="No listings found" text="New material listings will appear here." />}
    </div>
  );
}

function RequestTable({ requests, updateRequest, editable = false }) {
  return (
    <div className="rh-table-wrap">
      <table>
        <thead>
          <tr>
            <th>REQUEST ID</th>
            <th>MATERIAL</th>
            <th>BUYER</th>
            <th>SELLER</th>
            <th>QUANTITY</th>
            <th>DATE</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(item => (
            <tr key={item.id}>
              <td>
                <strong>{item.id}</strong>
              </td>
              <td>{item.item}</td>
              <td>{item.buyer}</td>
              <td>{item.seller || "—"}</td>
              <td>
                {item.quantity} kg
                {item.unitPrice ? <small className="rh-table-subtext"> · {currency(item.totalAmount || item.quantity * item.unitPrice)}</small> : null}
              </td>
              <td>{item.date}</td>
              <td>
                {editable ? (
                  <select
                    className="rh-status-select"
                    value={item.status}
                    onChange={e => updateRequest(item.id, e.target.value)}
                  >
                    <option>Pending</option>
                    <option>Pickup Scheduled</option>
                    <option>In Transit</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                ) : (
                  <div className="rh-request-readonly">
                    <Status status={item.status} />
                    <small>Admin-managed</small>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {requests.length === 0 && <EmptyState title="No requests yet" text="Buyer requests will appear here." />}
    </div>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="rh-empty">
      <span>♻</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}