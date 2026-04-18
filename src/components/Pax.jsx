import { motion, AnimatePresence } from 'framer-motion'

export default function Pax({ src = '/PeacefulPax.png' }) {
  return (
    // Outer wrapper handles the floating animation — stays stable across image swaps
    <motion.div
      animate={{ scale: [1, 1.022, 1], y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      style={{ position: 'relative', width: '100%', maxWidth: 420, display: 'inline-block' }}
    >
      {/* Image crossfade — AnimatePresence swaps images with a smooth opacity transition */}
      <AnimatePresence mode="wait">
        <motion.img
          key={src}
          src={src}
          alt="Pax, your buddy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            mixBlendMode: 'screen',
            WebkitMaskImage: 'radial-gradient(ellipse 72% 72% at 50% 50%, black 45%, transparent 72%)',
            maskImage: 'radial-gradient(ellipse 72% 72% at 50% 50%, black 45%, transparent 72%)',
          }}
        />
      </AnimatePresence>

      {/* Breath fog — misty condensation fades out once on first load */}
      <motion.div
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2.6, ease: 'easeOut', delay: 0.4 }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(215,232,255,0.5) 0%, transparent 70%)',
          filter: 'blur(16px)',
          pointerEvents: 'none',
        }}
      />
    </motion.div>
  )
}
