# Financial Projection Tool

A web-based Monte Carlo retirement planning tool that simulates portfolio performance over 30 years with dynamic 4% annual withdrawals.

## Features

- **Monte Carlo Simulation**: Runs 1000 different market scenarios over 30 years
- **Dynamic 4% Withdrawals**: Automatically adjusts withdrawal amounts based on current portfolio value
- **Success Rate Analysis**: Shows the percentage of simulations where your portfolio lasts the full 30 years
- **Asset Allocation**: Customize your mix of stocks, bonds, and cash
- **Visual Results**: Interactive charts showing portfolio projections and withdrawal amounts
- **Percentile Analysis**: See outcomes at 10th, 25th, 50th, 75th, and 90th percentiles

## How to Use

1. **Open the Tool**: Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)

2. **Enter Your Parameters**:
   - Initial Portfolio Amount: Your starting retirement savings
   - Stock Allocation: Percentage in total stock market funds (0-100%)
   - Bond Allocation: Percentage in total bond market funds (0-100%)
   - Cash Allocation: Percentage in cash/money market (0-100%)
   - Note: Allocations must sum to 100%

3. **Run Simulation**: Click "Run Monte Carlo Simulation" button

4. **Review Results**:
   - **Success Rate**: Percentage of simulations where portfolio lasted 30 years
   - **Year 1 Withdrawal**: How much you can withdraw in the first year (4% of initial)
   - **Percentile Outcomes**: Range of possible final portfolio values
   - **Charts**: Visual representation of portfolio growth and withdrawals over time

## Understanding the Results

### Success Rate Interpretation
- **≥95%**: Very safe withdrawal strategy
- **90-94%**: Generally safe, acceptable risk
- **80-89%**: Moderate risk, consider adjustments
- **70-79%**: High risk, should adjust strategy
- **<70%**: Very high risk, major changes needed

### How Dynamic Withdrawals Work
The tool withdraws 4% of your **current** portfolio value each year, not the initial value. This means:
- When the market is up → Portfolio grows → Withdrawals increase
- When the market is down → Portfolio shrinks → Withdrawals decrease (automatic protection)

This is more conservative than the traditional 4% rule and helps protect your portfolio during market downturns.

## Technical Details

### Historical Return Assumptions
- **Stocks**: 10% mean annual return, 18% standard deviation
- **Bonds**: 5% mean annual return, 6% standard deviation
- **Cash**: 2% mean annual return, 1% standard deviation

### Simulation Method
- Uses Monte Carlo analysis with 1000 simulation runs
- Each simulation generates random returns based on historical statistics
- Tracks portfolio value and withdrawals for 30 years
- Calculates success rate and percentile outcomes

## Example Scenarios

### Conservative Portfolio (30/50/20)
- 30% Stocks, 50% Bonds, 20% Cash
- Lower volatility, more stable withdrawals
- Typically 85-95% success rate

### Balanced Portfolio (60/30/10)
- 60% Stocks, 30% Bonds, 10% Cash
- Moderate growth with reasonable stability
- Typically 90-98% success rate

### Aggressive Portfolio (80/15/5)
- 80% Stocks, 15% Bonds, 5% Cash
- Higher growth potential, more volatility
- Typically 85-95% success rate (varies more)

## Files

- `index.html` - Main application interface
- `styles.css` - Styling and layout
- `monte-carlo.js` - Monte Carlo simulation engine
- `app.js` - Application logic and chart rendering

## Requirements

- Modern web browser with JavaScript enabled
- No installation or build tools required
- Works offline once loaded

## Limitations & Disclaimers

- **For educational purposes only** - Not financial advice
- Does not account for:
  - Inflation
  - Taxes
  - Social Security
  - Pension income
  - Healthcare costs
  - Required Minimum Distributions (RMDs)
- Past performance does not guarantee future results
- Consult a financial advisor for personalized advice

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

Free to use for personal, educational purposes.

## Support

For issues or questions, please refer to the in-app help text and tooltips.