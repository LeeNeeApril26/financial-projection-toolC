# Bank Interest Rates Update

## Overview
The Monte Carlo simulation now uses **actual historical bank interest rates** from 2005-2025 instead of randomly generated cash returns. This provides more realistic projections based on real-world interest rate environments.

## What Changed

### Historical Interest Rate Data
Added 21 years of historical bank interest rates representing typical high-yield savings account rates:

| Year | Rate | Context |
|------|------|---------|
| 2005 | 3.25% | Pre-crisis normal rates |
| 2006 | 4.75% | Rising rate environment |
| 2007 | 5.25% | Peak before crisis |
| 2008 | 2.00% | Financial crisis begins |
| 2009-2015 | 0.25% | Zero interest rate policy (ZIRP) |
| 2016 | 0.40% | Gradual normalization begins |
| 2017 | 1.00% | Continued rate increases |
| 2018 | 1.75% | Rate hiking cycle |
| 2019 | 2.25% | Peak before COVID |
| 2020 | 0.50% | COVID emergency cuts |
| 2021 | 0.25% | Continued low rates |
| 2022 | 0.50% | Inflation begins |
| 2023 | 4.50% | Aggressive rate hikes |
| 2024 | 5.25% | Peak rates |
| 2025 | 5.00% | Current environment |

### Technical Implementation

**Before:**
```javascript
const cashReturn = this.generateNormalRandom(
    this.assetReturns.cash.mean,  // 2% mean
    this.assetReturns.cash.stdDev  // 1% std dev
);
```

**After:**
```javascript
const cashReturn = this.getHistoricalCashRate();
// Randomly samples from actual historical rates
```

### New Method Added
```javascript
getHistoricalCashRate() {
    const randomIndex = Math.floor(Math.random() * this.historicalCashRates.length);
    return this.historicalCashRates[randomIndex];
}
```

## Benefits

1. **More Realistic**: Uses actual interest rate environments including:
   - 2008 Financial Crisis (rates dropped to 2%)
   - 2009-2015 Zero Interest Rate Policy (0.25%)
   - 2020 COVID Emergency (0.50%)
   - 2023-2024 Rate Hikes (4.5%-5.25%)

2. **Better Risk Assessment**: Captures the reality that cash returns can vary dramatically based on Federal Reserve policy

3. **Historical Accuracy**: Each simulation randomly samples from 21 years of real data, creating diverse scenarios

4. **Volatility Representation**: Shows the true volatility of interest rates (from 0.25% to 5.25%)

## How It Works

During each Monte Carlo simulation:
1. For stocks: Random return generated from normal distribution (10% mean, 18% std dev)
2. For bonds: Random return generated from normal distribution (5% mean, 6% std dev)
3. For cash: **Random historical rate selected** from 2005-2025 dataset

This means:
- A simulation might experience 2009-era low rates (0.25%)
- Another might experience 2024-era high rates (5.25%)
- Most will experience a mix across 30 years

## Impact on Results

With historical rates, portfolios with higher cash allocations will see:
- **More realistic outcomes** reflecting actual interest rate cycles
- **Greater variability** in cash returns (0.25% to 5.25% range)
- **Better representation** of rate risk in retirement planning

## Testing

To test the new implementation:
1. Open `index.html` in a browser
2. Set a portfolio with significant cash allocation (e.g., 30% cash)
3. Run Monte Carlo simulation
4. Compare results with different cash allocations
5. Notice how cash returns now reflect historical rate environments

## Data Source

Interest rates based on:
- Federal Funds Effective Rate (FRED)
- High-Yield Savings Account rates (Bankrate)
- Money Market Account rates (historical averages)

Rates represent what a typical saver could earn in high-yield savings accounts during each period.