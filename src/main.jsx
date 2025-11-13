import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>Frontend Dev Server</h1>
      <p>
        Frontend React berjalan untuk pengembangan UI. Tampilan utama login/register
        disajikan oleh backend EJS di <a href="http://localhost:3000/login">/login</a>.
      </p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
