# CDN Collector

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

A modern, practical CDN link generator for developers. Quickly find and generate CDN links for popular CSS and JavaScript libraries with a clean, professional interface.

## ✨ Features

- **Smart Search**: Auto-search with debouncing as you type
- **Curated Libraries**: 50+ popular libraries organized by category
- **Clean Interface**: Professional design with solid colors (Blue, Emerald, Slate)
- **Quick Selection**: Easy checkbox selection with visual feedback
- **Instant Copy**: One-click copy to clipboard with success feedback
- **Clear Management**: Clear all selections with one button
- **Responsive Design**: Works perfectly on desktop and mobile
- **Fast Performance**: Optimized loading states and smooth interactions

## 🎨 Design Principles

- **Practical over Pretty**: Focused on developer productivity
- **Solid Color Palette**: Blue (#1e40af), Emerald (#059669), Slate (#475569)
- **Clean Typography**: Inter font for readability
- **Consistent Spacing**: 8px grid system
- **Accessible**: High contrast and keyboard navigation

## 🚀 Quick Start

### Prerequisites

- Node.js (v18.x or later)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/VishalRaut2106/CDN-collector.git
cd CDN-collector
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📚 Library Categories

### CSS Frameworks
- Bootstrap, Tailwind CSS, Bulma, Materialize, Foundation

### Animation Libraries  
- Animate.css, AOS, Hover.css, GSAP, Lottie

### JavaScript Frameworks
- React, Vue, Angular, Svelte

### Utility Libraries
- jQuery, Lodash, Axios, Moment.js, Day.js

### UI Components
- Swiper, Prism.js, Chart.js, D3.js

### Icons & Fonts
- Font Awesome, Material Icons, Google Fonts

## 🛠 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) - React framework with App Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework  
- **Icons**: [Lucide React](https://lucide.dev/) - Beautiful & consistent icons
- **Font**: [Geist](https://vercel.com/font) - Modern typeface for developers
- **API**: [cdnjs API](https://cdnjs.com/api) - Library search and metadata

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Global styles and animations
│   ├── layout.jsx           # Root layout component
│   └── page.jsx             # Main application page
├── components/ui/           # Reusable UI components
│   ├── button.jsx           # Button component
│   ├── card.jsx             # Card container component
│   ├── checkbox.jsx         # Checkbox input component
│   ├── input.jsx            # Text input component
│   ├── loading.jsx          # Loading states component
│   └── textarea.jsx         # Textarea component
├── lib/
│   └── famous-libraries.js  # Curated library list
└── public/                  # Static assets
```

## 🎯 Usage

1. **Select Library Type**: Choose between CSS, JavaScript, or Other
2. **Search Libraries**: Type to search or browse curated popular libraries
3. **Select Libraries**: Check the libraries you want to include
4. **Copy Tags**: Click "Copy Tags" to copy all CDN links to clipboard
5. **Clear Selection**: Use "Clear" button to start over

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.