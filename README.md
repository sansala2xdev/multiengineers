# AutoCare - Expert Auto Care Website

A modern, responsive website for an auto care and repair shop, recreated from a Lovable design. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🚀 Modern Next.js 15 with App Router
- 💎 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 📱 Fully responsive design
- ⚡ Fast page loads with Next.js optimization
- 🎯 Clean component architecture
- 🔍 SEO optimized

## Project Structure

```
auto-care/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main home page
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section with CTA
│   ├── Services.tsx        # Services grid
│   ├── Brands.tsx          # Vehicle brands section
│   ├── Products.tsx        # Products showcase
│   ├── Location.tsx        # Location & contact info
│   └── Footer.tsx          # Footer with links
├── data/
│   ├── services.ts         # Service data
│   ├── brands.ts           # Vehicle brand data
│   ├── products.ts         # Product categories
│   └── contact.ts          # Contact information
└── public/
    └── images/             # Image assets
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, pnpm, or bun

### Installation

1. Navigate to the project directory:
```bash
cd auto-care
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

The page will automatically reload when you make changes.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Sections

### Hero Section
- Eye-catching headline
- Call-to-action buttons
- Trust indicators with stats
- Responsive design

### Services
- 6 service cards with icons
- Engine Repair, Oil Change, Brake Service
- Body Repair, Full Service, Detailing

### Vehicle Brands
- Grid of 12 major automotive brands
- Toyota, Honda, Nissan, Suzuki, BMW, Mercedes, Audi, Ford, Hyundai, Kia, Mazda, Volkswagen

### Products
- 4 product categories
- Engine Oils, Batteries, Tires, Spare Parts
- Premium brand listings

### Location & Contact
- Interactive map placeholder
- Address and working hours
- Phone and email contact

### Footer
- Quick navigation links
- Service listings
- Contact information
- Social media icons

## Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Lucide React** - Icon library
- **React** - UI library

## Customization

### Colors
The design uses a blue color scheme. To customize, update Tailwind classes:
- Primary: `blue-600`
- Background: `gray-50`, `gray-900`
- Text: `gray-600`, `gray-900`

### Content
Update the data files in the `data/` directory:
- `services.ts` - Modify service offerings
- `brands.ts` - Change vehicle brands
- `products.ts` - Update product listings
- `contact.ts` - Change contact information

### Images
Add your images to `public/images/` and update the references in components.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
