import React, { useState } from "react";

export default function PasswordStrengthChecker() {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
  const [score, setScore] = useState(0);

  // Call backend to check strength
  const checkStrength = async (value) => {
    try {
      const res = await fetch("http://localhost:5000/check-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: value }),
      });

      const data = await res.json();
      setScore(data.points);
      setStrength(data.strength);
    } catch (err) {
      console.error("Error connecting to backend:", err);
      // fallback frontend calculation in case backend fails
      frontendCheck(value);
    }
  };

  // Optional frontend fallback (same as your current logic)
  const frontendCheck = (value) => {
    let points = 0;
    if (value.length >= 8) points++;
    if (/[A-Z]/.test(value)) points++;
    if (/[0-9]/.test(value)) points++;
    if (/[^A-Za-z0-9]/.test(value)) points++;

    setScore(points);
    if (points <= 1) setStrength("Weak");
    else if (points <= 3) setStrength("Medium");
    else setStrength("Strong");
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    checkStrength(value);
  };

  const getColor = () => {
    if (strength === "Weak") return "red";
    if (strength === "Medium") return "orange";
    if (strength === "Strong") return "green";
    return "gray";
  };

  return (
    <div style={{ width: "300px", margin: "50px auto", textAlign: "center" }}>
      <h2>Password Strength Checker</h2>

      <input
        type="password"
        value={password}
        onChange={handleChange}
        placeholder="Enter password"
        style={{ width: "100%", padding: "10px" }}
      />

      <div
        style={{
          width: "100%",
          height: "10px",
          backgroundColor: "#ddd",
          marginTop: "10px",
        }}
      >
        <div
          style={{
            width: `${(score / 4) * 100}%`,
            height: "100%",
            backgroundColor: getColor(),
            transition: "0.3s",
          }}
        />
      </div>

      <p style={{ color: getColor(), fontWeight: "bold" }}>
        {password && strength}
      </p>
    </div>
  );
}