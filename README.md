# Code for Change (CFC) - Frontend

This is the frontend application for **Code for Change**, a community-driven platform. Developed using React, Vite, and Tailwind CSS.

## 🚀 Features

### Public Portal
- **Home, About, Contact & FAQ**: General information about the organization and its mission.
- **Events**: Browse and view details of upcoming and past events.
- **Blog**: Read articles and updates from the community.
- **Our Impact & Gallery**: Visual showcasing of the community achievements.
- **Provinces**: Regional chapters and details.
- **Certificate Verification**: Scan and verify certificates via integrated QR code scanners.
- **Donation & Internship**: Portal for accepting donations and internship applications.

### Admin Dashboard
- **Content Management**: Manage Events, Blogs, and Gallery.
- **User & Member Management**: Oversee registered users and members.
- **Applications & Certificates**: Handle internship applications and issue/verify certificates.
- **Donations**: View and track user contributions.

## 💻 Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing:** [React Router DOM v7](https://reactrouter.com/)
- **QR Code Handling:** `html5-qrcode`, `react-qr-code`, `qrcode.react`
- **Other:** `docx-preview`, `react-icons`

## 🛠️ Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd CFC-Forntend/CFC
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` with your browser to see the result.

### Build for Production
To build the app for production, run:
```bash
npm run build
```
This commands builds the app into the `dist` folder.

To preview the production build locally:
```bash
npm run preview
```

## 📂 Project Structure

```
CFC/
├── public/               # Static assets
├── src/                  # Application source code
│   ├── assets/           # Images, icons, and localized assets
│   ├── Components/       # Reusable React components
│   ├── Data/             # Static data and mock data
│   ├── HOC/              # Higher-Order Components
│   ├── Hooks/            # Custom React hooks
│   ├── Layout/           # Layout components (MainLayout, AdminLayout, AuthLayout)
│   ├── Pages/            # Page-level components (Public & Admin pages)
│   ├── App.jsx           # Main routing component
│   ├── index.css         # Global styles
│   └── main.jsx          # Application entry point
├── package.json          # Project dependencies and scripts
├── tailwind.config.js    # Tailwind CSS configuration
└── vite.config.js        # Vite configuration
```

## 📝 Scripts
- `npm run dev`: Starts the development server.
- `npm run build`: Bundles the app into static files for production.
- `npm run lint`: Runs ESLint to statically analyze the code.
- `npm run preview`: Boot up a local static web server that serves the files from dist.

---
*Developed for Code for Change.*
