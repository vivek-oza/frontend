import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { Lightbulb, Search, Brain, Eye, CheckCircle } from "lucide-react";

export default function CreativeProcessOrbiting() {
  const iconColor = "#FF5722"; // consistent, dark color

  return (
    <div className="relative flex h-[500px] flex-col items-center justify-center overflow-hidden bg-background">
      {/* Main orbiting creative process steps with labels */}
      <OrbitingCircles iconSize={58}>
        <div className="flex flex-col items-center">
          <Lightbulb color={iconColor} size={44} />
          <span className="mt-2 text-xs font-semibold" style={{ color: iconColor }}>IDEA</span>
        </div>
        <div className="flex flex-col items-center">
          <Search color={iconColor} size={44} />
          <span className="mt-2 text-xs font-semibold" style={{ color: iconColor }}>RESEARCH</span>
        </div>
        <div className="flex flex-col items-center">
          <Brain color={iconColor} size={44} />
          <span className="mt-2 text-xs font-semibold" style={{ color: iconColor }}>BRAINSTORM</span>
        </div>
        <div className="flex flex-col items-center">
          <Eye color={iconColor} size={44} />
          <span className="mt-2 text-xs font-semibold" style={{ color: iconColor }}>VISION</span>
        </div>
        <div className="flex flex-col items-center">
          <CheckCircle color={iconColor} size={44} />
          <span className="mt-2 text-xs font-semibold" style={{ color: iconColor }}>DECIDE</span>
        </div>
      </OrbitingCircles>
      {/* Center design stays "CC" only */}
      <div className="absolute left-1/2 top-1/2 flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="w-32 h-32 bg-neon/10 backdrop-blur-lg rounded-full p-4 border-2 border-neon/30 shadow-2xl flex flex-col items-center justify-center">
          <span className="w-20 h-20 bg-neon rounded-full flex items-center justify-center text-white font-bold text-3xl">
            CC
          </span>
        </div>
      </div>
    </div>
  );
}










// import { OrbitingCircles } from "@/components/ui/orbiting-circles";
// import { Lightbulb, Search, Brain, Eye, CheckCircle } from "lucide-react";

// export default function CreativeProcessOrbiting() {
//   return (
//     <div className="relative flex h-[500px] flex-col items-center justify-center overflow-hidden bg-background">
//       {/* Main orbiting creative process steps */}
//       <OrbitingCircles iconSize={44}>
//         <Lightbulb color="#FF5722" size={44}/>
//         <Search color="#FF5722" size={44}/>
//         <Brain color="#FF5722" size={44}/>
//         <Eye color="#FF5722" size={44}/>
//         <CheckCircle color="#FF5722" size={44}/>
//       </OrbitingCircles>
//       {/* (Optional) Extra inner orbit, for smaller icons, or remove as needed */}
      
//       {/* <OrbitingCircles iconSize={30} radius={100} reverse speed={2}>
//         <Lightbulb color="#FF5722" />
//         <Search color="#FF5722" />
//         <Brain color="#FF5722" />
//         <Eye color="#FF5722" />
//         <CheckCircle color="#FF5722" />
//       </OrbitingCircles>
//       */}
//       {/* Center label or design */}
//       <div className="absolute left-1/2 top-1/2 flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-10">
//         <div className="w-32 h-32 bg-neon/10 backdrop-blur-lg rounded-full p-4 border-2 border-neon/30 shadow-2xl flex flex-col items-center justify-center">
//           <span className="w-20 h-20 bg-neon rounded-full flex items-center justify-center text-white font-bold text-3xl">
//             CC
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }













// import { Lightbulb, Search, Brain, Eye, CheckCircle } from "lucide-react";
// import { OrbitingCircles } from "@/components/ui/orbiting-circles";

// const steps = [
//   { icon: <Lightbulb color="#FF5722" />, label: "IDEA" },
//   { icon: <Search color="#FF7043" />, label: "RESEARCH" },
//   { icon: <Brain color="#FF8A65" />, label: "BRAINSTORM" },
//   { icon: <Eye color="#FFAB91" />, label: "VISION" },
//   { icon: <CheckCircle color="#FFCCBC" />, label: "DECIDE" },
// ];

// export default function CreativeProcessOrbit() {
//   return (
//     <div className="relative w-full flex flex-col items-center py-24 bg-background min-h-[540px]">
//       <h2 className="text-5xl font-bold italic-modern text-center mb-6">
//         Our Creative <span className="text-neon">Process</span>
//       </h2>
//       <p className="text-xl text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
//         A systematic approach to bringing your vision to life through creative excellence
//       </p>
//       <div className="relative w-[520px] h-[520px] flex items-center justify-center mx-auto">
//         {/* Animated central circle */}
//         <div className="absolute left-1/2 top-1/2 flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-10">
//           <div className="w-24 h-24 bg-neon/10 backdrop-blur-lg rounded-full p-6 border-2 border-neon/30 shadow-2xl flex flex-col items-center justify-center">
//             <span className="w-10 h-10 bg-neon rounded-full mb-2 flex items-center justify-center text-white font-bold text-lg">
//               CC
//             </span>
//             <span className="text-base font-bold italic-modern text-neon">Creative Excellence</span>
//           </div>
//         </div>
//         {/* Animated orbiting steps */}
//         <OrbitingCircles
//           radius={180}
//           iconSize={62}
//           duration={24}
//           className="transition-all"
//         >
//           {steps.map((step, i) => (
//             <div
//               key={step.label}
//               className="flex flex-col items-center justify-center"
//             >
//               <div className="w-14 h-14 flex items-center justify-center rounded-full shadow-lg mb-2"
//                    style={{
//                      background: `rgba(255,87,34,0.06)`,
//                      border: `2.5px solid ${step.icon.props.color}`,
//                    }}
//               >
//                 {step.icon}
//               </div>
//               <span className="text-xs font-semibold" style={{ color: step.icon.props.color }}>
//                 {step.label}
//               </span>
//             </div>
//           ))}
//         </OrbitingCircles>
//       </div>
//     </div>
//   );
// }


















// 'use client';

// import { motion } from 'motion/react';
// import { useEffect, useRef, useState } from 'react';
// import { Lightbulb, Search, Brain, Eye, CheckCircle } from 'lucide-react';

// const CreativeProcess = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const sectionRef = useRef<HTMLDivElement>(null);

//   const processSteps = [
//     {
//       id: 'idea',
//       title: 'IDEA',
//       icon: Lightbulb,
//       description: 'Conceptualizing creative solutions',
//       color: '#FF5722',
//       delay: 0.2
//     },
//     {
//       id: 'research',
//       title: 'RESEARCH',
//       icon: Search,
//       description: 'Deep market and user analysis',
//       color: '#FF7043',
//       delay: 0.4
//     },
//     {
//       id: 'brainstorm',
//       title: 'BRAIN STORM',
//       icon: Brain,
//       description: 'Collaborative ideation sessions',
//       color: '#FF8A65',
//       delay: 0.6
//     },
//     {
//       id: 'vision',
//       title: 'VISION',
//       icon: Eye,
//       description: 'Defining the creative direction',
//       color: '#FFAB91',
//       delay: 0.8
//     },
//     {
//       id: 'decide',
//       title: 'DECIDE',
//       icon: CheckCircle,
//       description: 'Finalizing the best approach',
//       color: '#FFCCBC',
//       delay: 1.0
//     }
//   ];

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//         }
//       },
//       { threshold: 0.3 }
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => {
//       if (sectionRef.current) {
//         observer.unobserve(sectionRef.current);
//       }
//     };
//   }, []);

//   // SVG Path for connecting lines
//   const CircularPath = ({ radius = 280, isVisible = false }) => (
//     <svg 
//       className="absolute inset-0 w-full h-full" 
//       viewBox="0 0 800 800"
//       style={{ zIndex: 1 }}
//     >
//       <motion.circle
//         cx="400"
//         cy="400"
//         r={radius}
//         fill="none"
//         stroke="url(#gradient)"
//         strokeWidth="3"
//         strokeDasharray="8 8"
//         initial={{ pathLength: 0, opacity: 0 }}
//         animate={{ 
//           pathLength: isVisible ? 1 : 0, 
//           opacity: isVisible ? 0.6 : 0 
//         }}
//         transition={{ duration: 2, ease: "easeInOut" }}
//       />
//       <defs>
//         <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
//           <stop offset="0%" stopColor="#FF5722" stopOpacity="0.8" />
//           <stop offset="50%" stopColor="#FF7043" stopOpacity="0.6" />
//           <stop offset="100%" stopColor="#FFAB91" stopOpacity="0.4" />
//         </linearGradient>
//       </defs>
//     </svg>
//   );

//   return (
//     <section ref={sectionRef} className="py-24 bg-background overflow-hidden">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8">
//         {/* Section Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-20"
//         >
//           <motion.h2
//             className="text-5xl lg:text-6xl font-bold serif-font italic-modern mb-6"
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.9 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//           >
//             Our Creative{' '}
//             <span className="text-neon">Process</span>
//           </motion.h2>
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="text-xl text-muted-foreground max-w-2xl mx-auto"
//           >
//             A systematic approach to bringing your vision to life through creative excellence
//           </motion.p>
//         </motion.div>

//         {/* Circular Process Diagram */}
//         <div className="relative flex items-center justify-center mb-20">
//           <div className="relative w-[800px] h-[800px]">
//             {/* Background Circle with SVG */}
//             <CircularPath isVisible={isVisible} />
            
//             {/* Brush Stroke Background */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.8 }}
//               animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
//               transition={{ duration: 1, delay: 0.5 }}
//               className="absolute inset-0 flex items-center justify-center"
//             >
//               <div className="w-32 h-32 bg-neon/10 rounded-full blur-3xl animate-pulse" />
//             </motion.div>

//             {/* Process Steps */}
//             {processSteps.map((step, index) => {
//               const angle = (index / processSteps.length) * 2 * Math.PI - Math.PI / 2;
//               const radius = 280;
//               const x = Math.cos(angle) * radius + 400;
//               const y = Math.sin(angle) * radius + 400;

//               return (
//                 <motion.div
//                   key={step.id}
//                   className="absolute transform -translate-x-1/2 -translate-y-1/2"
//                   style={{ left: x, top: y, zIndex: 10 }}
//                   initial={{ opacity: 0, scale: 0 }}
//                   animate={{ 
//                     opacity: isVisible ? 1 : 0, 
//                     scale: isVisible ? 1 : 0 
//                   }}
//                   transition={{ 
//                     duration: 0.6, 
//                     delay: step.delay,
//                     type: "spring",
//                     stiffness: 200
//                   }}
//                   whileHover={{ 
//                     scale: 1.1,
//                     z: 20
//                   }}
//                 >
//                   <div className="relative group">
//                     {/* Card */}
//                     <div className="bg-card border-2 border-border/20 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 group-hover:border-neon/50 backdrop-blur-sm w-56">
//                       {/* Icon */}
//                       <div 
//                         className="w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto shadow-lg"
//                         style={{ backgroundColor: `${step.color}20` }}
//                       >
//                         <step.icon 
//                           size={32} 
//                           style={{ color: step.color }}
//                         />
//                       </div>
                      
//                       {/* Title */}
//                       <h3 className="text-xl font-bold serif-font text-center mb-3">
//                         {step.title}
//                       </h3>
                      
//                       {/* Description */}
//                       <p className="text-sm text-muted-foreground text-center leading-relaxed">
//                         {step.description}
//                       </p>
//                     </div>
//                   </div>
//                 </motion.div>
//               );
//             })}

//             {/* Center Element */}
//             <motion.div
//               className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
//               initial={{ opacity: 0, scale: 0 }}
//               animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0 }}
//               transition={{ duration: 0.8, delay: 1.2 }}
//               style={{ zIndex: 15 }}
//             >
//               <div className="bg-neon/10 backdrop-blur-lg rounded-full p-8 border-2 border-neon/30 shadow-2xl">
//                 <div className="text-center">
//                   <div className="w-16 h-16 bg-neon rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-neon/30">
//                     <span className="text-white font-bold text-xl">CC</span>
//                   </div>
//                   <h4 className="text-lg font-bold serif-font text-neon">
//                     Creative Excellence
//                   </h4>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>

//         {/* Bottom CTA */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
//           transition={{ duration: 0.8, delay: 1.5 }}
//           className="text-center"
//         >
//           <motion.button
//             whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 87, 34, 0.4)" }}
//             whileTap={{ scale: 0.95 }}
//             className="bg-neon text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-neon/30 hover:shadow-neon/50 transition-all duration-300"
//           >
//             Start Your Project
//           </motion.button>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default CreativeProcess;