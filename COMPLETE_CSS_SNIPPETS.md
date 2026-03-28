# Complete CSS Snippets for Mobile Responsiveness

Copy these snippets into the respective CSS files to implement mobile responsiveness.

---

## 1. src/index.css - Mobile Base Styles

Add these CSS rules after the existing `.btn` definitions:

```css
/* ===== TOUCH-FRIENDLY SIZING FOR MOBILE ===== */

@media (max-width: 767px) {
  /* Touch target minimum sizing */
  .btn {
    padding: 12px 20px;
    font-size: 16px;
    min-width: 44px;
    min-height: 44px;
  }

  .btn-mini {
    padding: 8px 12px;
    min-height: 36px;
    font-size: 14px;
  }

  /* Prevent iOS auto-zoom on input focus */
  input[type="text"],
  input[type="number"],
  input[type="password"] {
    padding: 12px 16px;
    font-size: 16px;
    min-height: 44px;
  }

  /* Improve readability */
  body {
    font-size: 14px;
    line-height: 1.6;
    -webkit-text-size-adjust: 100%;
  }
}

/* Very small mobile - adjust typography */
@media (max-width: 479px) {
  h1 {
    font-size: 20px;
    line-height: 1.2;
  }

  h2 {
    font-size: 16px;
    line-height: 1.3;
  }

  h3 {
    font-size: 14px;
    line-height: 1.4;
  }

  p, span, label {
    font-size: 14px;
    line-height: 1.5;
  }
}

/* ===== NOTCH & SAFE AREA SUPPORT ===== */

@supports (padding: max(0px)) {
  body {
    padding-left: max(0px, env(safe-area-inset-left));
    padding-right: max(0px, env(safe-area-inset-right));
  }

  .main-content {
    padding-bottom: max(12px, env(safe-area-inset-bottom));
  }
}
```

---

## 2. src/App.css - Layout Stacking

Replace existing media queries with:

```css
/* ===== TABLET LAYOUT (768-1023px) ===== */

@media (max-width: 1023px) {
  .layout {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

/* ===== MOBILE LAYOUT (< 768px) ===== */

@media (max-width: 767px) {
  /* Header adjustments */
  .app-header {
    padding: 12px 16px;
    min-height: 56px;
  }

  .header-left h1 {
    font-size: 24px;
    font-weight: 800;
  }

  .header-controls {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .desktop-controls {
    display: none;
  }

  .mobile-controls {
    display: flex;
  }

  /* Main layout stacking */
  .layout {
    grid-template-columns: 1fr;
    gap: 0;
    padding: 0;
    max-width: 100%;
  }

  .leaderboard-section,
  .manager-section {
    padding: 16px;
    border-radius: 8px;
    box-shadow: none;
    margin-bottom: 12px;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
  }

  .dark .leaderboard-section,
  .dark .manager-section {
    border-top-color: rgba(255, 255, 255, 0.1);
  }

  .manager-section {
    max-height: none;
    overflow-y: visible;
  }

  .manager-section::-webkit-scrollbar {
    display: none;
  }

  /* Content header adjustments */
  .main-content {
    padding: 12px;
  }

  .content-header {
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
    align-items: flex-start;
  }

  .content-header h2 {
    font-size: 18px;
    width: 100%;
  }

  .content-header .btn {
    width: 100%;
  }

  /* Theme toggle sizing */
  .theme-toggle {
    min-height: 44px;
    min-width: 44px;
    padding: 8px;
  }

  .btn-primary:not(.btn-mini) {
    width: 100%;
    justify-content: center;
  }
}

/* ===== VERY SMALL MOBILE (< 480px) ===== */

@media (max-width: 479px) {
  .app-header {
    padding: 8px 12px;
  }

  .header-left h1 {
    font-size: 20px;
  }

  .main-content {
    padding: 8px;
  }

  .leaderboard-section,
  .manager-section {
    padding: 12px;
    margin-bottom: 8px;
  }

  .content-header {
    padding: 8px 0;
  }

  .content-header h2 {
    font-size: 16px;
  }
}
```

---

## 3. src/styles/mobile-menu.css - NEW FILE

Create this file with complete mobile menu styles:

```css
/* Mobile Menu Drawer */

.mobile-menu {
  display: none;
  position: relative;
}

@media (max-width: 767px) {
  .mobile-menu {
    display: block;
  }

  /* Hamburger menu button */
  .menu-toggle {
    background: transparent;
    border: none;
    color: white;
    cursor: pointer;
    padding: 8px;
    min-height: 44px;
    min-width: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s ease;
    border-radius: 6px;
  }

  .menu-toggle:active {
    background: rgba(255, 255, 255, 0.1);
  }

  /* Overlay backdrop */
  .menu-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 998;
    animation: fadeIn 0.2s ease-out;
  }

  /* Slide-in drawer */
  .menu-drawer {
    position: fixed;
    top: 0;
    right: 0;
    width: 280px;
    max-width: 85%;
    height: 100%;
    background: var(--current-bg-alt);
    overflow-y: auto;
    z-index: 999;
    animation: slideInRight 0.3s ease-out;
    display: flex;
    flex-direction: column;
    box-shadow: -2px 0 8px rgba(0, 0, 0, 0.15);
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slideInRight {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
    }
  }

  /* Menu header with close button */
  .menu-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    flex-shrink: 0;
    min-height: 44px;
  }

  .dark .menu-header {
    border-bottom-color: rgba(255, 255, 255, 0.1);
  }

  .menu-header h3 {
    font-size: 16px;
    font-weight: 700;
    color: var(--current-text);
    margin: 0;
  }

  /* Close button in header */
  .menu-close {
    background: transparent;
    border: none;
    color: var(--current-text);
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 6px;
    min-height: 44px;
    min-width: 44px;
    transition: background 0.2s ease;
  }

  .menu-close:active {
    background: rgba(0, 0, 0, 0.05);
  }

  .dark .menu-close:active {
    background: rgba(255, 255, 255, 0.1);
  }

  /* Menu content area */
  .menu-content {
    flex: 1;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow-y: auto;
  }

  /* Admin panel adjustments in menu */
  .menu-content .admin-panel {
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }

  .menu-content .admin-badge,
  .menu-content .btn-admin-login,
  .menu-content .btn-logout,
  .menu-content .btn-test-mode {
    width: 100%;
    min-height: 44px;
    justify-content: center;
    padding: 12px 16px;
    font-size: 14px;
  }

  /* Theme toggle button in menu */
  .menu-theme-toggle {
    width: 100%;
    padding: 12px 16px;
    min-height: 44px;
    background: var(--primary);
    color: white;
    border: none;
    border-radius: var(--radius-md);
    cursor: pointer;
    font-weight: 600;
    font-size: 14px;
    transition: background 0.2s ease;
    margin-top: auto;
  }

  .menu-theme-toggle:active {
    background: var(--primary-dark);
  }

  /* Handle safe area on bottom */
  @supports (padding: max(0px)) {
    .menu-drawer {
      padding-bottom: env(safe-area-inset-bottom);
    }
  }
}

/* Very small mobile - full width drawer */
@media (max-width: 479px) {
  .menu-drawer {
    width: 100%;
    max-width: 100%;
  }
}

/* Desktop - hide mobile menu */
@media (min-width: 768px) {
  .mobile-menu {
    display: none !important;
  }
}
```

---

## 4. src/styles/admin-panel.css - Add Mobile Styles

Add to end of existing file:

```css
/* ===== MOBILE ADMIN PANEL ===== */

@media (max-width: 767px) {
  /* Stack admin elements vertically */
  .admin-panel {
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }

  /* Move login form to bottom sheet modal */
  .login-form {
    position: fixed !important;
    bottom: 0;
    left: 0;
    right: 0;
    top: auto;
    width: 100%;
    background: var(--current-bg-alt);
    padding: 20px;
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    z-index: 1001;
    flex-direction: column;
    margin-top: 0;
    gap: 12px;
    box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.15);
    animation: slideUpForm 0.3s ease-out;
    max-height: 90vh;
    overflow-y: auto;
  }

  @keyframes slideUpForm {
    from {
      transform: translateY(100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  /* Login form inputs */
  .login-form input {
    width: 100%;
    min-height: 44px;
    font-size: 16px;
    padding: 12px 16px;
  }

  .login-form .btn {
    width: 100%;
    min-height: 44px;
    justify-content: center;
    padding: 12px 16px;
    font-size: 14px;
  }

  /* Error message positioning */
  .error-message {
    position: static;
    width: 100%;
    margin-top: 8px;
  }

  /* Admin action buttons */
  .btn-admin-login,
  .btn-logout,
  .btn-test-mode {
    width: 100%;
    min-height: 44px;
    justify-content: center;
    padding: 12px 16px;
    font-size: 14px;
    border-radius: var(--radius-md);
  }

  /* Admin badge */
  .admin-badge {
    width: 100%;
    justify-content: center;
    padding: 12px 16px;
    min-height: 44px;
    font-size: 13px;
  }

  /* Safe area support on bottom sheet */
  @supports (padding: max(0px)) {
    .login-form {
      padding-bottom: max(20px, env(safe-area-inset-bottom));
    }
  }
}

/* Very small mobile */
@media (max-width: 479px) {
  .login-form {
    padding: 16px;
  }

  .btn-admin-login,
  .btn-logout,
  .btn-test-mode {
    padding: 10px 12px;
  }
}
```

---

## 5. src/styles/modal.css - Bottom Sheet Pattern

Add or replace the mobile media queries:

```css
/* ===== MODAL MOBILE IMPROVEMENTS ===== */

@media (max-width: 767px) {
  /* Convert to bottom sheet */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: flex-end;
    z-index: 1000;
    animation: fadeIn 0.2s ease-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  /* Bottom sheet styling */
  .modal {
    animation: slideUpModal 0.3s ease-out;
    border-radius: 16px 16px 0 0;
    max-height: 90vh;
    overflow-y: auto;
    width: 100%;
    max-width: none;
    position: relative;
  }

  @keyframes slideUpModal {
    from {
      transform: translateY(100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  /* Sticky header */
  .modal-header {
    padding: 16px;
    position: sticky;
    top: 0;
    background: var(--current-bg-alt);
    z-index: 10;
  }

  .modal-header h3 {
    font-size: 16px;
  }

  /* Close button touch target */
  .modal-close {
    min-height: 44px;
    min-width: 44px;
    padding: 8px;
  }

  /* Form layout */
  form {
    padding: 20px;
    gap: 14px;
  }

  /* Form input */
  .modal-input {
    font-size: 16px;
    padding: 14px 16px;
    min-height: 44px;
    width: 100%;
  }

  /* Stack buttons vertically */
  .modal-actions {
    flex-direction: column;
    gap: 10px;
    margin-top: 8px;
  }

  .modal-actions .btn {
    width: 100%;
    min-height: 44px;
    padding: 12px 16px;
    justify-content: center;
    font-size: 14px;
  }

  /* Safe area support */
  @supports (padding: max(0px)) {
    .modal {
      padding-bottom: max(20px, env(safe-area-inset-bottom));
    }

    .modal-actions {
      padding-bottom: env(safe-area-inset-bottom);
    }
  }
}

/* Very small mobile */
@media (max-width: 479px) {
  .modal-header {
    padding: 12px 16px;
  }

  .modal-header h3 {
    font-size: 14px;
  }

  form {
    padding: 16px;
  }
}
```

---

## 6. src/styles/round-manager.css - Add Mobile

Add to end of file:

```css
/* ===== ROUND MANAGER MOBILE ===== */

@media (max-width: 767px) {
  .round-manager h3 {
    font-size: 16px;
    margin-bottom: 8px;
  }

  /* Stack add-round input and button */
  .add-round {
    flex-direction: column;
    gap: 10px;
  }

  .add-round input {
    width: 100%;
    min-height: 44px;
    font-size: 16px;
    padding: 12px 16px;
  }

  .add-round .btn {
    width: 100%;
    min-height: 44px;
    justify-content: center;
  }

  /* Round header touch targets */
  .round-header {
    padding: 16px 12px;
    min-height: 44px;
    font-size: 15px;
  }

  /* Delete button touch target */
  .btn-delete-round {
    padding: 12px;
    min-width: 44px;
    min-height: 44px;
    margin-right: 4px;
  }

  /* Score input section */
  .round-scores {
    padding: 12px 16px;
    gap: 12px;
  }

  /* Empty state */
  .empty-state {
    padding: 20px;
    font-size: 14px;
  }
}

/* Very small mobile */
@media (max-width: 479px) {
  .round-manager h3 {
    font-size: 14px;
  }

  .add-round input,
  .add-round .btn {
    font-size: 14px;
  }

  .round-header {
    padding: 12px 10px;
    font-size: 14px;
  }
}
```

---

## 7. src/styles/score-input.css - Add Mobile

Add to end of file:

```css
/* ===== SCORE INPUT MOBILE ===== */

@media (max-width: 767px) {
  .score-input-row {
    padding: 12px 0;
    gap: 12px;
  }

  /* Larger avatar for touch */
  .player-mini {
    width: 40px;
    height: 40px;
    font-size: 14px;
    flex-shrink: 0;
  }

  .player-name-mini {
    font-size: 14px;
    font-weight: 600;
  }

  /* Touch-friendly score input */
  .score-input {
    width: 80px;
    min-height: 44px;
    font-size: 16px;
    padding: 10px 12px;
    flex-shrink: 0;
  }

  .score-display-only {
    width: 80px;
    min-height: 44px;
    font-size: 14px;
    padding: 10px 12px;
    flex-shrink: 0;
  }
}

/* Very small mobile */
@media (max-width: 479px) {
  .score-input-row {
    padding: 10px 0;
    gap: 8px;
  }

  .player-mini {
    width: 36px;
    height: 36px;
    font-size: 12px;
  }

  .player-name-mini {
    font-size: 13px;
  }

  .score-input,
  .score-display-only {
    width: 70px;
    min-height: 40px;
    font-size: 14px;
    padding: 8px 10px;
  }
}
```

---

## 8. src/styles/leaderboard.css - Add Mobile

Add to end of file:

```css
/* ===== LEADERBOARD MOBILE ===== */

@media (max-width: 767px) {
  /* Header adjustments */
  .leaderboard-header {
    grid-template-columns: 50px 1fr 50px;
    gap: 12px;
    padding: 10px 12px;
    font-size: 11px;
  }

  /* Player row adjustments */
  .player-row {
    grid-template-columns: 50px 1fr 50px;
    gap: 12px;
    padding: 12px;
    font-size: 14px;
  }

  .rank-col {
    font-size: 14px;
  }

  .player-col {
    font-size: 14px;
    font-weight: 600;
  }

  .score-col {
    font-size: 16px;
    font-weight: 700;
  }

  /* Delete button touch target */
  .btn-remove {
    min-height: 44px;
    min-width: 44px;
    padding: 8px;
  }

  /* Empty state */
  .leaderboard-empty {
    padding: 32px 16px;
    font-size: 14px;
  }
}

/* Very small mobile */
@media (max-width: 479px) {
  .leaderboard-header {
    grid-template-columns: 45px 1fr 45px;
    gap: 10px;
    padding: 8px 10px;
    font-size: 10px;
  }

  .player-row {
    grid-template-columns: 45px 1fr 45px;
    gap: 10px;
    padding: 10px;
    font-size: 13px;
  }

  .score-col {
    font-size: 14px;
  }

  .leaderboard-empty {
    padding: 24px 12px;
  }
}
```

---

## 9. src/styles/tabs.css - Add Mobile (if exists)

Add to end of file:

```css
/* ===== TABS MOBILE ===== */

@media (max-width: 767px) {
  .tabs-container {
    gap: 8px;
    margin-bottom: 16px;
  }

  .tab-button {
    flex: 1;
    min-height: 44px;
    padding: 12px;
    font-size: 14px;
  }

  .tab-button.active {
    font-size: 14px;
  }
}

/* Very small mobile */
@media (max-width: 479px) {
  .tab-button {
    font-size: 13px;
    padding: 10px;
    min-height: 40px;
  }
}
```

---

## 10. src/styles/player-card.css - Add Mobile (if exists)

Add to end of file:

```css
@media (max-width: 767px) {
  .player-card {
    padding: 16px;
    font-size: 14px;
  }

  .player-card h4 {
    font-size: 14px;
  }

  .player-score {
    font-size: 16px;
  }
}

@media (max-width: 479px) {
  .player-card {
    padding: 12px;
  }

  .player-card h4 {
    font-size: 13px;
  }
}
```

---

## Summary Table

| File | Lines to Add | Priority |
|------|-------------|----------|
| src/index.css | ~60 | Critical |
| src/App.css | ~80 | Critical |
| src/styles/mobile-menu.css | 200+ (new file) | High |
| src/styles/admin-panel.css | ~60 | High |
| src/styles/modal.css | ~70 | High |
| src/styles/round-manager.css | ~40 | Medium |
| src/styles/score-input.css | ~40 | Medium |
| src/styles/leaderboard.css | ~50 | Medium |
| src/styles/tabs.css | ~20 | Low |
| src/App.jsx | ~20 lines modified | Critical |
| src/components/MobileMenu.jsx | 50+ (new file) | High |

**Total CSS additions: ~500-600 lines**
**Total implementation time: 30-45 minutes**

All snippets follow mobile-first approach with:
- ✓ 44px minimum touch targets
- ✓ 16px fonts on inputs (prevents iOS zoom)
- ✓ Full-width buttons on mobile
- ✓ Bottom-sheet modals
- ✓ Safe area support
- ✓ Responsive typography
- ✓ Proper spacing hierarchy
