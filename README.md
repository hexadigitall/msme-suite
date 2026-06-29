# MSME Suite

A website builder and template engine for MSMEs (Micro, Small & Medium Enterprises). Build beautiful, customizable websites with drag-and-drop widgets, real-time content editing, and brand theming.

## Features

- **16 Industry Categories** — Restaurant, E-commerce, Fashion, Healthcare, Education, and more
- **78+ Template Variants** — Across 5 layout archetypes (Classic, Sidebar, Split, Bold, Magazine)
- **Data-Driven Content** — Edit all text, menus, pricing, testimonials, and gallery content inline
- **Widget System** — 17 widget types (Hero, Text, Image, Gallery, Video, Button, Features, Testimonials, Pricing, Menu, Form, Divider, Link List, Logo, Social, Grid, Group, Typography)
- **Layout Controls** — Per-widget width (full/wide/narrow/container) and alignment
- **Grid Layout** — Multi-column page sections with nested widgets
- **Content Grouping** — Select, group, duplicate, and ungroup widgets
- **Branding/Themes** — Custom colors, business info, and font controls
- **Typography Widget** — Full font family, weight, size, and spacing controls
- **Paystack Integration** — Unlock premium customization features
- **Live Preview** — See changes in real-time as you edit

## Tech Stack

- [Next.js](https://nextjs.org) (Pages Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Copy `.env.example` to `.env.local` and set:

```
PAYSTACK_SECRET_KEY=your_paystack_secret_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Project Structure

```
src/
├── components/
│   └── templates/
│       ├── archetypes/      # 5 layout archetypes
│       ├── editor/          # Content/Widget/Brand editors
│       ├── widgets/         # Widget renderers & editors
│       └── [categories]/    # 16 industry template variants
├── data/
│   ├── branding/            # Brand settings types
│   ├── content/             # Default content for all templates
│   ├── templates/           # Template metadata & categories
│   └── widgets/             # Widget types & registry
└── pages/
    ├── api/paystack/        # Paystack payment endpoints
    └── templates/[slug]/    # Template & setup pages
```
