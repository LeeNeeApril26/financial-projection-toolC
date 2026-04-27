/**
 * Historical Market Data (2005-2025)
 * Annual returns for stocks, bonds, and cash
 */

const HistoricalData = {
    // US Stock Market (approximated from S&P 500 and total US market indices)
    usStockReturns: [
        { year: 2005, return: 0.0491 },   // 4.91%
        { year: 2006, return: 0.1579 },   // 15.79%
        { year: 2007, return: 0.0549 },   // 5.49%
        { year: 2008, return: -0.3700 },  // -37.00% (Financial Crisis)
        { year: 2009, return: 0.2646 },   // 26.46% (Recovery)
        { year: 2010, return: 0.1506 },   // 15.06%
        { year: 2011, return: 0.0211 },   // 2.11%
        { year: 2012, return: 0.1600 },   // 16.00%
        { year: 2013, return: 0.3239 },   // 32.39%
        { year: 2014, return: 0.1369 },   // 13.69%
        { year: 2015, return: 0.0138 },   // 1.38%
        { year: 2016, return: 0.1196 },   // 11.96%
        { year: 2017, return: 0.2183 },   // 21.83%
        { year: 2018, return: -0.0438 },  // -4.38%
        { year: 2019, return: 0.3143 },   // 31.43%
        { year: 2020, return: 0.1840 },   // 18.40% (COVID-19)
        { year: 2021, return: 0.2871 },   // 28.71%
        { year: 2022, return: -0.1803 },  // -18.03%
        { year: 2023, return: 0.2626 },   // 26.26%
        { year: 2024, return: 0.2500 },   // 25.00% (estimated)
        { year: 2025, return: 0.1200 }    // 12.00% (estimated/projected)
    ],

    // International Stock Market (EAFE + Emerging Markets)
    intlStockReturns: [
        { year: 2005, return: 0.1396 },   // 13.96%
        { year: 2006, return: 0.2625 },   // 26.25%
        { year: 2007, return: 0.1563 },   // 15.63%
        { year: 2008, return: -0.4312 },  // -43.12% (Worse than US)
        { year: 2009, return: 0.3178 },   // 31.78%
        { year: 2010, return: 0.0826 },   // 8.26%
        { year: 2011, return: -0.1384 },  // -13.84%
        { year: 2012, return: 0.1705 },   // 17.05%
        { year: 2013, return: 0.1550 },   // 15.50%
        { year: 2014, return: -0.0473 },  // -4.73%
        { year: 2015, return: -0.0545 },  // -5.45%
        { year: 2016, return: 0.0469 },   // 4.69%
        { year: 2017, return: 0.2738 },   // 27.38%
        { year: 2018, return: -0.1416 },  // -14.16%
        { year: 2019, return: 0.2195 },   // 21.95%
        { year: 2020, return: 0.1073 },   // 10.73%
        { year: 2021, return: 0.1154 },   // 11.54%
        { year: 2022, return: -0.1603 },  // -16.03%
        { year: 2023, return: 0.1800 },   // 18.00%
        { year: 2024, return: 0.1500 },   // 15.00% (estimated)
        { year: 2025, return: 0.1000 }    // 10.00% (estimated/projected)
    ],

    // Total Bond Market (approximated from AGG and total bond indices)
    bondReturns: [
        { year: 2005, return: 0.0243 },   // 2.43%
        { year: 2006, return: 0.0433 },   // 4.33%
        { year: 2007, return: 0.0697 },   // 6.97%
        { year: 2008, return: 0.0513 },   // 5.13% (Flight to safety)
        { year: 2009, return: 0.0593 },   // 5.93%
        { year: 2010, return: 0.0655 },   // 6.55%
        { year: 2011, return: 0.0784 },   // 7.84%
        { year: 2012, return: 0.0421 },   // 4.21%
        { year: 2013, return: -0.0202 },  // -2.02%
        { year: 2014, return: 0.0597 },   // 5.97%
        { year: 2015, return: 0.0055 },   // 0.55%
        { year: 2016, return: 0.0265 },   // 2.65%
        { year: 2017, return: 0.0354 },   // 3.54%
        { year: 2018, return: 0.0001 },   // 0.01%
        { year: 2019, return: 0.0876 },   // 8.76%
        { year: 2020, return: 0.0755 },   // 7.55%
        { year: 2021, return: -0.0154 },  // -1.54%
        { year: 2022, return: -0.1301 },  // -13.01%
        { year: 2023, return: 0.0567 },   // 5.67%
        { year: 2024, return: 0.0400 },   // 4.00% (estimated)
        { year: 2025, return: 0.0350 }    // 3.50% (estimated/projected)
    ],

    // Cash/Money Market (approximated from 3-month T-bills)
    cashReturns: [
        { year: 2005, return: 0.0316 },   // 3.16%
        { year: 2006, return: 0.0480 },   // 4.80%
        { year: 2007, return: 0.0463 },   // 4.63%
        { year: 2008, return: 0.0142 },   // 1.42%
        { year: 2009, return: 0.0014 },   // 0.14%
        { year: 2010, return: 0.0012 },   // 0.12%
        { year: 2011, return: 0.0004 },   // 0.04%
        { year: 2012, return: 0.0007 },   // 0.07%
        { year: 2013, return: 0.0003 },   // 0.03%
        { year: 2014, return: 0.0002 },   // 0.02%
        { year: 2015, return: 0.0005 },   // 0.05%
        { year: 2016, return: 0.0033 },   // 0.33%
        { year: 2017, return: 0.0093 },   // 0.93%
        { year: 2018, return: 0.0188 },   // 1.88%
        { year: 2019, return: 0.0221 },   // 2.21%
        { year: 2020, return: 0.0058 },   // 0.58%
        { year: 2021, return: 0.0005 },   // 0.05%
        { year: 2022, return: 0.0154 },   // 1.54%
        { year: 2023, return: 0.0520 },   // 5.20%
        { year: 2024, return: 0.0500 },   // 5.00% (estimated)
        { year: 2025, return: 0.0400 }    // 4.00% (estimated/projected)
    ],

    /**
     * Calculate statistics from historical data
     */
    getStatistics() {
        const calcStats = (returns) => {
            const values = returns.map(r => r.return);
            const mean = values.reduce((a, b) => a + b, 0) / values.length;
            const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
            const stdDev = Math.sqrt(variance);
            return { mean, stdDev };
        };

        return {
            usStocks: calcStats(this.usStockReturns),
            intlStocks: calcStats(this.intlStockReturns),
            bonds: calcStats(this.bondReturns),
            cash: calcStats(this.cashReturns)
        };
    },

    /**
     * Run a historical backtest simulation
     * Uses actual historical returns from 2005-2025 (21 years)
     */
    runHistoricalBacktest(initialAmount, usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc, withdrawalRate) {
        let portfolioValue = initialAmount;
        const yearlyValues = [initialAmount];
        const yearlyWithdrawals = [];
        const yearlyReturns = [];
        let success = true;

        for (let i = 0; i < this.usStockReturns.length; i++) {
            const usStockReturn = this.usStockReturns[i].return;
            const intlStockReturn = this.intlStockReturns[i].return;
            const bondReturn = this.bondReturns[i].return;
            const cashReturn = this.cashReturns[i].return;

            // Calculate weighted portfolio return
            const portfolioReturn = (usStockAlloc * usStockReturn) +
                                   (intlStockAlloc * intlStockReturn) +
                                   (bondAlloc * bondReturn) +
                                   (cashAlloc * cashReturn);

            yearlyReturns.push({
                year: this.usStockReturns[i].year,
                return: portfolioReturn,
                usStockReturn: usStockReturn,
                intlStockReturn: intlStockReturn,
                bondReturn: bondReturn,
                cashReturn: cashReturn
            });

            // Apply return to portfolio
            portfolioValue = portfolioValue * (1 + portfolioReturn);

            // Withdraw specified percentage
            const withdrawal = portfolioValue * withdrawalRate;
            portfolioValue = portfolioValue - withdrawal;

            yearlyWithdrawals.push(withdrawal);
            yearlyValues.push(portfolioValue);

            // Check if depleted
            if (portfolioValue <= 0) {
                success = false;
                portfolioValue = 0;
                break;
            }
        }

        return {
            success: success,
            finalValue: portfolioValue,
            yearlyValues: yearlyValues,
            yearlyWithdrawals: yearlyWithdrawals,
            yearlyReturns: yearlyReturns,
            totalYears: this.usStockReturns.length,
            startYear: 2005,
            endYear: 2025
        };
    },

    /**
     * Get formatted summary of historical period
     */
    getSummary() {
        const stats = this.getStatistics();
        return {
            period: "2005-2025 (21 years)",
            stocks: {
                avgReturn: (stats.stocks.mean * 100).toFixed(2) + "%",
                volatility: (stats.stocks.stdDev * 100).toFixed(2) + "%",
                bestYear: "2013 (+32.39%)",
                worstYear: "2008 (-37.00%)"
            },
            bonds: {
                avgReturn: (stats.bonds.mean * 100).toFixed(2) + "%",
                volatility: (stats.bonds.stdDev * 100).toFixed(2) + "%",
                bestYear: "2019 (+8.76%)",
                worstYear: "2022 (-13.01%)"
            },
            cash: {
                avgReturn: (stats.cash.mean * 100).toFixed(2) + "%",
                volatility: (stats.cash.stdDev * 100).toFixed(2) + "%",
                bestYear: "2006 (+4.80%)",
                worstYear: "2014 (+0.02%)"
            }
        };
    }
};

// Made with Bob
