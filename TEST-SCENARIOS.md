# Test Scenarios for Financial Projection Tool

## Test Scenario 1: Balanced Portfolio (Default)
**Input:**
- Initial Portfolio: $1,000,000
- Stocks: 60%
- Bonds: 30%
- Cash: 10%

**Expected Results:**
- Success Rate: ~90-98%
- Year 1 Withdrawal: $40,000
- Median Final Value: $1.5M - $2.5M
- Charts should display smooth percentile bands
- Color: Green (high success)

**Test Steps:**
1. Open index.html in browser
2. Verify default values are loaded
3. Click "Run Monte Carlo Simulation"
4. Wait for results (should take 1-2 seconds)
5. Verify success rate is displayed prominently
6. Check that all statistics are populated
7. Verify charts render correctly

---

## Test Scenario 2: Conservative Portfolio
**Input:**
- Initial Portfolio: $500,000
- Stocks: 30%
- Bonds: 50%
- Cash: 20%

**Expected Results:**
- Success Rate: ~85-95%
- Year 1 Withdrawal: $20,000
- Lower volatility in charts
- More stable withdrawal amounts
- Color: Green or Yellow

**Test Steps:**
1. Enter values
2. Verify allocation total shows 100%
3. Run simulation
4. Compare results to balanced portfolio
5. Verify lower volatility in percentile bands

---

## Test Scenario 3: Aggressive Portfolio
**Input:**
- Initial Portfolio: $2,000,000
- Stocks: 80%
- Bonds: 15%
- Cash: 5%

**Expected Results:**
- Success Rate: ~85-95% (more variable)
- Year 1 Withdrawal: $80,000
- Higher volatility in charts
- Wider percentile bands
- Potentially higher final values

**Test Steps:**
1. Enter values
2. Run simulation
3. Verify higher volatility in results
4. Check that 90th percentile is significantly higher than median
5. Verify 10th percentile shows risk of lower outcomes

---

## Test Scenario 4: All Cash (Edge Case)
**Input:**
- Initial Portfolio: $1,000,000
- Stocks: 0%
- Bonds: 0%
- Cash: 100%

**Expected Results:**
- Success Rate: ~50-70% (low growth)
- Year 1 Withdrawal: $40,000
- Portfolio likely depletes due to low returns
- Flat or declining portfolio value
- Color: Yellow or Red

**Test Steps:**
1. Enter values
2. Run simulation
3. Verify low success rate
4. Check that portfolio value declines over time
5. Verify warning interpretation is displayed

---

## Test Scenario 5: All Stocks (Edge Case)
**Input:**
- Initial Portfolio: $1,000,000
- Stocks: 100%
- Bonds: 0%
- Cash: 0%

**Expected Results:**
- Success Rate: ~80-95%
- High volatility
- Very wide percentile bands
- Some simulations may fail due to sequence of returns risk
- Potential for very high or very low outcomes

**Test Steps:**
1. Enter values
2. Run simulation
3. Verify high volatility in charts
4. Check wide spread between 10th and 90th percentiles
5. Verify some simulations may show portfolio depletion

---

## Test Scenario 6: Small Portfolio
**Input:**
- Initial Portfolio: $100,000
- Stocks: 60%
- Bonds: 30%
- Cash: 10%

**Expected Results:**
- Success Rate: ~60-80% (lower due to small size)
- Year 1 Withdrawal: $4,000
- Higher risk of depletion
- Color: Yellow or Red

**Test Steps:**
1. Enter values
2. Run simulation
3. Verify lower success rate
4. Check that interpretation warns of risk
5. Verify withdrawal amounts are proportionally smaller

---

## Test Scenario 7: Large Portfolio
**Input:**
- Initial Portfolio: $10,000,000
- Stocks: 60%
- Bonds: 30%
- Cash: 10%

**Expected Results:**
- Success Rate: ~95-100%
- Year 1 Withdrawal: $400,000
- Very high success rate
- Color: Green

**Test Steps:**
1. Enter values
2. Run simulation
3. Verify very high success rate
4. Check that portfolio rarely depletes
5. Verify large withdrawal amounts

---

## Test Scenario 8: Invalid Allocation
**Input:**
- Initial Portfolio: $1,000,000
- Stocks: 50%
- Bonds: 30%
- Cash: 10%
- Total: 90% (Invalid)

**Expected Results:**
- Warning message displayed: "⚠️ Must equal 100%"
- Calculate button should still work but show alert
- Alert: "Asset allocations must sum to 100%"

**Test Steps:**
1. Enter values that don't sum to 100%
2. Verify warning appears in real-time
3. Try to submit form
4. Verify alert message appears
5. Correct values and verify warning disappears

---

## Test Scenario 9: Negative Values
**Input:**
- Initial Portfolio: -1000
- Or negative allocation percentages

**Expected Results:**
- HTML5 validation should prevent negative numbers
- If bypassed, JavaScript validation should catch it

**Test Steps:**
1. Try to enter negative values
2. Verify browser prevents it (min="0" attribute)
3. Verify form cannot be submitted with invalid values

---

## Test Scenario 10: Zero Portfolio
**Input:**
- Initial Portfolio: $0

**Expected Results:**
- Alert: "Initial portfolio amount must be greater than 0"
- Simulation should not run

**Test Steps:**
1. Enter 0 for portfolio amount
2. Try to submit
3. Verify alert appears
4. Verify simulation does not run

---

## Visual Tests

### Test 11: Responsive Design - Mobile
**Test Steps:**
1. Open browser developer tools
2. Switch to mobile view (375px width)
3. Verify layout stacks vertically
4. Check that all elements are readable
5. Verify charts resize appropriately
6. Test form inputs are touch-friendly

### Test 12: Responsive Design - Tablet
**Test Steps:**
1. Set viewport to 768px width
2. Verify grid layouts adjust
3. Check that charts remain readable
4. Verify navigation is accessible

### Test 13: Chart Interactions
**Test Steps:**
1. Run a simulation
2. Hover over chart lines
3. Verify tooltips appear with correct values
4. Check that values are formatted as currency
5. Verify legend is readable

### Test 14: Color Coding
**Test Steps:**
1. Run simulations with different success rates
2. Verify color changes:
   - Green for ≥90%
   - Yellow for 75-89%
   - Red for <75%
3. Check that success bar matches color
4. Verify interpretation text matches color

---

## Performance Tests

### Test 15: Simulation Speed
**Test Steps:**
1. Run simulation with default values
2. Measure time from click to results
3. Expected: < 2 seconds
4. Verify loading indicator appears
5. Verify smooth transition to results

### Test 16: Multiple Runs
**Test Steps:**
1. Run simulation 5 times in a row
2. Verify each run completes successfully
3. Check that charts update correctly
4. Verify no memory leaks (check browser memory)

---

## Browser Compatibility Tests

### Test 17: Chrome
- Open in Chrome
- Run all basic scenarios
- Verify all features work

### Test 18: Firefox
- Open in Firefox
- Run all basic scenarios
- Verify all features work

### Test 19: Safari (if available)
- Open in Safari
- Run all basic scenarios
- Verify all features work

### Test 20: Edge
- Open in Edge
- Run all basic scenarios
- Verify all features work

---

## Accuracy Validation

### Test 21: Manual Calculation Check
**Test Steps:**
1. Run simulation with known values
2. Verify Year 1 withdrawal = Initial Amount × 0.04
3. Check that percentiles are in correct order (10th < 25th < 50th < 75th < 90th)
4. Verify success rate is between 0% and 100%

### Test 22: Statistical Reasonableness
**Test Steps:**
1. Run multiple simulations with same inputs
2. Verify results are similar but not identical (randomness)
3. Check that success rates are within reasonable ranges
4. Verify percentile spreads make sense for given allocations

---

## Summary Checklist

- [ ] All input validations work correctly
- [ ] Monte Carlo simulation runs successfully
- [ ] Success rate is calculated and displayed correctly
- [ ] All percentiles are calculated correctly
- [ ] Charts render properly with correct data
- [ ] Responsive design works on all screen sizes
- [ ] Color coding reflects success rate appropriately
- [ ] Tooltips and help text are informative
- [ ] Performance is acceptable (< 2 seconds)
- [ ] No console errors in browser
- [ ] All edge cases handled gracefully
- [ ] Browser compatibility confirmed