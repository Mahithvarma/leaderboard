# Responsive Breakpoints & Component Layout Reference

## Breakpoint Summary

```
┌─────────────────────────────────────────────────────────────────┐
│ MOBILE          TABLET          LAPTOP          DESKTOP         │
│ <480px          480-767px       768-1023px      1024px+         │
└─────────────────────────────────────────────────────────────────┘
```

---

## Layout Transformations

### Desktop (1024px+)
```
┌─────────────────────────────────────────────┐
│          HEADER (Admin Panel + Theme)       │
├──────────────────────────┬──────────────────┤
│                          │                  │
│   LEADERBOARD            │  ROUND MANAGER   │
│   (2 columns wide)       │  (1 column)      │
│                          │                  │
├──────────────────────────┴──────────────────┤
│   Players Listed in Grid Format             │
└─────────────────────────────────────────────┘

Grid: 2fr 1fr (2-to-1 ratio)
```

### Tablet (768-1023px)
```
┌─────────────────────────────────────────────┐
│          HEADER (Admin Panel + Theme)       │
├─────────────────────────────────────────────┤
│   LEADERBOARD (full width)                  │
│   Players Listed                            │
├─────────────────────────────────────────────┤
│   ROUND MANAGER (full width)                │
│   Rounds & Scores                           │
└─────────────────────────────────────────────┘

Layout: Single column, stacked
Gap: 20px between sections
```

### Mobile Tablet (480-767px)
```
┌─────────────────────────────┐
│ HEADER (Hamburger Menu)     │
│ [≡] Logo [Theme]            │
├─────────────────────────────┤
│                             │
│ LEADERBOARD                 │
│ • Player 1      320 pts    │
│ • Player 2      280 pts    │
│                             │
├─────────────────────────────┤
│                             │
│ ROUNDS & SCORES             │
│ [+ Add Round]               │
│ > Round 1                   │
│   ○ Player 1   [____]       │
│                             │
└─────────────────────────────┘

No scrollbar on round manager
Single column, full width
Gap: 0 between sections
Padding: 12px
Header height: 56px
```

### Mobile (< 480px)
```
┌──────────────────────┐
│ [≡] Logo [Theme]     │  (44px min height)
├──────────────────────┤
│ LEADERBOARD          │
│ ┌────────────────┐   │
│ │ # Name   Pts   │   │
│ ├────────────────┤   │
│ │1 John    320   │   │
│ │2 Jane    280   │   │
│ └────────────────┘   │
├──────────────────────┤
│ ROUNDS               │
│ [+Add] (full width)  │
│ >Round 1 (44px min)  │
│  Player 1   [__]     │
│  Player 2   [__]     │
└──────────────────────┘

Layout: Full width stack
No horizontal scrolling
All buttons: 44px minimum
Input text: 16px (prevent iOS zoom)
```

---

## Header Layout by Breakpoint

### Desktop (768px+)
```
┌────────────────────────────────────────────────────┐
│ 🏆 Leaderboard     [Admin Mode] [Logout] [🌙]     │
│ (left)             (right, flex row)              │
└────────────────────────────────────────────────────┘
```

### Tablet (480-767px)
```
┌────────────────────────────────────┐
│ 🏆 Leaderboard              [≡]    │
│ (left, shrink)         (hamburger)  │
└────────────────────────────────────┘

[Menu drawer slides in from right when [≡] clicked]
```

### Mobile (< 480px)
```
┌──────────────────────────────┐
│ 🏆 Leaderboard   [≡]         │
│ (18px font)      (44x44px)   │
└──────────────────────────────┘

[Menu drawer covers full height]
```

---

## Mobile Menu Drawer Content

When hamburger [≡] is clicked:

```
┌─────────────────────────────┐
│ Menu              [✕] (44px)│
├─────────────────────────────┤
│                             │
│ [Admin Login] (44px tall)   │
│  or                         │
│ 🔐 Admin Mode (44px tall)   │
│ [Logout] (44px tall)        │
│                             │
│ [☀️ Light Mode] (44px tall) │
│                             │
└─────────────────────────────┘
```

---

## Touch Target Sizing Guide

### Current vs Required

| Element | Current | Mobile Req | Notes |
|---------|---------|-----------|-------|
| Button | 8x16px | 44x44px | Min 44px × 44px |
| Input | 8x12px | 44px height | 16px font prevents iOS zoom |
| Score Input | 70x6px | 80x44px | Wider for fat fingers |
| Delete Button | 4x8px | 44x44px | Easy to tap, not tap accidentally |
| Round Header | 12x16px | 44px height | Min 44px height |
| Score Input | Variable | 44px height | Consistent sizing |

### Implementation Pattern

```css
.button {
  padding: 12px 20px;        /* More padding */
  min-height: 44px;          /* Minimum height */
  min-width: 44px;           /* Minimum width (for square buttons) */
  font-size: 16px;           /* Prevents iOS zoom on input */
}

/* Smaller buttons still need 44px touch area */
.button-mini {
  padding: 8px 12px;
  min-height: 36px;          /* Can go slightly smaller for secondary */
  font-size: 14px;
}
```

---

## Font Size Hierarchy by Breakpoint

### Desktop (1024px+)
| Element | Size | Weight |
|---------|------|--------|
| h1 | 32px | 800 |
| h2 | 24px | 700 |
| h3 | 18px | 700 |
| Button | 14px | 600 |
| Body | 14px | 400 |
| Small | 12px | 500 |

### Tablet (768-1023px)
| Element | Size | Weight |
|---------|------|--------|
| h1 | 28px | 800 |
| h2 | 20px | 700 |
| h3 | 16px | 700 |
| Button | 14px | 600 |
| Body | 14px | 400 |
| Small | 12px | 500 |

### Mobile (480-767px)
| Element | Size | Weight |
|---------|------|--------|
| h1 | 24px | 800 |
| h2 | 18px | 700 |
| h3 | 16px | 700 |
| Button | 16px | 600 |
| Body | 14px | 400 |
| Small | 12px | 500 |

### Very Small Mobile (< 480px)
| Element | Size | Weight |
|---------|------|--------|
| h1 | 20px | 800 |
| h2 | 16px | 700 |
| h3 | 14px | 700 |
| Button | 16px | 600 |
| Body | 14px | 400 |
| Small | 12px | 500 |

---

## Spacing Reference

### Padding & Margins

| Context | Desktop | Tablet | Mobile | Very Small |
|---------|---------|--------|--------|------------|
| Header | 24px | 16px | 12px | 8px |
| Main Content | 24px | 20px | 12px | 8px |
| Section Gap | 24px | 20px | 0px | 0px |
| Section Padding | 24px | 16px | 16px | 12px |
| Button Padding | 8/16px | 10/16px | 12/20px | 12/20px |
| Input Padding | 8/12px | 10/14px | 12/16px | 12/16px |
| Item Margin | 16px | 12px | 8px | 8px |

### Visual spacing example:

```
Desktop (24px)        Tablet (16px)      Mobile (12px)
┌──────────────┐      ┌──────────┐       ┌────────┐
│  Content     │      │ Content  │       │Content │
│              │      │          │       │        │
└──────────────┘      └──────────┘       └────────┘
24px gap              12px gap           0px gap
┌──────────────┐      ┌──────────┐       ┌────────┐
│  Content     │      │ Content  │       │Content │
└──────────────┘      └──────────┘       └────────┘
```

---

## Component-Specific Layouts

### Add Player Modal

**Desktop/Tablet (≥768px)**
```
┌──────────────────────────────┐
│ Add New Player            [✕] │
├──────────────────────────────┤
│ Enter player name:           │
│ [________________]           │
│                              │
│ [Cancel]  [Add Player]       │
└──────────────────────────────┘
Width: 400px max
```

**Mobile (<768px)**
```
┌──────────────────────────────┐
│ Add New Player            [✕] │
├──────────────────────────────┤
│ Enter player name:           │
│ [__________________________]  │
│ (16px font, 44px height)     │
│                              │
│ [Cancel button, full width]  │
│ [Add Player button]          │
│ (both 44px height)           │
└──────────────────────────────┘
Width: 95% (bottom sheet)
Slides up from bottom
```

### Round Manager

**Desktop (≥1024px)**
```
┌─────────────────────────────┐
│ 📋 Rounds & Scores          │
├─────────────────────────────┤
│ Round name: [_________] [+] │
│                             │
│ > Round 1                   │
│   Player 1        [____]    │
│   Player 2        [____]    │
│                             │
│ > Round 2                   │
│   Player 1        [____]    │
│   Player 2        [____]    │
│                             │
│ Max height: 600px           │
│ Scrollable                  │
└─────────────────────────────┘
```

**Tablet (768-1023px)**
```
┌─────────────────────────────┐
│ 📋 Rounds & Scores          │
├─────────────────────────────┤
│ [Round name] [+ Add Round]  │
│                             │
│ > Round 1                   │
│   P1  [____]                │
│   P2  [____]                │
│                             │
│ No max-height               │
│ Full scrollable list        │
└─────────────────────────────┘
```

**Mobile (<768px)**
```
┌──────────────────────┐
│ 📋 Rounds & Scores   │
├──────────────────────┤
│ [Round name: 16px]   │
│ [+ Add] (full width) │
│                      │
│ > Round 1 (44px)     │
│   [X] Delete (44px)  │
│   P1    [____]       │
│   P2    [____]       │
│                      │
│ No scrollbar         │
│ No max-height        │
└──────────────────────┘
```

---

## Safe Area (Notch) Support

For devices with notches (iPhone X+, newer Android):

```
┌─────────────────────────────────┐
│  S   [Notch]   S   (safe-area)  │
├─────────────────────────────────┤
│                                 │
│ Content area (padding applied)  │
│                                 │
├─────────────────────────────────┤
│  S         S   S         S      │
│  (bottom safe-area-inset)       │
└─────────────────────────────────┘

CSS Applied:
padding-left: max(0px, env(safe-area-inset-left))
padding-right: max(0px, env(safe-area-inset-right))
padding-bottom: max(0px, env(safe-area-inset-bottom))
```

---

## Responsive Design Checklist by Component

### Header ✓
- [ ] Logo shrinks to 24px on mobile
- [ ] Admin panel → hamburger menu on <768px
- [ ] Theme toggle in header (desktop) or menu (mobile)
- [ ] Height: 56px minimum on mobile
- [ ] Safe area padding applied

### Admin Panel ✓
- [ ] Desktop: inline, right-aligned
- [ ] Mobile: hamburger menu drawer (280px or 100% on <480px)
- [ ] Login form: bottom sheet modal on mobile
- [ ] All buttons: 44px × 44px minimum touch targets

### Leaderboard ✓
- [ ] Desktop: 3-column grid (rank, name, score, actions)
- [ ] Mobile: 3-column grid, smaller fonts
- [ ] Very small: consider 2-column or card layout if needed
- [ ] Player rows: 44px minimum height on mobile

### Round Manager ✓
- [ ] Desktop: scrollable sidebar (max 600px)
- [ ] Tablet/Mobile: full-width, stacked
- [ ] Add round input: full-width on mobile
- [ ] Round headers: 44px minimum height
- [ ] Score inputs: 80px wide, 44px tall on mobile

### Modals ✓
- [ ] Desktop: centered overlay
- [ ] Mobile: bottom sheet (slides up from bottom)
- [ ] Forms: stacked buttons on mobile
- [ ] Inputs: 16px font, 44px height on mobile
- [ ] Safe area padding on bottom

### Forms ✓
- [ ] Labels stack above inputs on mobile
- [ ] Inputs: full width on mobile
- [ ] Buttons: full width, stacked on mobile
- [ ] Font size: 16px to prevent iOS zoom

---

## Common Issues & Fixes

### Issue: Inputs appear too small, text too hard to read
**Fix:** Font size must be ≥16px on mobile to prevent iOS auto-zoom

### Issue: Buttons hard to tap on mobile
**Fix:** Ensure min 44px × 44px touch target (padding + min-width/height)

### Issue: Content cuts off at screen edges
**Fix:** Add safe-area-inset support, remove fixed widths

### Issue: Horizontal scrolling appears
**Fix:** Check for `width: 100%` + padding, use `calc()` or max-width instead

### Issue: Text runs off screen
**Fix:** Add `word-break: break-word` or `overflow-wrap: break-word`

### Issue: Menu drawer doesn't work on all phones
**Fix:** Ensure `position: fixed` uses viewport units, not page units

### Issue: Safe area not working
**Fix:** Verify `@supports (padding: max(0px))` is present and `env()` is correct

---

## Browser Support

### Responsive Design
- Modern CSS Grid: ✓ All browsers
- Flexbox: ✓ All browsers
- Media queries: ✓ All browsers

### Mobile-Specific Features
- `env(safe-area-inset-*)`: ✓ iOS 11+, Android 9+
- `max()` function: ✓ Most modern browsers
- Viewport meta tag: ✓ All mobile browsers

### Testing Tools
- Chrome DevTools: Toggle device toolbar (Ctrl+Shift+M)
- Safari: Develop menu → Enter Responsive Design Mode
- Firefox: Responsive Design Mode (Ctrl+Shift+M)
- Physical devices: Always test on real hardware

---

## Quick Troubleshooting

If something doesn't look right:

1. **Check breakpoints are correct:**
   ```css
   @media (max-width: 767px) { ... }    /* Mobile */
   @media (max-width: 1023px) { ... }   /* Tablet and below */
   @media (min-width: 768px) { ... }    /* Tablet and up */
   ```

2. **Verify touch targets:**
   ```css
   min-height: 44px;
   min-width: 44px;
   padding: 12px 20px;
   ```

3. **Check input font size:**
   ```css
   input { font-size: 16px; }  /* Prevents iOS zoom */
   ```

4. **Verify no fixed widths:**
   ```css
   width: 100%;           /* Good */
   max-width: 500px;      /* OK with fallback */
   width: 500px;          /* Bad - breaks on mobile */
   ```

5. **Test safe area:**
   ```css
   padding-bottom: max(20px, env(safe-area-inset-bottom));
   ```
