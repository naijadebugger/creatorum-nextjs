// import React from 'react'
// // Money, Balance, Transactions
// function WalletPage() {
//   return (
//     <div>WalletPage</div>
//   )
// }

// export default WalletPage


// For balance and transaction history.
// app/creator/wallet/page.tsx
'use client'; // Add this because your real wallet will use state/Zustand later

import AppHeader from "@/components/ui/AppHeader";
import WalletFeature from "@/features/creator/wallet/WalletFeature";

// export default function WalletPage() {
//   return (
//     <div className="p-4">
//       <h1 className="text-2xl font-bold">Wallet</h1>
//       <p>Money, Balance, Transactions</p>
//     </div>
//   );
// }



export default function WalletPage() {
  return (
    <>
      {/* The Header handles the Title and Back Button */}
      <AppHeader headerTitle="Wallet" isShareButtonVisible={false} />
      
      {/* The Feature handles the Balance and Charts */}
      <main className="p-4">
        <WalletFeature />
      </main>
    </>
  );
}