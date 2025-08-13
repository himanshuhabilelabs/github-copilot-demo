import express from "express";
const app = express();
app.use(express.json());

// Pure function for discount calculation
function calculateDiscount(price, percent, cap) {
  // Calculate discounted price by percent
  let discounted = price * (1 - percent / 100);
  // Ensure price does not go below zero
  discounted = Math.max(0, discounted);

  if (typeof cap === "number") {
    // Minimum allowed price after applying cap
    const minAllowed = price - cap;
    discounted = Math.max(discounted, minAllowed);
  }

  // Round to 2 decimals
  return Math.round(discounted * 100) / 100;
}

app.post("/price", (req, res) => {
  const { price, percent, cap } = req.body || {};

  // Validate price
  if (typeof price !== "number" || price < 0) {
    return res.status(400).json({ error: "price must be a non-negative number" });
  }
  // Validate percent
  if (typeof percent !== "number" || percent < 0 || percent > 100) {
    return res.status(400).json({ error: "percent must be a number between 0 and 100" });
  }
  // Validate cap (optional)
  if (cap !== undefined && (typeof cap !== "number" || cap < 0)) {
    return res.status(400).json({ error: "cap must be a non-negative number if provided" });
  }

  // Calculate and respond
  const discounted = calculateDiscount(price, percent, cap);
  res.json({ ok: true, discounted });
});

app.listen(3000);