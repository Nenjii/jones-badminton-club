"use client";

import { motion } from "framer-motion";

/**
 * ArenaBackground - Pro Court Aesthetic
 * Deep Navy with subtle court line pattern and emerald accents
 */
export function ArenaBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: -1 }}>
      {/* Base - Deep Navy Arena */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% -20%, rgba(16, 185, 129, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(16, 185, 129, 0.05) 0%, transparent 40%),
            radial-gradient(ellipse at 20% 60%, rgba(6, 182, 212, 0.05) 0%, transparent 30%),
            linear-gradient(180deg, #0f172a 0%, #020617 100%)
          `
        }}
      />
      
      {/* Court Line Pattern - Subtle */}
      <div 
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 49.5%, rgba(255,255,255,0.025) 49.5%, rgba(255,255,255,0.025) 50.5%, transparent 50.5%),
            linear-gradient(90deg, transparent 49.5%, rgba(255,255,255,0.025) 49.5%, rgba(255,255,255,0.025) 50.5%, transparent 50.5%)
          `,
          backgroundSize: '80px 80px',
        }}
      />
      
      {/* Center Court Line - Emerald glow */}
      <div 
        className="absolute top-1/2 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(16, 185, 129, 0.15) 20%, rgba(16, 185, 129, 0.2) 50%, rgba(16, 185, 129, 0.15) 80%, transparent 100%)',
        }}
      />
      
      {/* Ambient Glow Effects */}
      <AmbientGlow />
    </div>
  );
}

/**
 * SimpleBackground - Simple gradient without animations (for auth pages)
 */
export function SimpleBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: -1 }}>
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, rgba(16, 185, 129, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 100% 100%, rgba(16, 185, 129, 0.05) 0%, transparent 40%),
            linear-gradient(180deg, #0f172a 0%, #020617 100%)
          `
        }}
      />
      {/* Subtle grid */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 49.5%, rgba(255,255,255,0.02) 49.5%, rgba(255,255,255,0.02) 50.5%, transparent 50.5%),
            linear-gradient(90deg, transparent 49.5%, rgba(255,255,255,0.02) 49.5%, rgba(255,255,255,0.02) 50.5%, transparent 50.5%)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
}

// Alias for backward compatibility
export const ArenaBackgroundSimple = SimpleBackground;

/**
 * AmbientGlow - Subtle emerald ambient lighting
 */
function AmbientGlow() {
  return (
    <div className="absolute inset-0">
      {/* Top emerald glow - subtle arena lighting */}
      <motion.div
        className="absolute w-[600px] h-[400px]"
        style={{
          background: 'radial-gradient(ellipse, rgba(16, 185, 129, 0.06) 0%, transparent 70%)',
          filter: 'blur(80px)',
          top: '-10%',
          left: '30%',
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Bottom corner glow */}
      <motion.div
        className="absolute w-[500px] h-[400px]"
        style={{
          background: 'radial-gradient(ellipse, rgba(16, 185, 129, 0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
          bottom: '0%',
          right: '10%',
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      
      {/* Left side subtle glow */}
      <motion.div
        className="absolute w-[400px] h-[500px]"
        style={{
          background: 'radial-gradient(ellipse, rgba(6, 182, 212, 0.03) 0%, transparent 70%)',
          filter: 'blur(50px)',
          top: '40%',
          left: '-5%',
        }}
        animate={{
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />
    </div>
  );
}

/**
 * CourtOverlay - Additional court-themed decoration for specific sections
 */
export function CourtOverlay() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Service line */}
      <div 
        className="absolute left-1/4 right-1/4 h-px top-1/3"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(16, 185, 129, 0.1) 50%, transparent 100%)',
        }}
      />
      {/* Side lines */}
      <div 
        className="absolute top-1/4 bottom-1/4 w-px left-1/4"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(16, 185, 129, 0.08) 50%, transparent 100%)',
        }}
      />
      <div 
        className="absolute top-1/4 bottom-1/4 w-px right-1/4"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(16, 185, 129, 0.08) 50%, transparent 100%)',
        }}
      />
    </div>
  );
}
