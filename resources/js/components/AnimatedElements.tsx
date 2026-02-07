import { motion } from 'framer-motion';
import React from 'react';

interface AnimatedCardProps {
  children: React.ReactNode;
  delay?: number;
}

const AnimatedCardComponent = ({ children, delay = 0 }: AnimatedCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
};

export const AnimatedCard = React.memo(AnimatedCardComponent);

interface AnimatedTitleProps {
  children: React.ReactNode;
  className?: string;
}

const AnimatedTitleComponent = ({ children, className }: AnimatedTitleProps) => {
  return (
    <motion.h1
      className={className}
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.h1>
  );
};

export const AnimatedTitle = React.memo(AnimatedTitleComponent);

interface AnimatedButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const AnimatedButtonComponent = ({ children, className, onClick }: AnimatedButtonProps) => {
  return (
    <motion.button
      className={className}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
    >
      {children}
    </motion.button>
  );
};

export const AnimatedButton = React.memo(AnimatedButtonComponent);
