# Quick Reference: Modern Design System

## 🎨 Color Variables

All colors are defined in `css/modern-style.css` using CSS variables. Easy to change globally!

```
--primary: #0066ff          Primary action color (Blue)
--primary-dark: #004bb8     Darker blue
--primary-light: #4d94ff    Lighter blue
--accent: #00d4ff           Accent highlight (Cyan)
--dark: #0a1428             Dark background
--darker: #090a7f           Very dark footer
--light: #f8f9ff            Light background
--text: #1a2942             Text color
--text-light: #6c757d       Light text
--white: #ffffff            Pure white
```

## 🎯 Key Design Elements

### Buttons
- **Primary Button** (`.btn-primarys`): Blue gradient with shadow
- **Secondary Button** (`.btn-secondarys`): Outlined blue style

### Cards (`.value-card`, `.stat-item`)
- Hover effects with lift animation
- Top border line animation
- Subtle shadow and glass effect

### Headers & Typography
- Gradient text on headings
- Modern font: Segoe UI
- Improved font weights and sizes

### Navigation
- Sticky header with blur effect
- Animated underline on hover
- Mobile-responsive hamburger menu

## 🎬 Animation Classes

### Keyframe Animations
- `fadeInUp`: Elements appear with upward motion
- `slideInRight`: Elements slide in from left
- `glow`: Subtle pulsing glow effect
- `float`: Gentle floating motion

## 📊 Component Sizes

### Typography
- H1: 54px (desktop) → 28px (mobile)
- H2: 42px (desktop) → 24px (mobile)
- H3: 32px → 20px
- H4: 20px
- Body: 16px
- Small: 14-15px

### Spacing
- Section padding: 80px (desktop) → 60px (tablet) → 40px (mobile)
- Component gap: 30-60px
- Card padding: 25-35px

## 📱 Responsive Breakpoints

```
Desktop:      1200px+
Tablet:       768px - 1200px
Mobile:       480px - 768px
Small Mobile: < 480px
```

## 🔧 How to Customize

### Change Primary Color
Edit line in `css/modern-style.css`:
```css
--primary: #NEW_COLOR;
```

### Add New Section
1. Copy a section HTML structure
2. Add unique class name
3. Add CSS styling (will inherit base styles)

### Modify Animations
Edit animation duration (currently 0.35s):
```css
--transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
```

## 🚀 Performance Tips

1. CSS is optimized and minified (856 lines)
2. Animations use GPU acceleration
3. Mobile-first approach reduces file size
4. No JavaScript required for animations
5. All images auto-scale responsively

## 📋 File Structure

```
dandelion/
├── index.html
├── aboutUs.html
├── contactUs.html
├── shipping.html
├── return.html
├── Faq.html
├── css/
│   ├── modern-style.css (NEW - Main stylesheet)
│   ├── materialize.css (No longer needed)
│   └── materialize.min.css (No longer needed)
├── js/
│   └── (Existing scripts)
├── Media/
│   └── image/
└── MODERNIZATION.md (NEW - Documentation)
```

## ✨ Special Effects

### Glassmorphism
Used in: Navigation, Cards, Footer
```css
backdrop-filter: blur(10px);
background: rgba(255, 255, 255, 0.95);
border: 1px solid rgba(0, 102, 255, 0.1);
```

### Gradient Text
Used in: Headings
```css
background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

### Shadow Elevation
Used in: Cards, Buttons
```css
box-shadow: 0 20px 50px rgba(0, 102, 255, 0.2);
```

## 🎯 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS 14+, Android Chrome)

## 📝 Notes

- No dependencies needed
- Pure CSS3 with standard properties
- Mobile-first responsive design
- Smooth 60fps animations
- Easy to maintain and update
- Professional appearance
- Modern, clean code

---

**Need help?** Refer to the main MODERNIZATION.md file for detailed information about the design system.
