import pytest
from pricing import apply_discount, DiscountRule

@pytest.mark.parametrize(
    "price, rule, expected, description",
    [
        (100, DiscountRule(percent=0), 100, "0 percent discount, no cap"),
        (100, DiscountRule(percent=50), 50, "50 percent discount, no cap"),
        (100, DiscountRule(percent=50, cap=30), 70, "50 percent discount, cap smaller than discount"),
        (100, DiscountRule(percent=50, cap=50), 50, "cap exactly equals discount delta"),
    ]
)
def test_apply_discount_valid_cases(price, rule, expected, description):
    # Arrange
    # Act
    result = apply_discount(price, rule)
    # Assert
    assert result == expected, f"Failed: {description}"

@pytest.mark.parametrize(
    "price",
    [
        -1,
        -100,
    ]
)
def test_apply_discount_negative_price_raises(price):
    # Arrange
    rule = DiscountRule(percent=10)
    # Act & Assert
    with pytest.raises(ValueError, match="price must be >= 0"):
        apply_discount(price, rule)

@pytest.mark.parametrize(
    "percent",
    [
        -1,
        101,
    ]
)
def test_apply_discount_invalid_percent_raises(percent):
    # Arrange
    rule = DiscountRule(percent=percent)
    # Act & Assert
    with pytest.raises(ValueError, match="percent must be in 0..100"):
        apply_discount(100, rule)
