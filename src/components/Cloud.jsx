import { motion } from 'framer-motion';

const Cloud = ({ size = 'normal', duration = 60, delay = 0, top = '20%', opacity = 0.8 }) => {
  const sizeMap = {
    tiny: 'w-16 h-10',
    small: 'w-32 h-16',
    normal: 'w-48 h-24',
    large: 'w-80 h-40',
  };

  return (
    <motion.div
      className={`absolute ${sizeMap[size]} pointer-events-none z-5`}
      style={{ top, opacity, filter: 'drop-shadow(0 2px 8px rgba(255, 255, 255, 0.5))' }}
      animate={{ x: ['-200px', 'calc(100vw + 200px)'] }}
      transition={{ duration, repeat: Infinity, ease: 'linear', delay }}
    >
      <div className={`relative bg-white/85 rounded-full flex items-center justify-center ${sizeMap[size]}`}>
        <div className="absolute w-1/4 h-1/3 rounded-full bg-white/90" style={{ left: '-10%', bottom: '10%' }}></div>
        <div className="absolute w-1/3 h-1/2 rounded-full bg-white/90" style={{ left: '15%', bottom: '5%' }}></div>
        <div className="absolute w-2/5 h-3/5 rounded-full bg-white/90" style={{ left: '40%', bottom: '0%' }}></div>
        <div className="absolute w-1/4 h-1/3 rounded-full bg-white/90" style={{ right: '-10%', bottom: '10%' }}></div>
      </div>
    </motion.div>
  );
};

export default Cloud;
