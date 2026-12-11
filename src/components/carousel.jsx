// export default function Carousel({ slides }) {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const prevSlide = () => {
//     setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : ""));
//   };
//   return (
//     <>
//       <h1> hello from carousel</h1>
//     </>
//   );
// }
// import  review from '../components/review.jsx' 

// import { PopoverPopupCssVariables } from "@base-ui/react";
// import { useState } from "react";

// // export default function Carousel ({slides}){
// //   // let slides = ['review,review,review ']
// //   return  (
// //     <div className='w-[60%] m-auto'>
// //       <Carousel slides={slides}/> 
// //     </div>
// //   ) 
// // }


//  function Carousel(){
//   const [Index,setIndex] = useState(0);
//   const maxIndex = people.length - 3;

//   const next = () => setIndex(Index >= maxIndex ? 0 : Index + 1);
//   const prev = () => setIndex(index <= 0 ? maxIndex : index - 0);


//   return(
//     <section className="bg-white w-full overflow-x-hidden py-10 px-6">
//   <div className="flex flex-col items-center max-w-6xl w-full mx-auto">
//     <h2 className="text-2xl md:text-5xl font-semibold text-gray-900 text-center">
//       Trusted by Floral Professionals Worldwide
//     </h2>
//   </div>

//   <div className="flex flex-row items-center gap-3 max-w-6xl w-full mx-auto mt-8">

//     <button className=" w-10 h-10 rounded-full bg-[#eef6f1] flex items-center justify-center text-gray-700 text-lg">
//       ←
//     </button>

//     <div className="flex flex-row flex-wrap justify-between gap-4 w-full">

//       <div className="flex flex-col justify-between bg-[#eef6f1] rounded-2xl p-6 w-full md:w-[31%] ">
//         <p className="text-sm  text-gray-700">
//           FlowerChat's AI Plant Doctor saved my entire lavender crop from a fungal infection I couldn't identify. I uploaded a photo, and within minutes, I had a diagnosis and a step-by-step organic treatment plan. It's like having a master gardener in my pocket 24/7. This platform has already paid for itself ten times over.
//         </p>

//         <div class='review' className="flex flex-row items-center gap-3 mt-8">
//           <img src={elana} alt="elana" className="w-12 h-12 rounded-full object-cover" />
//           <div className="flex flex-col">
//             <p className="text-sm font-medium text-gray-900">Elena Vargas</p>
//             <p className="text-xs text-gray-600">Owner of 'Sunshine Meadow Farm', Zone 7b</p>
//             <p>⭐⭐⭐⭐⭐</p>
//           </div>
//         </div>
//       </div>

//       <div className="flex flex-col justify-between bg-[#eef6f1] rounded-2xl p-6 w-full md:w-[31%] ">
//         <p className="text-sm  text-gray-700">
//           FlowerChat's AI Plant Doctor saved my entire lavender crop from a fungal infection I couldn't identify. I uploaded a photo, and within minutes, I had a diagnosis and a step-by-step organic treatment plan. It's like having a master gardener in my pocket 24/7. This platform has already paid for itself ten times over.
//         </p>
//         <div className="flex flex-row items-center gap-3 mt-8">
//           <img src={elana} alt="elana" className="w-12 h-12 rounded-full object-cover" />
//           <div className="flex flex-col">
//             <p className="text-sm font-medium text-gray-900">Elena Vargas</p>
//             <p className="text-xs text-gray-600">Owner of 'Sunshine Meadow Farm', Zone 7b</p>
//             <p>⭐⭐⭐⭐⭐</p>
//           </div>
//         </div>
//       </div>

//       <div className="flex flex-col justify-between bg-[#eef6f1] rounded-2xl p-6 w-full md:w-[31%] ">
//         <p className="text-sm  text-gray-700">
//           FlowerChat's AI Plant Doctor saved my entire lavender crop from a fungal infection I couldn't identify. I uploaded a photo, and within minutes, I had a diagnosis and a step-by-step organic treatment plan. It's like having a master gardener in my pocket 24/7. This platform has already paid for itself ten times over.
//         </p>
//         <div className="flex flex-row items-center gap-3 mt-8">
//           <img src={elana} alt="Elana" className="w-12 h-12 rounded-full object-cover" />
//           <div className="flex flex-col">
//             <p className="text-sm font-medium text-gray-900">Elena Vargas</p>
//             <p className="text-xs text-gray-600">Owner of 'Sunshine Meadow Farm', Zone 7b</p>
//             <p>⭐⭐⭐⭐⭐</p>
//           </div>
//         </div>
//       </div>

//     </div>
//     <button className=" w-10 h-10 rounded-full bg-[#1a8a3a] flex items-center justify-center text-white text-lg">
//       →
//     </button>

//   </div>
// </section>
//   )
//  }
//  export default Carousel


// import { useState } from "react";

// const people = [
//   {
//     img: "elena.png",
//     name: "Elena Vargas",
//     role: "Owner of 'Sunshine Meadow Farm', Zone 7b",
//     text: "FlowerChat's AI Plant Doctor saved my entire lavender crop from a fungal infection I couldn't identify. I uploaded a photo, and within minutes, I had a diagnosis and a step-by-step organic treatment plan. It's like having a master gardener in my pocket 24/7. This platform has already paid for itself ten times over.",
//   },
//   {
//     img: "marcus.png",
//     name: "Marcus Chen",
//     role: "Owner, Bloom & Co. Florists",
//     text: "I manage 3 flower shops and FlowerChat has cut my waste by 40%. The demand forecasting is scary accurate. I now order exactly what I need, when I need it. No more throwing away dead stock every Monday morning.",
//   },
//   {
//     img: "amara.png",
//     name: "Amara Okafor",
//     role: "Home Gardener, Lagos",
//     text: "As a beginner, I killed every rose I touched. Now my garden is thriving. The daily care reminders and disease detection are a game changer. I just take a picture and FlowerChat tells me exactly what to do.",
//   },
//   {
//     img: "sofia.png",
//     name: "Sofia Rossi",
//     role: "Wedding Florist, Milan",
//     text: "Our wedding clients love the instant bouquet visualizer. We close deals faster and our reviews have never been better. FlowerChat is now part of every consultation.",
//   },
// ];

// export default function TestimonialsCarousel() {
//   const [index, setIndex] = useState(0);
//   const maxIndex = people.length - 3;

//   const next = () => setIndex(index >= maxIndex ? 0 : index + 1);
//   const prev = () => setIndex(index <= 0 ? maxIndex : index - 1);

//   return (
//     <section className="bg-white w-full overflow-x-hidden py-10 px-6">
//       {/* TITLE */}
//       <div className="flex flex-col items-center max-w-6xl w-full mx-auto">
//         <h2 className="text-2xl md:text-4xl font-bold text-gray-900 text-center">
//           Trusted by Floral Professionals Worldwide
//         </h2>
//       </div>

//       {/* CARDS + ARROWS - left to right */}
//       <div className="flex flex-row items-center gap-3 max-w-6xl w-full mx-auto mt-8">

//         {/* LEFT ARROW - NOW E DEY WORK */}
//         <button onClick={prev} className="shrink-0 w-8 h-8 rounded-full bg-[#eef6f1] flex items-center justify-center text-gray-700 text-lg">
//           ←
//         </button>

//         {/* CAROUSEL WINDOW */}
//         <div className="overflow-hidden w-full">
//           <div
//             className="flex flex-row transition-transform duration-500 ease-in-out gap-4"
//             style={{ transform: `translateX(-${index * 33.333}%)` }}
//           >
//             {people.map((p, i) => (
//               <div key={i} className="flex flex-col justify-between bg-[#eef6f1] rounded-2xl p-6 w-full md:w-[31%] shrink-0">
//                 <p className="text-sm leading-6 text-gray-700">{p.text}</p>
//                 <div className="flex flex-row items-center gap-3 mt-8">
//                   <img src={p.img} alt={p.name} className="w-12 h-12 rounded-full object-cover" />
//                   <div className="flex flex-col">
//                     <p className="text-sm font-medium text-gray-900">{p.name}</p>
//                     <p className="text-xs text-gray-600">{p.role}</p>
//                     <p className="text-xs text-orange-400 mt-1">⭐⭐⭐⭐⭐</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* RIGHT ARROW - NOW E DEY WORK */}
//         <button onClick={next} className="shrink-0 w-8 h-8 rounded-full bg-[#1a8a3a] flex items-center justify-center text-white text-lg">
//           →
//         </button>
//       </div>
//     </section>
//   );
// }
