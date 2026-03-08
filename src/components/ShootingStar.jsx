import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const ShootingStar = ({ delay = 0, duration = 1.5 }) => {
  const [randomStart, setRandomStart] = useState({
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
  });

  useEffect(() => {
    // Random starting position in upper area
    const startX = Math.random() * 100;
    const startY = Math.random() * 40;
    
    // Random ending position (diagonal down and to the right)
    const endX = startX + (Math.random() * 30 + 20);
    const endY = startY + (Math.random() * 30 + 25);

    setRandomStart({ startX, startY, endX, endY });
  }, []);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${randomStart.startX}%`,
        top: `${randomStart.startY}%`,
        width: '2px',
        height: '2px',
        background: 'white',
        borderRadius: '50%',
        boxShadow: '0 0 6px 1px rgba(255, 200, 100, 0.8), 0 0 10px 2px rgba(255, 165, 0, 0.4)',
      }}
      animate={{
        x: `calc(${randomStart.endX - randomStart.startX}vw)`,
        y: `calc(${randomStart.endY - randomStart.startY}vh)`,
        opacity: [1, 1, 0],
      }}
      transition={{
        duration: duration,
        ease: 'easeIn',
        delay: delay,
      }}
    >
      {/* Trailing tail effect */}
      <div
        style={{
          position: 'absolute',
          top: '0',
          left: '-8px',
          width: '8px',
          height: '2px',
          background: 'linear-gradient(to left, rgba(255, 200, 100, 0.8), transparent)',
          borderRadius: '50%',
        }}
      />
    </motion.div>
  );
};

export default ShootingStar;
