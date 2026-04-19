import { details } from "framer-motion/client";

// export const gadgetsAndThings = [
// export const gadgetsAndThingsDigital = [
//   {
//     id: 0,
//     slug: "mentorship-session",
//     title: "Mentorship Session: See what the pros are doing.",
//     image: "/images/audience/digital-images/image0.png",
//     price: 1500,
//     btnText: "Book me Now",
//     action: "BOOKING",
//     details: "Not Available for now, Check back later!"
//   },
// {
//     id: 1,
//     slug:"free-guide",
//     title: "FREE Guide from Zero to Hero in 10 days",
//     subtitle: "The beginner ultimate pack",
//     image: "/images/audience/digital-images/image1.png",
//     btnText: "Download",
//     action: "DOWNLOAD",
//     details: "Not Available for now, Check back later!"
//   },
//   {
//     id: 2,
//     slug:"my-tools",
//     title: "All about My Tools!",
//     subtitle: "A guide to discovering everything to know...",
//     image: "/images/audience/digital-images/image2.png",
//     price: 2300,
//     btnText: "Buy Now",
//     action: "BUY",
//     details: "Not Available for now, Check back later!"
//   },
//   {
//     id: 3,
//     slug: "get-tickets",
//     title: "Get tickets 20% off for my upcoming Webinar",
//     image: "/images/audience/digital-images/image3.png",
//     price: 500000,
//     btnText: "Get my Ticket!",
//     action: "TICKET",
//     details: "Not Available for now, Check back later!"
//   },
//   {
//     id: 4,
//     slug: "weekly-magazines-sign-up",
//     title: "Sign up for my weekly magazine FREE!",
//     subtitle: "Join 2.3M subscribers NOW",
//     image: "/images/audience/digital-images/image4.png",
//     price: 200000,
//     btnText: "Sign Up Here!",
//     action: "SIGNUP", 
//     // based on the Figma, i think others may exclude this
//     //  for the product details page
//     details: "Weekly magazine sign up, Get it FREE!" 
//   },
//   {
//     id: 5,
//     slug: "my-new-template",
//     title: "My New Template: tools to organize",
//     image: "/images/audience/digital-images/image5.png",
//     price: 3000000,
//     btnText: "Get Mine",
//     // action: "GET_MINE"
//     action: "GET_NEW_TEMPLATE",
//     details: "Not Available for now, Check back later!"
//   }
// ]

// export const gadgetsAndThingsProducts = [
//   {
//     id: 0,
//     slug: "iphone-7",
//     title: "Iphone 7",
//     // image: "",
//     images: [
//       "/images/audience/products-images/iphone-7/image0.png",
//       // "/images/audience/products-images/iphone-7/image1.png",
//     ],
//     price: 93000,
//     description: "",
//     keySpecifications: {
//        processor: "" ,
//        display: "" ,
//        memory: "" ,
//        storage: "",
//        battery: "",
//        camera: "" ,
//        weight: "",
//        colorOptions: 
//         ['', '', ' ', '']
//       ,
//     },
//     safetyTips: "",
//     dateReleased: "",
//     displayName: ""
//   },
// {
//     id: 1,
//     slug:"rolex-1",
//     title: "Rolex",
//     images: [
//       "/images/audience/products-images/rolex-1/image0.png",
//       // "/images/audience/products-images/rolex-1/image1.png",
//     ],
//     price: 32000,
//     description: "",
//     keySpecifications: {
//        processor: "" ,
//        display: "" ,
//        memory: "" ,
//        storage: "",
//        battery: "",
//        camera: "" ,
//        weight: "",
//        colorOptions: 
//         ['', '', ' ', '']
//       ,
//     },
//     safetyTips: "",
//     dateReleased: "",
//     displayName: ""
//   },
//   {
//     id: 2,
//     slug:"rolex-2",
//     title: "Rolex",
//     images: [
//       "/images/audience/products-images/rolex-2/image0.png",
//       "/images/audience/products-images/rolex-2/image1.png",
//     ],
//     price: 32000,
//     description: "",
//     keySpecifications: {
//        processor: "" ,
//        display: "" ,
//        memory: "" ,
//        storage: "",
//        battery: "",
//        camera: "" ,
//        weight: "",
//        colorOptions: 
//         ['', '', ' ', '']
//       ,
//     },
//     safetyTips: "",
//     dateReleased: "",
//     displayName: ""
//   },
//   {
//     id: 3,
//     slug: "apple-macbook-air",
//     title: "Apple Macbook Air",
//     images: [
//       "/images/audience/products-images/apple-macbook-air/image0.png",
//       // "/images/audience/products-images/apple-macbook-air/image1.png",
//     ],
//     price: 500000,
//     description: "Experience blazing-fast performance and all day battery life with the Apple Macbook Air powered by the M2 chip. Featuring a stunning 13.6 inch liquid retina display, sleek all-aluminum unibody design, and a fanless cooling system for silent operation. Perfect for students, creatives, and professionals who want powerful performance in a lightweight design.",
//     keySpecifications: {
//        processor: "Apple M2 Chip (8-core CPU, 10-core GPU)" ,
//        display: "13.6 inch Liquid Retina (2560x1664)" ,
//        memory: "8GB unified memory" ,
//        storage: "256GB SSD",
//        battery: "Up to 18 hours",
//        camera: "1080p Facetime HD" ,
//        weight: "1.24 kg",
//        colorOptions: 
//         ['Midnight', 'Starlight', 'Space Gray', 'Silver']
//       ,
//     },
//     safetyTips: "Ensure to pay through the escrow system. Once you have received your product, click on the “Confirm Delivery” Button to complete transaction",
//     dateReleased: "",
//     displayName: "Apple Macbook Air (M2, 13-inch, 2022)"
//   },
//   {
//     id: 4,
//     slug: "sony-atr-v",
//     title: "Sony A7R V",
//     images: [
//       "/images/audience/products-images/sony-atr-v/image0.png",
//       "/images/audience/products-images/sony-atr-v/image1.png",
//     ],
//     price: 200000,
//     description: "",
//     keySpecifications: {
//        processor: "" ,
//        display: "" ,
//        memory: "" ,
//        storage: "",
//        battery: "",
//        camera: "" ,
//        weight: "",
//        colorOptions: 
//         ['', '', ' ', '']
//       ,
//     },
//     safetyTips: "",
//     dateReleased: "",
//     displayName: ""
//   },
//   {
//     id: 5,
//     slug: "workspace-setup",
//     title: "Workspace Setup",
//     images: [
//       "/images/audience/products-images/workspace-setup/image0.png",
//       "/images/audience/products-images/workspace-setup/image1.png",
//     ],
//     price: 3000000,
//     description: "",
//     keySpecifications: {
//        processor: "" ,
//        display: "" ,
//        memory: "" ,
//        storage: "",
//        battery: "",
//        camera: "" ,
//        weight: "",
//        colorOptions: 
//         ['', '', ' ', '']
//       ,
//     },
//     safetyTips: "",
//     dateReleased: "",
//     displayName: ""
//   }
// ]

// export const gadgetsAndThingsFundIt = [ 
//   {
//     id: 0,
//     slug: "cleanup-of-gulf-of-guinea",
//     title: "Cleanup of Gulf of Guinea: Enough is enough",
//     subtitle: "Help support volunteers to clean up our...",
//     image: "/images/audience/fund-it-images/cleanup-of-gulf-of-guinea.png",
//     // url: 
//     // btnText:"View Details",
//     btnText:"Donate",
//     action: "View_Details"
//   },
//   {
//     id: 1,
//     slug: "help-save-sheep",
//     title: "Save Blah blah blah sheep: They aren’t feeling good",
//     subtitle: "Contribute against animal(sheep) cruelty in Nigeria",
//     image: "/images/audience/fund-it-images/sheep.png",
//     // url: 
//     btnText:"Help Save Sheep!",
//     action: "Help_Save_Sheep"
//   },
//   {
//     id: 2,
//     slug: "contribute",
//     title: "Help your guy out",
//     subtitle: "Your support would go a long way in my hustle",
//     image: "/images/audience/fund-it-images/guy.png",
//     // url: 
//     btnText:"contribute",
//     action: "CONTRIBUTE"
//   },
//   {
//     id: 3,
//     slug: "funding",
//     title: "Funding for my friend",
//     subtitle: "Help my friend pay for his next year’s tution",
//     image: "/images/audience/fund-it-images/funding.png",
//     // url: 
//     btnText:"Fund me",
//     action: "FUND"
//   }
// ];

// export const gadgetsAndThingsLinks = [
//   {
//     id: 0,
//     slug: "sony-referral",
//     title: "Sony’s Sign Up Referral",
//     subtitle: "Get a free trial extension when you sign up with my link.",
//     image: "/images/audience/tab-links/links-tab-images/sony-referral.png",
//     url: "https://sony.com/signup?ref=chibuikem",
//     action: "EXTERNAL_LINK"
//   },
//   {
//     id: 1,
//     slug: "instagram-handle",
//     title: "Instagram Handle",
//     subtitle: "Check me out on IG using this link.",
//     image: "/images/audience/tab-links/links-tab-images/instagram-logo.png",
//     url: "https://instagram.com/yourhandle",
//     action: "SOCIAL_LINK"
//   },
//   {
//     id: 2,
//     slug: "tiktok-handle",
//     title: "TikTok Handle",
//     subtitle: "Check me out on TikTok using this link.",
//     image: "/images/audience/tab-links/links-tab-images/tiktok-logo.png",
//     url: "https://tiktok.com/@yourhandle",
//     action: "SOCIAL_LINK"
//   }
// ];