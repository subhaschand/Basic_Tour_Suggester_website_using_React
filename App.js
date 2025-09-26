import React, { useState } from 'react'
import Tours from './Tours'
import toursData from './tours.json' 

function App() {
  const [tours, setTours] = useState(toursData);

  const removeTour = (id) => {
    const newTours = tours.filter((tour) => tour.id !== id);
    setTours(newTours);
  };

  if (tours.length === 0) {
    return (
      <main>
        <div className='title'>
          <h2>no tour left</h2>
          <button className='btn' onClick={() => setTours(toursData)}>refresh</button>
        </div>
      </main>
    );
  }

  return (
    <main>
      <Tours tours={tours} removeTour={removeTour} />
    </main>
  );
}

export default App