
// Design Note: Use the app/creator/profile/layout.tsx to hold the Profile Header (the orange/green gradient part with the user's name and slogan) so it stays pinned while you switch between Projects and Links.

// app/creator/profile/layout.tsx
import Link from 'next/link';

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-4xl mx-auto">
      <nav className="flex gap-4 border-b mb-6">
        <Link href="/creator/profile" className="p-2 border-b-2 border-blue-500">Platforms</Link>
        <Link href="/creator/profile/projects" className="p-2">Projects</Link>
        <Link href="/creator/profile/links" className="p-2">Links</Link>
      </nav>
      
      {/* This is where the specific tab page renders */}
      {children}
    </div>
  );
}