import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Background Gradient - Animated Pulse */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl z-0"
      />
      
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center min-h-[85vh] px-4 sm:px-6 lg:px-8">
          
          {/* Left: Content (Slide In) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="pt-20 lg:pt-0"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-semibold text-sm mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
              Available for Today's Booking
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
              Your Car, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Showroom New.
              </span>
            </h1>
            
            <p className="text-xl text-gray-500 dark:text-gray-400 mb-8 leading-relaxed max-w-lg">
              We bring the water, power, and professional detailing to your driveway. Save time and drive happy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#calculator" 
                className="flex items-center justify-center gap-2 px-8 py-4 text-white bg-blue-600 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
              >
                Get Instant Quote <ArrowRight className="w-5 h-5"/>
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#work" 
                className="flex items-center justify-center px-8 py-4 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 rounded-xl font-bold hover:border-gray-300 dark:hover:border-gray-600 transition-colors"
              >
                View Gallery
              </motion.a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm font-medium text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-500" /> 500+ Reviews
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-500" /> Fully Insured
              </div>
            </div>
          </motion.div>

          {/* Right: Floating Image (Infinite Float) */}
          <div className="relative lg:h-full flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -20, 0] }} // <--- THE FLOATING MAGIC
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800 transform rotate-[-2deg]"
              >
                <img
                  src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                  alt="Detailing"
                  className="object-cover w-full h-[500px]"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 dark:border-gray-700">
                  <div className="flex justify-between items-center">
                     <div>
                       <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Current Status</p>
                       <p className="text-sm font-bold text-green-600 dark:text-green-400">Accepting New Clients</p>
                     </div>
                     <div className="text-2xl font-bold text-gray-900 dark:text-white">4.9 ★</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;