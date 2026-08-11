import { useState } from "react";

function App() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div
      style={{
        background: "#08051a",
        color: "white",
        minHeight: "100vh",
        padding: "50px 20px",
        textAlign: "center",
        fontFamily: "Arial",
      }}
    >
      <h1>🔮 Ashu Astro</h1>

      {!unlocked ? (
        <div
          style={{
            maxWidth: "400px",
            margin: "50px auto",
            padding: "30px",
            background: "#140d2d",
            borderRadius: "20px",
          }}
        >
          <h2>🔒 Report Locked</h2>

          <p>
            <s>₹199</s>
          </p>

          <h1 style={{ color: "#d8b4fe" }}>₹49</h1>

          <p>🔥 Limited Offer</p>

          <button
            onClick={() => setUnlocked(true)}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "10px",
              background: "#9857ff",
              color: "white",
              fontSize: "17px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            💳 Pay ₹49 & Unlock Report
          </button>
        </div>
      ) : (
        <div
          style={{
            maxWidth: "500px",
            margin: "50px auto",
            padding: "30px",
            background: "#140d2d",
            borderRadius: "20px",
          }}
        >
          <h2>✅ Report Unlocked</h2>

          <p>🔮 Your Premium Astrology Report</p>

          <p>❤️ Love & Relationship</p>
          <p>💼 Career</p>
          <p>💰 Finance</p>
          <p>🌙 Personality</p>
        </div>
      )}
    </div>
  );
}

export default App;