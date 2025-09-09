import React, { useEffect, useState } from 'react';

function App() {
  const [weather, setWeather] = useState([]);

  useEffect(() => {
    fetch('/weatherforecast')
      .then(res => res.json())
      .then(data => setWeather(data));
  }, []);

  return (
    <div>
      <h1>Weather Forecast</h1>
      <ul>
        {weather.map((item, index) => (
          <li key={index}>{item.summary} - {item.temperatureC}°C</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
