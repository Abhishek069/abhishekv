import { motion } from 'framer-motion';
import { valentineDays } from './valentineData';
import DayCard from './DayCard';
import './JourneyPage.css';

const JourneyPage = ({ onDayClick }) => {
  return (
    <div className="journey-page">
      <motion.div
        className="journey-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="journey-title">Our Love Journey 💕</h1>
        <p className="journey-subtitle">Follow the path of 7 magical days</p>
      </motion.div>

      <div className="road-container">
        {/* The winding road path */}
        <svg className="road-path" viewBox="0 0 100 1400" preserveAspectRatio="none">
          <motion.path
            d="M 50 0 Q 20 100 50 200 Q 80 300 50 400 Q 20 500 50 600 Q 80 700 50 800 Q 20 900 50 1000 Q 80 1100 50 1200 Q 20 1300 50 1400"
            stroke="url(#roadGradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="roadGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF6B9D" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#C06C84" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#6C5B7B" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>

        {/* Road dashed line */}
        <svg className="road-dashes" viewBox="0 0 100 1400" preserveAspectRatio="none">
          <motion.path
            d="M 50 0 Q 20 100 50 200 Q 80 300 50 400 Q 20 500 50 600 Q 80 700 50 800 Q 20 900 50 1000 Q 80 1100 50 1200 Q 20 1300 50 1400"
            stroke="white"
            strokeWidth="2"
            fill="none"
            strokeDasharray="10, 15"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          />
        </svg>

        {/* Journey timeline with cards */}
        <div className="journey-timeline">
          {valentineDays.map((day, index) => (
            <motion.div
              key={day.id}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: 0.3 + index * 0.2,
                type: "spring",
                stiffness: 100
              }}
            >
              {/* Journey marker on the road */}
              <motion.div 
                className="road-marker"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  delay: 0.5 + index * 0.2,
                  type: "spring",
                  stiffness: 200
                }}
              >
                <motion.div 
                  className="marker-dot"
                  style={{ backgroundColor: day.color }}
                  animate={{
                    boxShadow: [
                      `0 0 0 0 ${day.color}80`,
                      `0 0 0 15px ${day.color}00`,
                      `0 0 0 0 ${day.color}80`,
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                >
                  <span className="marker-emoji">{day.emoji}</span>
                </motion.div>
              </motion.div>

              {/* Connecting line from marker to card */}
              <motion.div 
                className="connector-line"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.7 + index * 0.2, duration: 0.4 }}
              />

              {/* Day Card */}
              <div className="card-wrapper">
                <DayCard 
                  day={day} 
                  index={index}
                  onClick={() => onDayClick(day)} 
                />
              </div>
            </motion.div>
          ))}

          {/* End of journey marker */}
          <motion.div 
            className="journey-end"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2, duration: 0.6 }}
          >
            <div className="end-marker">
              <span className="end-text">Our Journey Continues...</span>
              <span className="end-emoji">💕</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating hearts decoration */}
      <motion.div 
        className="hearts-decoration"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1 }}
      >
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="deco-heart"
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(i) * 10, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut'
            }}
            style={{
              left: `${5 + i * 8}%`,
              top: `${10 + Math.random() * 80}%`,
              fontSize: `${1.5 + Math.random()}rem`,
            }}
          >
            {i % 3 === 0 ? '💝' : i % 3 === 1 ? '💖' : '💗'}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default JourneyPage;