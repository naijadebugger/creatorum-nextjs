// import DigitalDetails from "../../features/audience-view/cards/digital/DigitalDetails.js";

// export default function DigitalDetailsPage(){
//     return (
//         <DigitalDetails />
//     )
// }

// app/audience/digital-details/page.tsx
'use client'; 

// Use the @ alias to point to your new root features folder
import DigitalDetails from "@/features/audience/cards/digital/DigitalDetails";

export default function DigitalDetailsPage(){
    return (
        <main className="p-4">
            <DigitalDetails />
        </main>
    );
}