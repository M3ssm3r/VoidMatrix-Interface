import React, { useState, useEffect } from 'react';
import VoidSphere from './VoidSphere';

const logTemplates = [
  { type: 'info', msg: 'Initializing node connection...' },
  { type: 'info', msg: 'Pinging grid endpoint [2A03:2880:F12F:183:FACE:B00C::25DE]' },
  { type: 'info', msg: 'Node 0x7A4F response OK (32ms)' },
  { type: 'warn', msg: 'Anomaly detected: Quantum fluctuation spike in Sector 7G.' },
  { type: 'info', msg: 'Syncing chronological index...' },
  { type: 'info', msg: 'Data stream integrity check: 99.998%' },
  { type: 'error', msg: 'Sub-protocol `cryo-sync` failed. Timeout.' },
  { type: 'info', msg: 'Rerouting packet through auxiliary node 0xB3C1' },
];

function App() {
  const [logs, setLogs] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const logInterval = setInterval(() => {
      const newLog = logTemplates[Math.floor(Math.random() * logTemplates.length)];
      const timestamp = new Date().toLocaleTimeString('en-GB', { hour12: false });
      setLogs(prevLogs => [{ ...newLog, timestamp }, ...prevLogs.slice(0, 100)]);
    }, 2000);

    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(logInterval);
      clearInterval(timeInterval);
    };
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <h1>VOIDMATRIX // GRID INTERFACE</h1>
      </header>

      <div className="main-grid">
        <div className="panel">
          <VoidSphere />
        </div>
        
        <div className="panel">
          <h3 className="panel-title">SYSTEM DOCUMENTATION</h3>
          <div className="documentation">
            <h4>API Endpoint: <code>/api/v3/grid/query</code></h4>
            <p>
              Executes a query against the decentralized anomaly grid. 
              Requires `level-4` authentication token.
            </p>
            
            <h4>Method: <code>POST</code></h4>
            
            <h4>Body Parameters:</h4>
            <ul>
              <li><code>sector_id</code> (string): Target sector for query.</li>
              <li><code>timestamp_start</code> (int): Unix timestamp.</li>
              <li><code>filter_type</code> (enum): 'fluctuation', 'echo', 'breach'.</li>
            </ul>

            <h4>Example Response:</h4>
            <code>
              {`{
  "query_id": "ab-123",
  "status": "completed",
  "results": [...]
}`}
            </code>
          </div>
        </div>

        <div className="panel" style={{ gridColumn: '1 / -1' }}>
          <h3 className="panel-title">LIVE LOG STREAM</h3>
          <div className="log-stream">
            {logs.map((log, index) => (
              <div key={index} className="log-entry">
                <span className="log-timestamp">[{log.timestamp}]</span>
                <span className={`log-message ${log.type}`}>{log.msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="footer">
        <div>STATUS: <span className="status-indicator">ALL SYSTEMS NOMINAL</span></div>
        <div>GRID TIME: {currentTime.toISOString()}</div>
      </footer>
    </div>
  );
}

export default App;