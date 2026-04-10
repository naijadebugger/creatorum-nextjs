// // src/layouts/AudienceLayout.tsx
// import { Outlet } from 'react-router-dom';
// import Header from '../components/ui/Header';
// import UserProfileCard from '../components/ui/UserProfileCard';
// import ProfileSection from '../components/ui/ProfileSection';

// export default function AudienceLayout() {
//   return (
//     <div>
//       {/* <AudienceHeader /> This header has the Cart and Search bar */}
//       {/* <Header variant='app' /> */}
//       <Header isShareButtonVisible={false}/>
//       {/* <UserProfileCard /> */}

//       <ProfileSection 
//         slogan='“One for all”' 
//         title='Welcome to Gadgets and Things!'
//       />
      
//       <main className="p-4">
//         <Outlet />
//       </main>
//       {/* Maybe no footer here to keep it clean */}
//     </div>
//   );
// }



// app/audience/layout.tsx
import AppHeader from "@/components/ui/AppHeader";
import ProfileSection from "@/components/ui/ProfileSection";

export default function AudienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      {/* <AppHeader isShareButtonVisible={false} /> */}
      <ProfileSection 
        slogan='“One for all”' 
        title='Welcome to Gadgets and Things!'
      />
      <main className="p-4">
        {children}
      </main>
    </div>
  );
}




