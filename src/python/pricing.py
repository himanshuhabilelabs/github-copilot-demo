
from dataclasses import dataclass
from typing import Optional

@dataclass(frozen=True)
class DiscountRule:
    percent: float  # Discount percentage, 0..100
    cap: Optional[float] = None  # Optional absolute cap on discount amount

def apply_discount(price: float, rule: DiscountRule) -> float:
    """
    Apply a percentage discount to a price, with an optional absolute cap.
    
    - percent: Discount percentage (0..100). E.g., percent=20 means 20% off.
    - cap: If set, the discount cannot exceed this absolute amount.
      For example, price=100, percent=50, cap=30 → max discount is 30, so final price is 70.
    - Negative prices or percent outside 0..100 are rejected.
    - Result is never below 0.
    - Output is rounded to 2 decimals.
    """
    if price < 0:
        raise ValueError("price must be >= 0")
    if not (0 <= rule.percent <= 100):
        raise ValueError("percent must be in 0..100")

    # Calculate discounted price by percent
    discounted_price = price * (1 - rule.percent / 100.0)
    # Ensure price does not go below zero
    discounted_price = max(0.0, discounted_price)

    if rule.cap is not None:
        # Minimum allowed price after applying cap
        min_allowed_price = price - rule.cap
        # If percent discount is greater than cap, use cap instead
        discounted_price = max(discounted_price, min_allowed_price)

    # Always round to 2 decimals
    return round(discounted_price, 2)