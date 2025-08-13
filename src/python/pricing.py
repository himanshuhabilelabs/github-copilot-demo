from dataclasses import dataclass

@dataclass(frozen=True)
class DiscountRule:
    percent: float  # 0..100
    cap: float | None = None  # optional absolute cap

def apply_discount(price: float, rule: DiscountRule) -> float:
    """
    Apply a percentage discount with an optional absolute cap.
    - Reject negative price or percent outside 0..100
    - Ensure result not below 0
    """
    if price < 0:
        raise ValueError("price must be >= 0")
    if not (0 <= rule.percent <= 100):
        raise ValueError("percent must be in 0..100")

    raw = price * (1 - rule.percent / 100.0)
    discounted = max(0.0, raw)

    if rule.cap is not None:
        min_allowed = price - rule.cap
        discounted = max(discounted, min_allowed)

    return round(discounted, 2)