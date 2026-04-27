/**
 * Monte Carlo Simulation Engine for Retirement Planning
 * Simulates 1000 portfolio scenarios over 30 years with 4% annual withdrawals
 */

class MonteCarloEngine {
    constructor() {
        this.numSimulations = 1000;
        this.numYears = 30;
        this.withdrawalRate = 0.04; // 4% annual withdrawal
        
        // Historical return assumptions (mean and standard deviation)
        this.assetReturns = {
            usStocks: { mean: 0.10, stdDev: 0.18 },      // US: 10% mean, 18% std dev
            intlStocks: { mean: 0.08, stdDev: 0.20 },    // International: 8% mean, 20% std dev
            bonds: { mean: 0.05, stdDev: 0.06 },         // 5% mean, 6% std dev
            cash: { mean: 0.02, stdDev: 0.01 }           // 2% mean, 1% std dev (fallback)
        };
        
        // Historical bank interest rates (Federal Funds Rate / High-Yield Savings)
        // Data from 2005-2025 representing typical savings account rates
        this.historicalCashRates = [
            0.0325, // 2005
            0.0475, // 2006
            0.0525, // 2007
            0.0200, // 2008 (financial crisis)
            0.0025, // 2009
            0.0025, // 2010
            0.0025, // 2011
            0.0025, // 2012
            0.0025, // 2013
            0.0025, // 2014
            0.0025, // 2015
            0.0040, // 2016
            0.0100, // 2017
            0.0175, // 2018
            0.0225, // 2019
            0.0050, // 2020 (COVID)
            0.0025, // 2021
            0.0050, // 2022
            0.0450, // 2023 (rate hikes)
            0.0525, // 2024
            0.0500  // 2025
        ];
    }

    /**
     * Generate a random number from a normal distribution
     * Uses Box-Muller transform
     */
    generateNormalRandom(mean, stdDev) {
        const u1 = Math.random();
        const u2 = Math.random();
        const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        return mean + z0 * stdDev;
    }

    /**
     * Get a random historical cash rate
     */
    getHistoricalCashRate() {
        const randomIndex = Math.floor(Math.random() * this.historicalCashRates.length);
        return this.historicalCashRates[randomIndex];
    }

    /**
     * Calculate portfolio return for a single year based on asset allocation
     */
    calculatePortfolioReturn(usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc) {
        const usStockReturn = this.generateNormalRandom(
            this.assetReturns.usStocks.mean,
            this.assetReturns.usStocks.stdDev
        );
        const intlStockReturn = this.generateNormalRandom(
            this.assetReturns.intlStocks.mean,
            this.assetReturns.intlStocks.stdDev
        );
        const bondReturn = this.generateNormalRandom(
            this.assetReturns.bonds.mean,
            this.assetReturns.bonds.stdDev
        );
        // Use actual historical bank interest rates instead of random generation
        const cashReturn = this.getHistoricalCashRate();

        return (usStockAlloc * usStockReturn) +
               (intlStockAlloc * intlStockReturn) +
               (bondAlloc * bondReturn) +
               (cashAlloc * cashReturn);
    }

    /**
     * Run a single simulation
     */
    runSingleSimulation(initialAmount, usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc) {
        let portfolioValue = initialAmount;
        const yearlyValues = [initialAmount];
        const yearlyWithdrawals = [];
        let success = true;
        let yearOfFailure = null;

        for (let year = 1; year <= this.numYears; year++) {
            // Calculate portfolio return for this year
            const portfolioReturn = this.calculatePortfolioReturn(
                usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc
            );

            // Apply return to portfolio
            portfolioValue = portfolioValue * (1 + portfolioReturn);

            // Calculate and withdraw 4% of current portfolio value
            const withdrawal = portfolioValue * this.withdrawalRate;
            portfolioValue = portfolioValue - withdrawal;

            // Track values
            yearlyWithdrawals.push(withdrawal);
            yearlyValues.push(portfolioValue);

            // Check if portfolio is depleted
            if (portfolioValue <= 0) {
                success = false;
                yearOfFailure = year;
                portfolioValue = 0;
                
                // Fill remaining years with zeros
                for (let remainingYear = year + 1; remainingYear <= this.numYears; remainingYear++) {
                    yearlyValues.push(0);
                    yearlyWithdrawals.push(0);
                }
                break;
            }
        }

        return {
            success: success,
            finalValue: portfolioValue,
            yearOfFailure: yearOfFailure,
            yearlyValues: yearlyValues,
            yearlyWithdrawals: yearlyWithdrawals
        };
    }

    /**
     * Run all Monte Carlo simulations
     */
    runSimulations(initialAmount, usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc, withdrawalRate) {
        // Update withdrawal rate if provided
        if (withdrawalRate !== undefined) {
            this.withdrawalRate = withdrawalRate;
        }
        
        const simulations = [];
        
        for (let i = 0; i < this.numSimulations; i++) {
            const result = this.runSingleSimulation(
                initialAmount,
                usStockAlloc,
                intlStockAlloc,
                bondAlloc,
                cashAlloc
            );
            simulations.push(result);
        }

        return this.analyzeResults(simulations, initialAmount);
    }

    /**
     * Analyze simulation results and calculate statistics
     */
    analyzeResults(simulations, initialAmount) {
        // Count successful simulations
        const successfulSims = simulations.filter(sim => sim.success);
        const failedSims = simulations.filter(sim => !sim.success);
        const successCount = successfulSims.length;
        const successRate = (successCount / this.numSimulations) * 100;

        // Get final values from successful simulations
        const successfulFinalValues = successfulSims
            .map(sim => sim.finalValue)
            .sort((a, b) => a - b);

        // Calculate percentiles (only from successful simulations)
        const percentiles = this.calculatePercentiles(successfulFinalValues);

        // Calculate median withdrawal amounts per year
        const medianWithdrawals = this.calculateMedianWithdrawals(simulations);

        // Calculate percentile paths for visualization
        const percentilePaths = this.calculatePercentilePaths(simulations);

        // Calculate average year of failure for failed simulations
        let avgYearOfFailure = null;
        if (failedSims.length > 0) {
            const totalYears = failedSims.reduce((sum, sim) => sum + sim.yearOfFailure, 0);
            avgYearOfFailure = Math.round(totalYears / failedSims.length);
        }

        return {
            successRate: successRate,
            successCount: successCount,
            failureCount: this.numSimulations - successCount,
            percentiles: percentiles,
            medianWithdrawals: medianWithdrawals,
            percentilePaths: percentilePaths,
            avgYearOfFailure: avgYearOfFailure,
            year1Withdrawal: initialAmount * this.withdrawalRate,
            allSimulations: simulations
        };
    }

    /**
     * Calculate percentile values from sorted array
     */
    calculatePercentiles(sortedValues) {
        if (sortedValues.length === 0) {
            return {
                p10: 0,
                p25: 0,
                p50: 0,
                p75: 0,
                p90: 0
            };
        }

        const getPercentile = (arr, percentile) => {
            const index = Math.floor((percentile / 100) * arr.length);
            return arr[Math.min(index, arr.length - 1)];
        };

        return {
            p10: getPercentile(sortedValues, 10),
            p25: getPercentile(sortedValues, 25),
            p50: getPercentile(sortedValues, 50),
            p75: getPercentile(sortedValues, 75),
            p90: getPercentile(sortedValues, 90)
        };
    }

    /**
     * Calculate median withdrawal amount for each year
     */
    calculateMedianWithdrawals(simulations) {
        const medianWithdrawals = [];

        for (let year = 0; year < this.numYears; year++) {
            const withdrawalsThisYear = simulations
                .map(sim => sim.yearlyWithdrawals[year] || 0)
                .sort((a, b) => a - b);
            
            const medianIndex = Math.floor(withdrawalsThisYear.length / 2);
            medianWithdrawals.push(withdrawalsThisYear[medianIndex]);
        }

        return medianWithdrawals;
    }

    /**
     * Calculate percentile paths for portfolio value over time
     */
    calculatePercentilePaths(simulations) {
        const paths = {
            p10: [],
            p25: [],
            p50: [],
            p75: [],
            p90: []
        };

        for (let year = 0; year <= this.numYears; year++) {
            const valuesThisYear = simulations
                .map(sim => sim.yearlyValues[year] || 0)
                .sort((a, b) => a - b);

            const getPercentile = (arr, percentile) => {
                const index = Math.floor((percentile / 100) * arr.length);
                return arr[Math.min(index, arr.length - 1)];
            };

            paths.p10.push(getPercentile(valuesThisYear, 10));
            paths.p25.push(getPercentile(valuesThisYear, 25));
            paths.p50.push(getPercentile(valuesThisYear, 50));
            paths.p75.push(getPercentile(valuesThisYear, 75));
            paths.p90.push(getPercentile(valuesThisYear, 90));
        }

        return paths;
    }

    /**
     * Get interpretation of success rate
     */
    getSuccessInterpretation(successRate) {
        if (successRate >= 95) {
            return {
                text: "Very safe withdrawal strategy. Your portfolio has an excellent chance of lasting 30+ years.",
                color: "success-high"
            };
        } else if (successRate >= 90) {
            return {
                text: "Generally safe with acceptable risk. Your portfolio has a strong chance of success.",
                color: "success-high"
            };
        } else if (successRate >= 80) {
            return {
                text: "Moderate risk. Consider reducing withdrawals or adjusting asset allocation.",
                color: "success-moderate"
            };
        } else if (successRate >= 70) {
            return {
                text: "High risk. You should significantly adjust your withdrawal strategy.",
                color: "success-moderate"
            };
        } else {
            return {
                text: "Very high risk. Major changes needed to avoid running out of money.",
                color: "success-low"
            };
        }
    }
}

// Made with Bob
