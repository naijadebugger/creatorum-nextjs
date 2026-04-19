// import React from 'react'
// import { Outlet } from 'react-router-dom'
// import Header from '../components/ui/Header'

// export default function CreatorLayout() {
//   return (
//     <div>
//         <Header />
//         <main className='p-4'>
//             <Outlet />
//         </main>
//     </div>
//   )
// }


// Content: This layout should wrap the {children} and include the navigation component shown at the bottom of your Figma mocks.
// app/creator/layout.tsx
// import Header from "@/components/ui/AppHeader";

// export default function CreatorLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div>
//       <Header />
//       <main className="p-4">
//         {/* This replaces <Outlet /> */}
//         {children}
//       </main>
//     </div>
//   );
// }



// Content: This layout should wrap the {children} and include the navigation component shown at the bottom of your Figma mocks.
// import "./globals.css";
import "@/app/globals.css";
import QueryProvider from "@/components/providers/QueryProvider";
import ToastProvider from "@/components/providers/ToastProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <ToastProvider /> 
        {/* This replaces <Outlet /> */}
          {children} {/* This will be your Landing Page or the Creator Layout */}
        </QueryProvider>
      </body>
    </html>
  );
}