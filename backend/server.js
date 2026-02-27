const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

function checkPasswordStrength(password) {
  let points = 0;
  if (password.length >= 8) points++;
  if (/[A-Z]/.test(password)) points++;
  if (/[0-9]/.test(password)) points++;
  if (/[^A-Za-z0-9]/.test(password)) points++;

  let strength = "";
  if (points <= 1) strength = "Weak";
  else if (points <= 3) strength = "Medium";
  else strength = "Strong";

  return { strength, points };
}

app.post("/check-password", (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ error: "Password is required" });

  const result = checkPasswordStrength(password);
  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});