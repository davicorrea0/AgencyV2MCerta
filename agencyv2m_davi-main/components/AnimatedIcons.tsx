import React from 'react';
import { motion } from 'framer-motion';

interface IconProps {
  className?: string;
  color?: string;
}

// SYSTEM TEAL GLOW STYLE
const defaultColor = "#00F0FF";

// 1. STRATEGY (Wireframe Globe)
export const IconStrategy: React.FC<IconProps> = ({ className = "w-12 h-12", color = defaultColor }) => (
  <div className={`relative ${className} flex items-center justify-center`}>
    <svg viewBox="0 0 48 48" className="w-full h-full drop-shadow-[0_0_8px_rgba(82,255,0,0.6)]">
      {/* Outer Circle */}
      <circle cx="24" cy="24" r="20" fill="none" stroke={color} strokeWidth="1.5" />
      <line x1="4" y1="24" x2="44" y2="24" stroke={color} strokeWidth="1.5" />
      <line x1="24" y1="4" x2="24" y2="44" stroke={color} strokeWidth="1.5" />

      {/* Animated Latitudes/Longitudes */}
      <motion.ellipse
        cx="24" cy="24" rx="10" ry="20"
        fill="none" stroke={color} strokeWidth="1.5"
        initial={{ rx: 20 }}
        animate={{ rx: [20, 0, 20] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      <motion.ellipse
        cx="24" cy="24" rx="20" ry="10"
        fill="none" stroke={color} strokeWidth="1.5"
        initial={{ ry: 20 }}
        animate={{ ry: [20, 0, 20] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />

      {/* Outer spinning brackets to add cyber feel */}
      <motion.g animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} style={{ originX: "24px", originY: "24px" }}>
        <path d="M 8 12 Q 4 24 8 36" fill="none" stroke={color} strokeWidth="2" strokeDasharray="4 4" />
        <path d="M 40 12 Q 44 24 40 36" fill="none" stroke={color} strokeWidth="2" strokeDasharray="4 4" />
      </motion.g>
    </svg>
  </div>
);

// 2. DESIGN (Isometric UI Wireframe)
export const IconDesign: React.FC<IconProps> = ({ className = "w-12 h-12", color = defaultColor }) => (
  <div className={`relative ${className} flex items-center justify-center`}>
    <svg viewBox="0 0 48 48" className="w-full h-full drop-shadow-[0_0_8px_rgba(82,255,0,0.6)]">
      <g stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round">
        {/* Isometric planes */}
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Main Plane */}
          <polygon points="24,12 42,21 24,30 6,21" fill="rgba(0,240,255,0.05)" />
          {/* Internal Grid Lines on Plane */}
          <line x1="15" y1="16.5" x2="33" y2="25.5" strokeDasharray="2 2" />
          <line x1="33" y1="16.5" x2="15" y2="25.5" strokeDasharray="2 2" />

          {/* Hovering UI Component 1 */}
          <motion.polygon
            points="24,6 30,9 24,12 18,9"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
          <motion.line x1="24" y1="12" x2="24" y2="20" strokeDasharray="1 2" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 3, repeat: Infinity }} />

          {/* Hovering UI Component 2 */}
          <motion.polygon
            points="12,18 18,21 12,24 6,21"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </motion.g>

        {/* Lower Plane */}
        <motion.polygon
          points="24,24 42,33 24,42 6,33"
          strokeDasharray="4 4"
          animate={{ y: [0, 2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        />
        <line x1="6" y1="21" x2="6" y2="33" strokeDasharray="1 3" />
        <line x1="42" y1="21" x2="42" y2="33" strokeDasharray="1 3" />
        <line x1="24" y1="30" x2="24" y2="42" strokeDasharray="1 3" />
      </g>
    </svg>
  </div>
);

// 3. DEVELOPMENT (Nodes and Data Flow)
export const IconDev: React.FC<IconProps> = ({ className = "w-12 h-12", color = defaultColor }) => (
  <div className={`relative ${className} flex items-center justify-center`}>
    <svg viewBox="0 0 48 48" className="w-full h-full drop-shadow-[0_0_8px_rgba(82,255,0,0.6)]">
      <g stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Core hexagon */}
        <polygon points="24,16 32,20 32,28 24,32 16,28 16,20" />
        <motion.circle cx="24" cy="24" r="2" fill={color} animate={{ scale: [1, 2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} />

        {/* Outer Bracket Lines */}
        <motion.path
          d="M 12 10 L 4 14 L 4 34 L 12 38"
          animate={{ x: [0, -2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M 36 10 L 44 14 L 44 34 L 36 38"
          animate={{ x: [0, 2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Data lines branching out */}
        <line x1="16" y1="20" x2="8" y2="16" strokeDasharray="2 4" />
        <line x1="16" y1="28" x2="8" y2="32" strokeDasharray="2 4" />
        <line x1="32" y1="20" x2="40" y2="16" strokeDasharray="2 4" />
        <line x1="32" y1="28" x2="40" y2="32" strokeDasharray="2 4" />

        <line x1="24" y1="16" x2="24" y2="6" strokeDasharray="2 4" />
        <line x1="24" y1="32" x2="24" y2="42" strokeDasharray="2 4" />

        {/* Moving data packets */}
        <motion.circle cx="24" cy="11" r="1.5" fill={color} animate={{ cy: [11, 6, 11] }} transition={{ duration: 1.5, repeat: Infinity }} />
        <motion.circle cx="24" cy="37" r="1.5" fill={color} animate={{ cy: [37, 42, 37] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }} />
        <motion.circle cx="12" cy="18" r="1.5" fill={color} animate={{ cx: [12, 8, 12], cy: [18, 16, 18] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }} />
        <motion.circle cx="36" cy="18" r="1.5" fill={color} animate={{ cx: [36, 40, 36], cy: [18, 16, 18] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.7 }} />
      </g>
    </svg>
  </div>
);

// 4. PROCESS (Layered Cyber Eye / Wave Element)
export const IconProcess: React.FC<IconProps> = ({ className = "w-12 h-12", color = defaultColor }) => (
  <div className={`relative ${className} flex items-center justify-center`}>
    <svg viewBox="0 0 48 48" className="w-full h-full drop-shadow-[0_0_8px_rgba(82,255,0,0.6)]">
      <g stroke={color} strokeWidth="1.5" fill="none">

        {/* Top floating waves */}
        <motion.path
          d="M 10 12 Q 24 -2 38 12"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M 6 18 Q 24 4 42 18"
          animate={{ y: [0, 2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        />

        {/* Main Eye Shape */}
        <motion.path
          d="M 4 24 Q 24 10 44 24"
          animate={{ d: ["M 4 24 Q 24 10 44 24", "M 4 24 Q 24 16 44 24", "M 4 24 Q 24 10 44 24"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M 4 24 Q 24 38 44 24"
          animate={{ d: ["M 4 24 Q 24 38 44 24", "M 4 24 Q 24 32 44 24", "M 4 24 Q 24 38 44 24"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
        />

        {/* Bottom floating waves */}
        <motion.path
          d="M 6 30 Q 24 44 42 30"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />
        <motion.path
          d="M 10 36 Q 24 50 38 36"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        />

        {/* Center glowing pupil */}
        <motion.circle
          cx="24" cy="24" r="5" fill={color}
          animate={{ scale: [1, 1.6, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Moving scanning line */}
        <motion.line
          x1="24" y1="10" x2="24" y2="38"
          stroke={color} strokeWidth="1" strokeDasharray="2 2"
          animate={{ rotate: [0, 180] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          style={{ originX: "24px", originY: "24px" }}
        />
      </g>
    </svg>
  </div>
);