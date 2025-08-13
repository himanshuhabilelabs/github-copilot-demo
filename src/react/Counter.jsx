import { useState } from "react";

export default function Counter() {
  const [n, setN] = useState(0);
  const [price, setPrice] = useState("");
  const [percent, setPercent] = useState("");
  const [error, setError] = useState("");

  // Calculate discounted price if inputs are valid
  let discounted = null;
  const priceNum = Number(price);
  const percentNum = Number(percent);

  const validate = () => {
    if (price === "" || percent === "") {
      setError("");
      return false;
    }
    if (isNaN(priceNum) || priceNum < 0) {
      setError("Base price must be a non-negative number.");
      return false;
    }
    if (isNaN(percentNum) || percentNum < 0 || percentNum > 100) {
      setError("Discount percent must be between 0 and 100.");
      return false;
    }
    setError("");
    return true;
  };

  const isValid = validate();
  if (isValid) {
    discounted = Math.round(priceNum * (1 - percentNum / 100) * 100) / 100;
  }

  return (
    <div style={{ padding: 12 }}>
      <p>Count: {n}</p>
      <button onClick={() => setN(n + 1)}>Increment</button>
      <div style={{ marginTop: 16 }}>
        <label>
          Base price:{" "}
          <input
            type="number"
            min="0"
            value={price}
            onChange={e => setPrice(e.target.value)}
            aria-label="Base price"
          />
        </label>
      </div>
      <div style={{ marginTop: 8 }}>
        <label>
          Discount percent:{" "}
          <input
            type="number"
            min="0"
            max="100"
            value={percent}
            onChange={e => setPercent(e.target.value)}
            aria-label="Discount percent"
          />
        </label>
      </div>
      {error && (
        <div style={{ color: "red", marginTop: 8 }} role="alert">
          {error}
        </div>
      )}
      {isValid && (
        <div style={{ marginTop: 8 }}>
          Discounted price: <strong>{discounted}</strong>
        </div>
      )}
    </div>
  );
}