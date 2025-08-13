import express from "express";
const app = express();
app.use(express.json());

// Pure function for discount calculation
function calculateDiscount(price, percent, cap) {
  // Early exit for 0% discount
  if (percent === 0) return round2(price);

  // Calculate percent discount
  let discounted = price * (1 - percent / 100);

  // If cap is provided, apply cap logic
  if (typeof cap === "number") {
    const minAllowed = price - cap;
    // Use the greater of percent discount or cap
    discounted = Math.max(discounted, minAllowed);
  }

  // Clamp to zero and round
  return round2(Math.max(0, discounted));
}

function round2(val) {
  return Math.round((val + Number.EPSILON) * 100) / 100;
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