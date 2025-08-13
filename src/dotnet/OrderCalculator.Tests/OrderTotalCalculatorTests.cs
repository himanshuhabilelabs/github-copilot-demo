using System;
using Xunit;
using OrderCalculator.Finance;

namespace OrderCalculator.Tests
{
    public class OrderTotalCalculatorTests
    {
        public static TheoryData<decimal, decimal, decimal?, decimal> ValidDiscountData => new TheoryData<decimal, decimal, decimal?, decimal>
        {
            { 100m, 0m, null, 100m },
            { 100m, 50m, null, 50m },
            { 100m, 50m, 30m, 70m },
            { 100m, 50m, 50m, 50m }
        };

        [Theory]
        [MemberData(nameof(ValidDiscountData))]
        public void ApplyDiscount_ValidInputs_ReturnsExpected(decimal price, decimal percent, decimal? cap, decimal expected)
        {
            // Arrange
            // Act
            var result = OrderTotalCalculator.ApplyDiscount(price, percent, cap);
            // Assert
            Assert.Equal(expected, result);
        }

        [Theory]
        [InlineData(-1)]
        [InlineData(-100)]
        public void ApplyDiscount_NegativePrice_ThrowsArgumentOutOfRangeException(decimal price)
        {
            // Arrange
            // Act & Assert
            Assert.Throws<ArgumentOutOfRangeException>(() => OrderTotalCalculator.ApplyDiscount(price, 10));
        }

        [Theory]
        [InlineData(-1)]
        [InlineData(101)]
        public void ApplyDiscount_InvalidPercent_ThrowsArgumentOutOfRangeException(decimal percent)
        {
            // Arrange
            // Act & Assert
            Assert.Throws<ArgumentOutOfRangeException>(() => OrderTotalCalculator.ApplyDiscount(100, percent));
        }
    }
}
