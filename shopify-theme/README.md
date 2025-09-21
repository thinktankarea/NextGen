# NextGen Shopify Theme

This folder contains a modular Shopify theme optimized for modern, design-forward storefronts. It includes customizable sections, product templates, and baseline theme settings so you can import it into the Shopify Theme Editor and tailor it to your brand in minutes.

## Structure overview

```
shopify-theme/
├── assets/
│   └── theme.css               # Global styles and layout primitives
├── config/
│   ├── settings_data.json      # Default section configuration and preset content
│   └── settings_schema.json    # Global theme settings for colors and typography
├── layout/
│   └── theme.liquid            # Main HTML skeleton that renders header, footer, and page content
├── locales/
│   └── en.default.json         # Translatable strings used throughout the theme
├── sections/
│   ├── feature-grid.liquid     # Feature highlights with icon support
│   ├── footer.liquid           # Footer with menu columns and social links
│   ├── header.liquid           # Announcement bar, navigation, and CTA
│   ├── hero.liquid             # Immersive hero banner with overlay controls
│   ├── main-collection.liquid  # Collection page with filtering and pagination
│   ├── main-product.liquid     # Product detail page with gallery and form
│   ├── newsletter.liquid       # Newsletter subscription block
│   ├── product-grid.liquid     # Collection showcase on the home page
│   └── product-recommendations.liquid  # Automated related products section
├── snippets/                   # Reserved for future snippet extractions
└── templates/
    ├── collection.liquid       # Collection template that loads `main-collection`
    ├── index.liquid            # Home page assembly of hero, features, products, newsletter
    └── product.liquid          # Product template with recommendations
```

## Getting started

1. Zip the contents of the `shopify-theme` directory.
2. Upload the zip file to **Online Store → Themes → Add theme → Upload zip file** in your Shopify admin.
3. Open the Theme Editor to adjust section settings, connect navigation menus, and swap in brand photography.

The default configuration references standard menus (`main-menu`, `footer`, and `footer-secondary`) and the `frontpage` collection. Update these assignments in **Online Store → Navigation** or directly within the Theme Editor to match your store's data.

## Customization tips

- Update the global colors and typography under **Theme settings → Theme style** to match your brand palette.
- Use the Hero section overlay controls to keep text legible on top of rich imagery.
- Duplicate the Feature Grid blocks to highlight customer value propositions, materials, or policies.
- The Product Grid pulls from a selected collection and limits the number of products displayed for a clean layout.
- The Newsletter section uses Shopify's native customer form so subscribers are added to your customer list automatically.

## Extending the theme

Because the sections are modular, you can create additional templates (for example, `page.liquid` or `blog.liquid`) by referencing the existing styling primitives in `assets/theme.css`. Snippets can be added under `shopify-theme/snippets` and included in sections as needed.
