# Shine Nest Cleaning

A modern, responsive portfolio website for **Shine Nest Cleaning** — professional commercial, domestic, and end of lease cleaning services.

Built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## EmailJS Setup

Copy `.env.example` to `.env.local` and replace the placeholder values with your EmailJS Service ID, Template ID, and Public Key. Configure the EmailJS template to use the form variables `name`, `phone`, `email`, `service`, and `message`, then set the template recipient to `infoshinenestcleaning@gmail.com`.

## Customisation

- **Logo**: Replace `public/logo.png` with your logo
- **Contact details**: Update phone, email, and service area in `src/components/Contact.tsx` and `src/components/Navbar.tsx`
- **Services & content**: Edit `src/data/services.ts`
