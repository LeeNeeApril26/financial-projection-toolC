# US and International Stock Allocation Update

## Overview
The tool now separates stock allocations into **US Stocks** and **International Stocks**, providing more granular control and realistic modeling of global portfolio diversification.

## What Changed

### 1. Form Inputs (index.html)
**Before:** Single "Stock Allocation" field
**After:** Two separate fields:
- **US Stock Allocation** - US market funds (S&P 500, Total US Market)
- **International Stock Allocation** - International funds (EAFE, Emerging Markets)

Default allocation: 45% US + 15% International = 60% total stocks

### 2. Historical Return Data (historical-data.js)
Added 21 years of international stock market returns (2005-2025):

| Period | US Stocks | International Stocks | Notes |
|--------|-----------|---------------------|-------|
| 2005-2007 | Strong | Very Strong | Pre-crisis boom |
| 2008 | -37.00% | -43.12% | International hit harder |
| 2009-2013 | Recovery | Slower recovery | US outperformed |
| 2014-2016 | Moderate | Weak/Negative | Strong dollar hurt intl |
| 2017 | +21.83% | +27.38% | International surge |
| 2018-2019 | Mixed | Volatile | Trade tensions |
| 2020-2022 | Strong | Moderate | US tech dominance |
| 2023-2025 | Strong | Moderate | Continued US strength |

### 3. Monte Carlo Simulation (monte-carlo.js)
**Return Assumptions:**
- **US Stocks:** 10% mean return, 18% standard deviation
- **International Stocks:** 8% mean return, 20% standard deviation
  - Lower mean reflects historical underperformance
  - Higher volatility reflects currency risk and emerging markets

**Calculation:**
```javascript
portfolioReturn = (usStockAlloc × usStockReturn) + 
                  (intlStockAlloc × intlStockReturn) + 
                  (bondAlloc × bondReturn) + 
                  (cashAlloc × cashReturn)
```

### 4. Validation Updates (app.js)
Total allocation must equal 100%:
```
US Stocks + International Stocks + Bonds + Cash = 100%
```

## Benefits of Separate Allocations

### 1. **More Realistic Modeling**
- Reflects actual portfolio construction
- Captures different risk/return profiles
- Models currency risk and regional differences

### 2. **Better Diversification Analysis**
- See impact of international exposure
- Test home country bias scenarios
- Optimize global allocation

### 3. **Historical Accuracy**
- Uses actual EAFE and emerging market returns
- Shows how international stocks behaved differently in crises
- Demonstrates correlation patterns

### 4. **Flexibility**
- 100% US allocation (home bias)
- 50/50 US/International (global equity)
- Any custom mix

## Example Allocations

### Conservative US-Focused (Traditional)
- 50% US Stocks
- 10% International Stocks
- 30% Bonds
- 10% Cash

### Aggressive Global (Modern Portfolio Theory)
- 40% US Stocks
- 30% International Stocks
- 20% Bonds
- 10% Cash

### Moderate Balanced
- 45% US Stocks
- 15% International Stocks
- 30% Bonds
- 10% Cash

## Historical Performance Comparison

**Average Annual Returns (2005-2025):**
- US Stocks: ~10.5%
- International Stocks: ~8.2%
- Difference: ~2.3% per year

**Volatility:**
- US Stocks: More consistent
- International Stocks: Higher peaks and valleys

**Crisis Performance:**
- 2008: International fell more (-43% vs -37%)
- 2017: International surged more (+27% vs +22%)
- 2020-2023: US outperformed significantly

## Testing the Feature

1. **Open the tool** in your browser
2. **Set allocations:**
   - US Stocks: 45%
   - International Stocks: 15%
   - Bonds: 30%
   - Cash: 10%
3. **Run simulation** and observe results
4. **Compare scenarios:**
   - 60% US / 0% International
   - 30% US / 30% International
   - 0% US / 60% International

## Technical Implementation

### Function Signatures Updated:
```javascript
// Monte Carlo
runSimulations(initialAmount, usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc, withdrawalRate)

// Historical Backtest
runHistoricalBacktest(initialAmount, usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc, withdrawalRate)

// Validation
validateInputs(initialAmount, usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc)
```

### Data Structures:
```javascript
assetReturns: {
    usStocks: { mean: 0.10, stdDev: 0.18 },
    intlStocks: { mean: 0.08, stdDev: 0.20 },
    bonds: { mean: 0.05, stdDev: 0.06 },
    cash: { mean: 0.02, stdDev: 0.01 }
}
```

## Impact on Results

Portfolios with international stocks will show:
- **Slightly lower** average returns (due to 8% vs 10% mean)
- **Higher volatility** in some scenarios (20% vs 18% std dev)
- **Different crisis behavior** (based on historical data)
- **More realistic** global diversification outcomes

## Why This Matters

1. **Real-world portfolios** typically hold both US and international stocks
2. **Advisors recommend** 20-40% international allocation
3. **Risk management** through geographic diversification
4. **Currency exposure** is now modeled
5. **Emerging markets** volatility is captured

The tool now provides a more sophisticated and realistic analysis of retirement portfolio sustainability with proper global diversification modeling.