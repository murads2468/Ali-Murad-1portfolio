# Ali Murad — Premium 3D Portfolio

A responsive Next.js portfolio for Ali Murad, Computer Science student and aspiring Cloud Data Engineer.

## Requirements
- Node.js 18.17+ (Node.js 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Customize before publishing

1. Replace the profile-image/portrait placeholder concept with your own professional photo if desired. The current hero uses an interactive Three.js scene instead of a fabricated portrait.
2. Add a real CV file under `public/` and add a download link in `app/page.tsx` if you want a CV button.
3. Add actual live demo URLs only when available. The LMS and portfolio project cards currently link to your GitHub profile because a project-specific public repository URL was not supplied for those items.
4. The contact form opens the visitor's default email app using `mailto:`. For server-side delivery, connect a form provider or API route.
5. Update `metadataBase` in `app/layout.tsx` to your deployed domain before launch.
6. Verify the LinkedIn URL and project links before publishing.

## Stack
Next.js 14, React, TypeScript, Three.js, React Three Fiber, Drei, Framer Motion, Lucide React, custom CSS.
"# Ali-Murad-1portfolio" 
