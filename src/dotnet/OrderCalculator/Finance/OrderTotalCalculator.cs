namespace OrderCalculator.Finance;

public static class OrderTotalCalculator
{
    // Applies percent discount and optional absolute cap; clamps to zero
    public static decimal ApplyDiscount(decimal price, decimal percent, decimal? cap = null)
    {
        if (price < 0) throw new ArgumentOutOfRangeException(nameof(price));
        if (percent < 0 || percent > 100) throw new ArgumentOutOfRangeException(nameof(percent));

        var discounted = price * (1 - (percent / 100m));
        if (cap.HasValue)
        {
            var minAllowed = price - cap.Value;
            discounted = Math.Max(discounted, minAllowed);
        }
        return Math.Round(Math.Max(0, discounted), 2, MidpointRounding.AwayFromZero);
    }
}