import { motion, AnimatePresence } from "framer-motion";
import "./DayDetailModal.css";

const DayDetailModal = ({ day, onClose }) => {
  if (!day) return null;
    console.log(day);
    
  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-content"
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          style={{ "--modal-color": day.color }}
        >
            {/* <h1>Hello</h1> */}
        {/* <img src="src/assets/0dfc58752bea35c90257710ec2fbe0b4.jpg"/> */}
          <button className="close-button" onClick={onClose}>
            ✕
          </button>

          <motion.div
            className="modal-header"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="modal-emoji">{day.emoji}</div>
            <h2 className="modal-title">{day.title}</h2>
          </motion.div>

          <motion.div
            className="poem-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="poem-decoration">💌</div>
            <p className="poem-text">{day.poem}</p>
            <div className="poem-decoration">💌</div>
          </motion.div>

          <motion.div
            className="image-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {day.images.map((image, index) => (
                
                <motion.div
                key={index}
                className="image-container"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                >
                {console.log(image)}
                <img
                  src={image}
                  alt={`${day.title} ${index + 1}`}
                  className="modal-image"
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.button
            className="back-button"
            onClick={onClose}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            ← Back to Journey
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DayDetailModal;
