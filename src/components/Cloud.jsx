import { motion } from 'framer-motion';

const Cloud = ({ size = 'normal', duration = 60, delay = 0, top = '20%', opacity = 0.8 }) => {
  const sizeMap = {
    tiny: 'scale-50',
    small: 'scale-100',
    normal: 'scale-200',
    large: 'scale-400',
  };

  return (
    <motion.div
      className={`absolute ${sizeMap[size]} pointer-events-none`}
      style={{ top, opacity }}
      animate={{ x: ['calc(-100vw)', 'calc(120vw)'] }}
      transition={{ duration, repeat: Infinity, ease: 'linear', delay }}
    >
      <div className="relative w-[54px] h-[5px] bg-white rounded-[10px]">
        <div className="absolute w-3 h-3 rounded-full bg-white shadow-inner -left-[3px] bottom-0 z-10"></div>
        <div className="absolute w-4 h-4 rounded-full bg-white -left-[3px] bottom-1 z-9" style={{ marginLeft: '13px' }}></div>
        <div className="absolute w-5 h-5 rounded-full bg-white -left-[3px] bottom-2 z-8" style={{ marginLeft: '32px' }}></div>
        <div className="absolute w-3 h-3 rounded-full bg-white -left-[3px] bottom-0 z-7" style={{ marginLeft: '50px' }}></div>
      </div>
    </motion.div>
  );
};

export default Cloud;
