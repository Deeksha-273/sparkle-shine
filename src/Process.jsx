import React from 'react';
import { Calendar, Truck, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Process = () => {
  const steps = [
    {
      icon: <Calendar className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "1. Book Online",
      desc: "Select your package and pick a time slot that works for you in 60 seconds."
    },
    {
      icon: <Truck className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "2. We Arrive",
      desc: "Our fully equipped mobile unit comes to your home or office. We bring water & power."
    },
    {
      icon: <Star className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      title: "3. Drive Happy",
      desc: "Enjoy a showroom-fresh car without ever leaving your driveway."
    }
  ];

  return (
    <div id="process" className="py-24 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">How It Works</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">Simple, contactless, and convenient.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gray-100 dark:bg-gray-800 -z-10"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }} // Stagger effect
              className="relative bg-white dark:bg-gray-800 p-8 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6 mx-auto transform transition-transform hover:rotate-12">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 text-center">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-center leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Process;