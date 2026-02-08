import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './HomePage.css';

const HomePage = ({ onStartJourney }) => {
  const [noButtonText, setNoButtonText] = useState('NO 😅');
  const [buttonsSwapped, setButtonsSwapped] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showTooltip, setShowTooltip] = useState(false);

  const noButtonTexts = [
    'Please don\'t say no 🥺',
    'Are you sure? 😢',
    'Think again... 💔',
    'Really? 😭',
    'One more chance? 🙏',
    'My heart is breaking... 💔',
    'But why? 😿',
    'Come on... 🥹'
  ];

  const handleNoClick = () => {
    // Change the text
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount < noButtonTexts.length) {
      setNoButtonText(noButtonTexts[newCount]);
    }
    
    // Swap button positions
    setButtonsSwapped(!buttonsSwapped);
  };

  const handleYesClick = () => {
    onStartJourney();
  };

  return (
    <div className="home-page">
      <motion.div 
        className="hearts-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-heart"
            initial={{ 
              y: '100vh',
              x: Math.random() * window.innerWidth,
              scale: Math.random() * 0.5 + 0.5,
              opacity: 0.6
            }}
            animate={{ 
              y: '-100vh',
              rotate: 360,
              transition: {
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: 'linear',
                delay: Math.random() * 5
              }
            }}
          >
            💖
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        className="content-container"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1 
          className="main-heading"
          animate={{ 
            scale: [1, 1.05, 1],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          Do you want to start the love-filled journey with me? 💖
        </motion.h1>

        <div className={`button-container ${buttonsSwapped ? 'swapped' : ''}`}>
          <div className="yes-button-wrapper">
            <motion.button
              className="yes-button"
              onClick={handleYesClick}
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 0 20px rgba(255, 107, 157, 0.5)',
                  '0 0 40px rgba(255, 107, 157, 0.8)',
                  '0 0 20px rgba(255, 107, 157, 0.5)',
                ],
              }}
              transition={{
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }
              }}
            >
              YES 💕
            </motion.button>
            
            <AnimatePresence>
              {showTooltip && (
                <motion.div
                  className="tooltip"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  Oh my god 😍 let's start the journey!
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            className="no-button"
            onClick={handleNoClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              x: buttonsSwapped ? [0, -5, 5, -5, 5, 0] : 0,
            }}
            transition={{
              x: {
                duration: 0.5,
              }
            }}
          >
            {noButtonText}
          </motion.button>
        </div>

        <motion.p 
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          A journey through 7 days of love awaits... 💝
        </motion.p>
      </motion.div>
    </div>
  );
};

export default HomePage;