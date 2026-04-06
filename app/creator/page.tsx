// The "Let's get you caught up" screen.

import React from 'react'
// import { Outlet } from 'react-router-dom'
import { useCreatorStore } from '../../store/creator-view/useCreatorStore'
// import { useCreatorViewTab } from '../../context/creator-view-context/CreatorViewTabContext'

function CreatorView() {
    // const { activeTab, setActiveTab } = useCreatorViewTab();
    const activeTab = useCreatorStore((state) => state.activeTab)
    const setActiveTab = useCreatorStore((state) => state.setActiveTab)

  return (
    <div>CreatorView</div>
  )
}
  
export default CreatorView


// import SideBar from '../../features/creators/navigation/SideBar'
// import InsightsFeature from '../creator/InsightsPage';
// import { useCreatorTab } from '../../context/creator-context/CreatorTabContext';

// THE SHELL: Sidebar + Bottom Nav + Outlet
// export default function DashboardLayout() {
//   return (
//     <div className="flex min-h-screen">
//       <SideBar /> {/* This stays fixed on the left/bottom */}
      
//       <main className="flex-1 p-6">
//         <Outlet /> {/* This is where the specific Page (Wallet/Profile) renders */}
//       </main>
//     </div>
//   );
// }



// export default function Dashboard() {
//   return (
//     <div className="space-y-6">
//       <h2 className="text-2xl font-bold">Welcome back, Chibuikem</h2>
//       <InsightsFeature /> {/* This is the "Tracks" part from your Figma */}
//     </div>
//   );
// }


// export default function(){
//   const { activeTab, setActiveTab } = useCreatorTab();
//   const renderTab = () => {
//     switch(activeTab) {
//       case ""
//     }
//   }
// }




// function Dashboard() {
//   return (
//     <div>Dashboard</div>
//   )
// }

// export default Dashboard