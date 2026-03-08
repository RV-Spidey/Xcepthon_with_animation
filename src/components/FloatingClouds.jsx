import { motion } from 'framer-motion';

const FloatingCloud = ({ size = 'medium', duration = 20, delay = 0, top = '20%', opacity = 0.6 }) => {
  const sizeMap = {
    small: 'w-20 h-20',
    medium: 'w-32 h-32',
    large: 'w-48 h-48',
    xlarge: 'w-64 h-64',
  };

  return (
    <motion.div
      className={`absolute ${sizeMap[size]} pointer-events-none`}
      style={{ top, opacity, left: '-100px' }}
      animate={{ x: ['0px', 'calc(100vw + 200px)'] }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: 'linear',
        delay: delay,
      }}
    >
      <img
        src={`${import.meta.env.BASE_URL}parallax/cloud4-svgrepo-com.svg`}
        alt="cloud"
        className="w-full h-full"
      />
    </motion.div>
  );
};

export default FloatingCloud;
