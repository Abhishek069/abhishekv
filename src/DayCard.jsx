import { motion } from 'framer-motion';
import './DayCard.css';

const DayCard = ({ day, index, onClick }) => {
  return (
    <motion.div
      className="day-card"
      style={{ 
        '--card-color': day.color,
        '--delay': `${index * 0.1}s` 
      }}
      onClick={onClick}
      whileHover={{ 
        scale: 1.05,
        boxShadow: `0 20px 50px ${day.color}50`,
      }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div 
        className="card-emoji"
        animate={{
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        {day.emoji}
      </motion.div>
      
      <h3 className="card-title">{day.title}</h3>
      
      <motion.div 
        className="card-day-number"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
      >
        Day {day.id}
      </motion.div>

      <motion.div 
        className="card-glow"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
    </motion.div>
  );
};

export default DayCard;