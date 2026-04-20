import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
 return (
 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
 <h1>Hero Section with Animation</h1>
 </motion.div>
 );
};

export default HeroSection;