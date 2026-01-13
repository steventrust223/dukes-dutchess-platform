# MyDukaan Custom Code Implementation Guide
## Duke's & Duchess Luxury eCommerce Store

This guide provides complete instructions for implementing custom code in your mydukaan web store to replicate the luxury branding and functionality of your WordPress Duke's & Duchess site.

---

## 📁 File Structure Overview

```
mydukaan-custom-code/
├── css/
│   ├── 01-variables.css          → Brand colors, fonts, spacing
│   ├── 02-global-styles.css      → Global luxury styling
│   ├── 03-header-navigation.css  → Header and navigation
│   ├── 04-homepage.css           → Homepage specific styles
│   ├── 05-product-pages.css      → Product page styling
│   ├── 06-cart-checkout.css      → Cart and checkout pages
│   └── 07-footer.css             → Footer styling
├── js/
│   ├── luxury-animations.js      → Smooth animations and transitions
│   ├── enhanced-navigation.js    → Advanced navigation features
│   ├── product-enhancements.js   → Product page enhancements
│   └── custom-interactions.js    → Custom user interactions
├── html-snippets/
│   ├── hero-section.html         → Homepage hero section
│   ├── featured-products.html    → Featured products section
│   ├── brand-story.html          → Brand story section
│   ├── testimonials.html         → Customer testimonials
│   └── newsletter.html           → Newsletter signup
└── images/
    └── README.md                  → Image requirements and guidelines
```

---

## 🎨 Implementation Steps

### Step 1: Access MyDukaan Dashboard
1. Log into your mydukaan admin panel
2. Navigate to **Settings** → **Advanced Settings**
3. Look for **Custom CSS** and **Custom JavaScript** options

### Step 2: Implement CSS Files (IN ORDER)

**IMPORTANT:** Add CSS files in this exact order to ensure proper styling cascade.

#### File 1: `01-variables.css`
**Location:** MyDukaan Dashboard → Settings → Custom CSS (add at the TOP)
- Contains all brand variables (colors, fonts, spacing)
- Must be loaded FIRST before all other CSS

#### File 2: `02-global-styles.css`
**Location:** MyDukaan Dashboard → Settings → Custom CSS (add after variables)
- Global typography, buttons, forms
- Base luxury styling for entire site

#### File 3: `03-header-navigation.css`
**Location:** MyDukaan Dashboard → Settings → Custom CSS
- Header logo, navigation menu, search bar
- Mobile menu styling

#### File 4: `04-homepage.css`
**Location:** MyDukaan Dashboard → Settings → Custom CSS
- Homepage hero section
- Featured collections and products
- Special homepage sections

#### File 5: `05-product-pages.css`
**Location:** MyDukaan Dashboard → Settings → Custom CSS
- Product image gallery
- Product details and description
- Add to cart button and pricing
- Related products

#### File 6: `06-cart-checkout.css`
**Location:** MyDukaan Dashboard → Settings → Custom CSS
- Shopping cart page
- Checkout process styling
- Payment and shipping forms

#### File 7: `07-footer.css`
**Location:** MyDukaan Dashboard → Settings → Custom CSS
- Footer links and layout
- Social media icons
- Copyright and trust badges

### Step 3: Implement JavaScript Files

**Location:** MyDukaan Dashboard → Settings → Custom JavaScript

Add the JavaScript files in this order:

1. **luxury-animations.js** - Smooth scroll, fade-ins, luxury transitions
2. **enhanced-navigation.js** - Sticky header, mega menu, search enhancements
3. **product-enhancements.js** - Image zoom, quick view, wishlist
4. **custom-interactions.js** - Custom button effects, notifications

### Step 4: Add HTML Snippets

**Location:** MyDukaan Dashboard → Design → Edit Pages → Custom HTML Blocks

Each HTML snippet can be added as a custom HTML block in the page builder:

1. **hero-section.html** → Homepage (top section)
2. **featured-products.html** → Homepage (below hero)
3. **brand-story.html** → Homepage or About page
4. **testimonials.html** → Homepage (near bottom)
5. **newsletter.html** → Footer or Homepage

---

## 🎯 MyDukaan Specific Locations

### Custom CSS Location
1. Go to **mydukaan Dashboard**
2. Click **Settings** (gear icon)
3. Select **Advanced Settings** or **Store Customization**
4. Find **Custom CSS** text area
5. Paste ALL CSS files in order (1-7)

### Custom JavaScript Location
1. Go to **mydukaan Dashboard**
2. Click **Settings**
3. Select **Advanced Settings**
4. Find **Custom JavaScript** or **Scripts** section
5. Paste all JavaScript files

### HTML Snippets Location
1. Go to **Design** or **Appearance**
2. Select the page you want to edit (Homepage, About, etc.)
3. Use **Custom HTML Block** or **HTML Widget**
4. Paste the relevant HTML snippet
5. Save and publish

---

## 🔧 Alternative Implementation Methods

### Method 1: Theme Customizer (If Available)
If mydukaan provides a theme customizer:
1. Go to **Appearance** → **Customize**
2. Look for **Additional CSS** section
3. Add CSS files there

### Method 2: Page Builder
If using mydukaan's page builder:
1. Edit any page
2. Add **Custom HTML** or **Code** block
3. Wrap CSS in `<style>` tags: `<style>/* Your CSS */</style>`
4. Wrap JS in `<script>` tags: `<script>/* Your JS */</script>`

### Method 3: Theme Files (Advanced)
If you have FTP access to theme files:
1. Access theme directory via FTP
2. Add CSS to theme's `style.css` or create new CSS file
3. Add JS to theme's JavaScript file
4. Enqueue properly in theme's functions

---

## 📱 Mobile Responsiveness

All CSS files include mobile-responsive breakpoints:
- **Desktop:** 1200px and above
- **Tablet:** 768px - 1199px
- **Mobile:** 320px - 767px

Test on all devices after implementation.

---

## ✅ Testing Checklist

After implementing all custom code:

- [ ] Homepage loads correctly with custom styling
- [ ] Navigation menu works on desktop and mobile
- [ ] Product pages display properly
- [ ] Add to cart functionality works
- [ ] Checkout process is styled correctly
- [ ] Footer displays all information
- [ ] All animations work smoothly
- [ ] Site loads fast (under 3 seconds)
- [ ] Mobile responsive on all pages
- [ ] Cross-browser compatible (Chrome, Safari, Firefox)

---

## 🚨 Troubleshooting

### CSS Not Applying
- Clear mydukaan cache: Settings → Advanced → Clear Cache
- Check if CSS is in correct order
- Inspect element to see if styles are being overridden

### JavaScript Not Working
- Check browser console for errors (F12 → Console)
- Ensure jQuery is loaded (mydukaan usually includes it)
- Verify JavaScript is in Custom JS section, not CSS section

### HTML Snippets Not Showing
- Verify HTML block is published, not draft
- Check if page is live and not in preview mode
- Ensure HTML is valid (no unclosed tags)

---

## 🎨 Brand Customization

To customize colors, fonts, and spacing:
1. Edit `01-variables.css`
2. Change CSS custom properties (variables):
   - `--primary-color` - Main brand color
   - `--secondary-color` - Accent color
   - `--font-primary` - Main font family
   - `--spacing-unit` - Base spacing value

All other files will automatically use these variables.

---

## 📞 Support

If you encounter issues:
1. Check mydukaan documentation: https://mydukaan.io/support
2. Verify all code was pasted completely
3. Test with one file at a time to isolate issues
4. Contact mydukaan support for platform-specific questions

---

## 🔄 Updates and Maintenance

To update styling:
1. Edit the specific CSS file
2. Copy updated code
3. Replace in mydukaan Custom CSS section
4. Clear cache and test

---

**Last Updated:** January 2026
**Version:** 1.0
**Compatible with:** MyDukaan Standard & Premium Plans
