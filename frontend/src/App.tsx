import React from 'react';
import AlertManager from './AlertManager';

const App: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Weather Alert System</h1>
      <AlertManager />
    </div>
  );
};

export default App;
