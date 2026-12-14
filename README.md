# SalesMuse

**AI-Powered Proposal Experience Platform for Luxury Hospitality & Travel**

SalesMuse is a web-based platform designed to help luxury hotels, resorts, and travel brands create visually rich, personalised proposals for their guests.

It combines proposal composition, curated experiences, optional upgrades, and interactive guest-facing proposals into one seamless experience.

## Overview

SalesMuse aims to transform traditional hospitality proposals into immersive digital experiences. The platform brings together a business-facing Studio workspace and interactive proposals that showcase accommodation, dining, transfers, and curated experiences.

## Key Features

- **Proposal Composition:** Create and edit personalised proposal drafts with titles, descriptions, welcome messages, sections, and optional upgrades.
- **Draft Persistence:** Save unfinished proposals and restore them when returning to the composer.
- **Experience Catalogue:** Manage accommodation, dining, wellness, transfers, and other experiences with descriptions, imagery, categories, and pricing.
- **Media Library:** Organise and manage visual assets used across the Studio and proposals.
- **Interactive Proposals:** Present proposals in a guest-facing format with selectable experiences and optional upgrades.
- **Dynamic Pricing:** Display included experiences and optional upgrades with their respective prices.
- **Demo Request Form:** Save demo requests locally.
- **Contact Form:** Save contact enquiries locally.
- **Responsive Interface:** Designed for desktop, tablet, and mobile screens.

## Technology Stack

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Framer Motion
- GSAP
- Three.js
- React Three Fiber
- Lucide React
- Canvas Confetti

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/PurabhiPa11/SalesMuse.git
```

Navigate to the project directory:

```bash
cd SalesMuse
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will provide the local development URL in the terminal.

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```text
SalesMuse/
│
├── public/
│   └── assets/
│       ├── demos/
│       ├── home/
│       ├── platform/
│       ├── solutions/
│       └── studio/
│
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   │   ├── public/
│   │   └── studio/
│   ├── sections/
│   └── services/
│
├── index.html
├── package.json
└── vite.config.js
```

## Data & Persistence

The current prototype uses browser `localStorage` to store workspace information, proposal drafts, demo requests, and contact enquiries.

- Data is stored locally in the user's browser.
- Data is not automatically synchronised across devices.
- Clearing browser storage may remove saved information.
- Form submissions are not currently connected to a production CRM, email service, or backend.

## Current Scope

SalesMuse is currently a frontend prototype demonstrating a digital proposal-generation and guest-experience workflow for luxury hospitality and travel businesses.

Production integrations such as live PMS/CRM connectivity, inventory synchronisation, payment processing, and backend-powered AI services are not assumed to be active.

## Future Development

- Proposal cover-image selection during generation.
- Backend integration and persistent database storage.
- User authentication and account management.
- CRM and hospitality platform integrations.
- Live catalogue availability and pricing.

## Author

**Purabhi Patil**

GitHub: [@PurabhiPa11](https://github.com/PurabhiPa11)
---

*SalesMuse — Thoughtful proposals for exceptional stays and journeys.*
