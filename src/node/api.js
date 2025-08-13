import express from "express";
const app = express();
app.use(express.json());

app.post("/price", (req, res) => {
  const { price, percent, cap } = req.body || {};
  // Intentionally minimal; you'll ask Copilot to harden/validate this.
  res.json({ ok: true, discounted: price * (1 - percent / 100) });
});

app.listen(3000);