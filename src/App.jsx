import { useState } from 'react';
import './App.css';
import HomePage from './HomePage';
import JourneyPage from './JourneyPage';
import DayDetailModal from './DayDetailModal';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDay, setSelectedDay] = useState(null);

  const handleStartJourney = () => {
    setCurrentPage('journey');
  };

  const handleDayClick = (day) => {
    setSelectedDay(day);
  };

  const handleCloseModal = () => {
    setSelectedDay(null);
  };

  return (
    <div className="app">
      {currentPage === 'home' && (
        <HomePage onStartJourney={handleStartJourney} />
      )}
      
      {currentPage === 'journey' && (
        <JourneyPage onDayClick={handleDayClick} />
      )}

      {selectedDay && (
        <DayDetailModal day={selectedDay} onClose={handleCloseModal} />
      )}
    </div>
  );
}

export default App;