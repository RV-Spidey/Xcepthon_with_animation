import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Terminal } from 'lucide-react';

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        // "end end" means progress is 1.0 exactly when the bottom of the 300vh section hits the bottom of the viewport
        offset: ["start start", "end end"]
    });

    // Subtle background movements map to full scroll (0-1)
    const yBg = useTransform(scrollYProgress, [0, 1], ["0px", "100px"]);
    const yMt2 = useTransform(scrollYProgress, [0, 1], ["0px", "30px"]);
    const yMt1 = useTransform(scrollYProgress, [0, 1], ["0px", "50px"]); // Mountains slight adjust

    // Phase 1 (0 to 0.4): Sun sets behind mountains. At 0.4, it's completely down.
    const ySun = useTransform(scrollYProgress, [0, 0.4], ["0px", "500px"]);

    // Phase 2 (0.3 to 0.8): Text rises from off-screen bottom to the center.
    // It starts rising before sun is fully set for a smooth transition, and finishes before 1.0.
    const yText = useTransform(scrollYProgress, [0, 0.3, 0.8], ["100vh", "100vh", "0vh"]);

    // Clouds scatter slightly over the scroll
    const xCloudLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
    const xCloudRight = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacityCloudsBottom = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} className="relative min-h-[300vh] w-full bg-goku-dark">
            {/* The sticky container locks to the viewport for the entire 300vh scroll duration */}
            <div className="sticky top-0 h-[100vh] w-full overflow-visible">
                {/* Sun glow layers */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-goku-orange/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-goku-orange/30 rounded-full blur-[80px] pointer-events-none animate-sun-glow"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-2 border-goku-orange/40 rounded-full pointer-events-none animate-glow-pulse"></div>
                <div className="absolute bottom-0 left-0 w-full h-[20vh] bg-gradient-to-t from-goku-dark/50 to-transparent z-10 pointer-events-none"></div>

                <motion.img src={`${import.meta.env.BASE_URL}parallax/stars.svg`} alt="" style={{ y: yBg }} className="absolute top-[-550px] left-0 w-full pointer-events-none opacity-50 mix-blend-screen" />
                <motion.img src={`${import.meta.env.BASE_URL}parallax/sun.svg`} alt="" style={{ y: ySun }} className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] pointer-events-none mix-blend-screen" />
                <motion.img src={`${import.meta.env.BASE_URL}parallax/mountain-1.svg`} alt="" style={{ y: yBg }} className="absolute bottom-[80px] w-full left-0 pointer-events-none" />
                <motion.img src={`${import.meta.env.BASE_URL}parallax/mountain-3.svg`} alt="" style={{ y: yMt2 }} className="absolute bottom-[40px] w-full left-0 pointer-events-none" />

                {/* Foreground Text Content (Z-10, between far mountains and close mountains) */}
                <motion.div
                    style={{ y: yText }}
                    className="absolute left-0 right-0 top-0 z-10 flex flex-col items-center justify-center h-screen pt-20 px-4 sm:px-6 lg:px-8 text-center pointer-events-auto"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-goku-indigo/30 bg-goku-indigo/10 backdrop-blur-md mb-8"
                    >
                        <Terminal size={14} className="text-goku-indigo" />
                        <span className="text-sm font-sans text-goku-indigo tracking-widest uppercase font-bold">March 23-24, 2026</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-heading text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] leading-none tracking-tight text-white mb-2 relative"
                    >
                        {/* Jagged, textured look could be approximated with text-shadow and specific fonts, but Anton is solid. We'll use a gradient mask */}
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-goku-yellow to-[#B8A58D] drop-shadow-2xl">
                            XCEPTHON
                        </span>
                        <div className="absolute -inset-x-10  top-1/2 -translate-y-1/2 h-[4px] bg-goku-yellow opacity-80 mix-blend-screen shadow-[0_0_15px_rgba(216,197,173,0.8)] z-20 pointer-events-none scale-x-0 animate-[strike_1s_ease-out_0.8s_forwards]"></div>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="font-accent text-2xl sm:text-3xl md:text-4xl text-paper tracking-[0.2em] uppercase mt-2 mb-10 font-bold"
                    >
                        Where Exceptions Become Innovation
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="max-w-2xl mx-auto text-gray-300 font-sans text-lg md:text-xl mb-12"
                    >
                        Unleash your potential, push beyond the breaking point, and forge solutions that redefine the limits. 48 hours of intense coding, collaboration, and creation.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="flex flex-col sm:flex-row items-center gap-6"
                    >
                        <button className="group relative px-8 py-4 bg-goku-indigo text-white font-heading text-xl tracking-widest skew-x-[-10deg] hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(69,47,122,0.4)]">
                            <div className="absolute inset-0 bg-white/10 transform scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 mix-blend-overlay"></div>
                            <span className="block skew-x-[10deg] flex items-center gap-2">
                                JOIN THE BATTLE <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>

                        <button className="px-8 py-4 text-white font-accent text-lg tracking-widest border-b-2 border-transparent hover:border-goku-yellow transition-all flex items-center gap-2 hover:text-goku-yellow">
                            VIEW TRACKS
                        </button>
                    </motion.div>
                </motion.div>

                {/* Foreground Parallax Layers (In Front of Text) */}
                <div className="absolute inset-0 z-20 pointer-events-none">
                    <motion.img src={`${import.meta.env.BASE_URL}parallax/cloud-bottom.svg`} alt="" style={{ opacity: opacityCloudsBottom }} className="absolute bottom-0 w-full left-0 mix-blend-screen" />
                    <motion.img src={`${import.meta.env.BASE_URL}parallax/clouds-left.svg`} alt="" style={{ x: xCloudLeft }} className="absolute top-[40%] left-0 w-[20%] mix-blend-screen" />
                    <motion.img src={`${import.meta.env.BASE_URL}parallax/clouds-right.svg`} alt="" style={{ x: xCloudRight }} className="absolute top-[40%] right-0 w-[20%] mix-blend-screen" />
                    <motion.img src={`${import.meta.env.BASE_URL}parallax/mountain-2.svg`} alt="" style={{ y: yMt1 }} className="absolute bottom-0 w-full left-0 drop-shadow-2xl" />
                </div>
            </div>

            {/* Required base CSS animations */}
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes strike {
          0% { transform: scaleX(0); opacity: 0;}
          50% { opacity: 1; }
          100% { transform: scaleX(0.8); opacity: 0; }
        }
        @keyframes sun-glow {
          0%, 100% { 
            box-shadow: 0 0 60px rgba(216, 140, 37, 0.6), 0 0 120px rgba(216, 140, 37, 0.3);
            opacity: 0.8;
          }
          50% { 
            box-shadow: 0 0 100px rgba(216, 140, 37, 0.8), 0 0 180px rgba(216, 140, 37, 0.5);
            opacity: 1;
          }
        }
        @keyframes glow-pulse {
          0%, 100% { 
            box-shadow: inset 0 0 30px rgba(216, 140, 37, 0.2), 0 0 40px rgba(216, 140, 37, 0.4);
            transform: scale(1);
          }
          50% { 
            box-shadow: inset 0 0 50px rgba(216, 140, 37, 0.4), 0 0 70px rgba(216, 140, 37, 0.6);
            transform: scale(1.05);
          }
        }
        .animate-sun-glow {
          animation: sun-glow 4s ease-in-out infinite;
        }
        .animate-glow-pulse {
          animation: glow-pulse 3s ease-in-out infinite;
        }
      `}} />
        </section>
    );
};

export default Hero;
