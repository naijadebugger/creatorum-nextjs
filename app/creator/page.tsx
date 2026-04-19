'use client';

// The "Let's get you caught up" screen.

// function CreatorView() {
//     // const { activeTab, setActiveTab } = useCreatorViewTab();
//     const activeTab = useCreatorStore((state) => state.activeTab)
//     const setActiveTab = useCreatorStore((state) => state.setActiveTab)

//   return (
//     <div>CreatorView</div>
//   )
// }


import { useState, useEffect } from 'react';
import { useCreatorStore } from '@/store/creator/useCreatorStore';
// import InsightsFeature from '@/features/creator/InsightsPage'; 

export default function CreatorDashboardPage() {
  const [isMounted, setIsMounted] = useState(false);
  const activeTab = useCreatorStore((state) => state.activeTab);

  // Hydration Guard: Prevents the "useSyncExternalStore" build error when i ran pnpm build
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="p-10 animate-pulse">Loading Dashboard...</div>;

  return (
    <div className="space-y-6 m-4">
      <header>
        <h2 className="text-2xl font-bold text-gray-800">Welcome back, Victor</h2>
        <p className="text-gray-500 text-sm">Let's get you caught up with your latest insights.</p>
      </header>

      <section className="bg-gray-50 rounded-2xl p-4 border border-dashed border-gray-300">
        {/* <InsightsFeature /> */}
        <p className="text-center text-gray-400 py-10">Your Insights/Tracks Feature will appear here.</p>
      </section>
    </div>
  );
}
