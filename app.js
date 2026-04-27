/**
 * Main Application Logic
 * Handles user input, runs simulations, and displays results
 */

// Global variables
let monteCarloEngine;
let portfolioChart;
let withdrawalChart;

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    monteCarloEngine = new MonteCarloEngine();
    initializeEventListeners();
    updateAllocationTotal();
});

/**
 * Initialize event listeners
 */
function initializeEventListeners() {
    const form = document.getElementById('portfolioForm');
    const allocationInputs = ['stockAllocation', 'bondAllocation', 'cashAllocation'];

    // Form submission
    form.addEventListener('submit', handleFormSubmit);

    // Historical example button
    const historicalBtn = document.getElementById('historicalBtn');
    if (historicalBtn) {
        historicalBtn.addEventListener('click', handleHistoricalExample);
    }

    // Real-time allocation total update
    allocationInputs.forEach(inputId => {
        document.getElementById(inputId).addEventListener('input', updateAllocationTotal);
    });
}

/**
 * Update allocation total display
 */
function updateAllocationTotal() {
    const usStock = parseFloat(document.getElementById('usStockAllocation').value) || 0;
    const intlStock = parseFloat(document.getElementById('intlStockAllocation').value) || 0;
    const bond = parseFloat(document.getElementById('bondAllocation').value) || 0;
    const cash = parseFloat(document.getElementById('cashAllocation').value) || 0;
    
    const total = usStock + intlStock + bond + cash;
    document.getElementById('totalAllocation').textContent = total.toFixed(0);
    
    const warning = document.getElementById('allocationWarning');
    if (Math.abs(total - 100) > 0.01) {
        warning.classList.remove('hidden');
    } else {
        warning.classList.add('hidden');
    }
}

/**
 * Handle form submission
 */
async function handleFormSubmit(event) {
    event.preventDefault();

    // Get form values
    const initialAmount = parseFloat(document.getElementById('initialAmount').value);
    const usStockAlloc = parseFloat(document.getElementById('usStockAllocation').value) / 100;
    const intlStockAlloc = parseFloat(document.getElementById('intlStockAllocation').value) / 100;
    const bondAlloc = parseFloat(document.getElementById('bondAllocation').value) / 100;
    const cashAlloc = parseFloat(document.getElementById('cashAllocation').value) / 100;
    const withdrawalRate = parseFloat(document.getElementById('withdrawalRate').value);

    // Validate inputs
    if (!validateInputs(initialAmount, usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc)) {
        return;
    }

    // Show loading indicator
    showLoading();

    // Run simulations (with small delay to allow UI to update)
    setTimeout(() => {
        try {
            const results = monteCarloEngine.runSimulations(
                initialAmount,
                usStockAlloc,
                intlStockAlloc,
                bondAlloc,
                cashAlloc,
                withdrawalRate
            );

            // Display results
            displayResults(results);
            
            // Hide loading, show results
            hideLoading();
            showResults();
        } catch (error) {
            console.error('Simulation error:', error);
            alert('An error occurred during simulation. Please try again.');
            hideLoading();
        }
    }, 100);
}

/**
 * Handle historical example button click
 */
function handleHistoricalExample() {
    // Get current form values
    const initialAmount = parseFloat(document.getElementById('initialAmount').value);
    const usStockAlloc = parseFloat(document.getElementById('usStockAllocation').value) / 100;
    const intlStockAlloc = parseFloat(document.getElementById('intlStockAllocation').value) / 100;
    const bondAlloc = parseFloat(document.getElementById('bondAllocation').value) / 100;
    const cashAlloc = parseFloat(document.getElementById('cashAllocation').value) / 100;
    const withdrawalRate = parseFloat(document.getElementById('withdrawalRate').value);

    // Validate inputs
    if (!validateInputs(initialAmount, usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc)) {
        return;
    }

    // Show loading indicator
    showLoading();

    // Run historical backtest
    setTimeout(() => {
        try {
            const historicalResult = HistoricalData.runHistoricalBacktest(
                initialAmount,
                usStockAlloc,
                intlStockAlloc,
                bondAlloc,
                cashAlloc,
                withdrawalRate
            );

            // Display historical results
            displayHistoricalResults(historicalResult, initialAmount, withdrawalRate);
            
            // Hide loading, show results
            hideLoading();
            showResults();
        } catch (error) {
            console.error('Historical backtest error:', error);
            alert('An error occurred during historical backtest. Please try again.');
            hideLoading();
        }
    }, 100);
}

/**
 * Validate user inputs
 */
function validateInputs(initialAmount, usStockAlloc, intlStockAlloc, bondAlloc, cashAlloc) {
    if (initialAmount <= 0) {
        alert('Initial portfolio amount must be greater than 0');
        return false;
    }

    const totalAlloc = usStockAlloc + intlStockAlloc + bondAlloc + cashAlloc;
    if (Math.abs(totalAlloc - 1.0) > 0.01) {
        alert('Asset allocations must sum to 100%');
        return false;
    }

    if (usStockAlloc < 0 || intlStockAlloc < 0 || bondAlloc < 0 || cashAlloc < 0) {
        alert('Allocations cannot be negative');
        return false;
    }

    return true;
}

/**
 * Display simulation results
 */
function displayResults(results) {
    // Display success rate
    displaySuccessRate(results);

    // Display key statistics
    displayKeyStatistics(results);

    // Display percentile details
    displayPercentileDetails(results);

    // Display allocation alerts
    displayAllocationAlerts(results);

    // Create charts
    createPortfolioChart(results);
    createWithdrawalChart(results);
}

/**
 * Display historical backtest results
 */
function displayHistoricalResults(result, initialAmount) {
    // Calculate success rate (100% if succeeded, 0% if failed)
    const successRate = result.success ? 100 : 0;
    const interpretation = {
        text: result.success 
            ? 'Historical backtest from ' + result.startYear + '-' + result.endYear + ' shows portfolio survived with dynamic 4% withdrawals.'
            : 'Historical backtest from ' + result.startYear + '-' + result.endYear + ' shows portfolio would have been depleted.',
        color: result.success ? 'success-high' : 'success-low'
    };

    // Update success rate display
    document.getElementById('successRate').textContent = successRate + '%';
    document.getElementById('successDetails').textContent = 
        'Historical backtest using actual market data from ' + result.startYear + ' to ' + result.endYear + ' (' + result.totalYears + ' years)';

    // Update success bar
    const successBar = document.getElementById('successBarFill');
    successBar.style.width = successRate + '%';

    // Update interpretation
    document.getElementById('successInterpretation').textContent = interpretation.text;

    // Update color scheme
    const successCard = document.querySelector('.success-rate-card');
    successCard.classList.remove('success-high', 'success-moderate', 'success-low');
    successCard.classList.add(interpretation.color);

    // Display key statistics
    document.getElementById('year1Withdrawal').textContent = 
        formatCurrency(initialAmount * 0.04);
    
    document.getElementById('medianFinal').textContent = 
        formatCurrency(result.finalValue);
    
    document.getElementById('percentile75').textContent = 
        formatCurrency(result.finalValue);
    
    document.getElementById('percentile25').textContent = 
        formatCurrency(result.finalValue);

    // Display percentile details (all same for single historical run)
    document.getElementById('percentile10').textContent = 
        formatCurrency(result.finalValue);
    
    document.getElementById('percentile25Detail').textContent = 
        formatCurrency(result.finalValue);
    
    document.getElementById('percentile50').textContent = 
        formatCurrency(result.finalValue);
    
    document.getElementById('percentile75Detail').textContent = 
        formatCurrency(result.finalValue);
    
    document.getElementById('percentile90').textContent = 
        formatCurrency(result.finalValue);

    // Create historical charts
    createHistoricalPortfolioChart(result);
    createHistoricalWithdrawalChart(result);
}

/**
 * Display success rate
 */
function displaySuccessRate(results) {
    const successRate = results.successRate.toFixed(1);
    const interpretation = monteCarloEngine.getSuccessInterpretation(results.successRate);

    // Update success rate display
    document.getElementById('successRate').textContent = successRate + '%';
    document.getElementById('successDetails').textContent = 
        results.successCount + ' out of 1000 simulations maintained positive balance for 30 years';

    // Update success bar
    const successBar = document.getElementById('successBarFill');
    successBar.style.width = successRate + '%';

    // Update interpretation
    document.getElementById('successInterpretation').textContent = interpretation.text;

    // Update color scheme
    const successCard = document.querySelector('.success-rate-card');
    successCard.classList.remove('success-high', 'success-moderate', 'success-low');
    successCard.classList.add(interpretation.color);
}

/**
 * Display key statistics
 */
function displayKeyStatistics(results) {
    document.getElementById('year1Withdrawal').textContent = 
        formatCurrency(results.year1Withdrawal);
    
    document.getElementById('medianFinal').textContent = 
        formatCurrency(results.percentiles.p50);
    
    document.getElementById('percentile75').textContent = 
        formatCurrency(results.percentiles.p75);
    
    document.getElementById('percentile25').textContent = 
        formatCurrency(results.percentiles.p25);
}

/**
 * Display percentile details
 */
function displayPercentileDetails(results) {
    document.getElementById('percentile10').textContent = 
        formatCurrency(results.percentiles.p10);
    
    document.getElementById('percentile25Detail').textContent = 
        formatCurrency(results.percentiles.p25);
    
    document.getElementById('percentile50').textContent = 
        formatCurrency(results.percentiles.p50);
    
    document.getElementById('percentile75Detail').textContent = 
        formatCurrency(results.percentiles.p75);
    
    document.getElementById('percentile90').textContent = 
        formatCurrency(results.percentiles.p90);
}

/**
 * Create portfolio value projection chart
 */
function createPortfolioChart(results) {
    const ctx = document.getElementById('portfolioChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (portfolioChart) {
        portfolioChart.destroy();
    }

    const years = Array.from({length: 31}, (_, i) => i);
    
    portfolioChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                {
                    label: '90th Percentile',
                    data: results.percentilePaths.p90,
                    borderColor: 'rgba(102, 126, 234, 0.3)',
                    backgroundColor: 'rgba(102, 126, 234, 0.05)',
                    borderWidth: 1,
                    fill: '+1',
                    pointRadius: 0,
                    tension: 0.4
                },
                {
                    label: '75th Percentile',
                    data: results.percentilePaths.p75,
                    borderColor: 'rgba(102, 126, 234, 0.5)',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 2,
                    fill: '+1',
                    pointRadius: 0,
                    tension: 0.4
                },
                {
                    label: 'Median (50th)',
                    data: results.percentilePaths.p50,
                    borderColor: 'rgba(102, 126, 234, 1)',
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    borderWidth: 3,
                    fill: '+1',
                    pointRadius: 0,
                    tension: 0.4
                },
                {
                    label: '25th Percentile',
                    data: results.percentilePaths.p25,
                    borderColor: 'rgba(231, 76, 60, 0.5)',
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    borderWidth: 2,
                    fill: '+1',
                    pointRadius: 0,
                    tension: 0.4
                },
                {
                    label: '10th Percentile',
                    data: results.percentilePaths.p10,
                    borderColor: 'rgba(231, 76, 60, 0.7)',
                    backgroundColor: 'rgba(231, 76, 60, 0.05)',
                    borderWidth: 1,
                    fill: 'origin',
                    pointRadius: 0,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Year'
                    },
                    grid: {
                        display: false
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Portfolio Value ($)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000000).toFixed(1) + 'M';
                        }
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

/**
 * Create historical portfolio chart
 */
function createHistoricalPortfolioChart(result) {
    const ctx = document.getElementById('portfolioChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (portfolioChart) {
        portfolioChart.destroy();
    }

    const years = Array.from({length: result.yearlyValues.length}, (_, i) => result.startYear + i);
    
    portfolioChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                {
                    label: 'Historical Portfolio Value',
                    data: result.yearlyValues,
                    borderColor: 'rgba(46, 204, 113, 1)',
                    backgroundColor: 'rgba(46, 204, 113, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                title: {
                    display: true,
                    text: 'Actual Historical Performance (' + result.startYear + '-' + result.endYear + ')'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Portfolio Value: ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Year'
                    },
                    grid: {
                        display: false
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Portfolio Value ($)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000000).toFixed(1) + 'M';
                        }
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

/**
 * Create withdrawal amounts chart
 */
function createWithdrawalChart(results) {
    const ctx = document.getElementById('withdrawalChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (withdrawalChart) {
        withdrawalChart.destroy();
    }

    const years = Array.from({length: 30}, (_, i) => i + 1);
    
    withdrawalChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                {
                    label: 'Median Annual Withdrawal',
                    data: results.medianWithdrawals,
                    borderColor: 'rgba(46, 204, 113, 1)',
                    backgroundColor: 'rgba(46, 204, 113, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    pointRadius: 2,
                    pointHoverRadius: 5,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Withdrawal: ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Year'
                    },
                    grid: {
                        display: false
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Withdrawal Amount ($)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000).toFixed(0) + 'K';
                        }
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

/**
 * Create historical withdrawal chart
 */
function createHistoricalWithdrawalChart(result) {
    const ctx = document.getElementById('withdrawalChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (withdrawalChart) {
        withdrawalChart.destroy();
    }

    const years = Array.from({length: result.yearlyWithdrawals.length}, (_, i) => result.startYear + i + 1);
    
    withdrawalChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [
                {
                    label: 'Historical Annual Withdrawal',
                    data: result.yearlyWithdrawals,
                    borderColor: 'rgba(102, 126, 234, 1)',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                title: {
                    display: true,
                    text: 'Actual Withdrawal Amounts (' + result.startYear + '-' + result.endYear + ')'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const yearData = result.yearlyReturns[context.dataIndex];
                            return [
                                'Withdrawal: ' + formatCurrency(context.parsed.y),
                                'Portfolio Return: ' + (yearData.return * 100).toFixed(2) + '%',
                                'Stock Return: ' + (yearData.stockReturn * 100).toFixed(2) + '%',
                                'Bond Return: ' + (yearData.bondReturn * 100).toFixed(2) + '%'
                            ];
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Year'
                    },
                    grid: {
                        display: false
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Withdrawal Amount ($)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000).toFixed(0) + 'K';
                        }
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

/**
 * Display allocation alerts based on asset performance trends
 */
function displayAllocationAlerts(results) {
    const alertsContainer = document.getElementById('allocationAlerts');
    if (!alertsContainer) {
        // Create alerts container if it doesn't exist
        const resultsSection = document.getElementById('resultsSection');
        const alertsDiv = document.createElement('div');
        alertsDiv.id = 'allocationAlerts';
        alertsDiv.className = 'allocation-alerts';
        
        // Insert after success rate card
        const successCard = document.querySelector('.success-rate-card');
        successCard.parentNode.insertBefore(alertsDiv, successCard.nextSibling);
    }
    
    const alerts = [];
    
    // Analyze asset performance from simulations
    const assetPerformance = analyzeAssetPerformance(results);
    
    // Check US Stock Market trend
    if (assetPerformance.usStocks.trendingDown) {
        alerts.push({
            type: 'warning',
            icon: '📉',
            title: 'US Stock Market Trending Down',
            message: `US stocks are showing negative trends in ${assetPerformance.usStocks.negativeYearsPercent}% of simulation years. Average return: ${(assetPerformance.usStocks.avgReturn * 100).toFixed(2)}%`,
            recommendation: 'Consider reducing US stock allocation and increasing bonds or cash allocation for stability.',
            funds: [
                { name: 'Vanguard Total Bond Market (BND)', type: 'Bond ETF', reason: 'Low-cost, diversified bond exposure' },
                { name: 'iShares Core U.S. Aggregate Bond (AGG)', type: 'Bond ETF', reason: 'Broad US bond market coverage' },
                { name: 'Vanguard Short-Term Treasury (VGSH)', type: 'Treasury ETF', reason: 'Lower volatility, government-backed' }
            ]
        });
    }
    
    // Check International Stock Market trend
    if (assetPerformance.intlStocks.trendingDown) {
        alerts.push({
            type: 'warning',
            icon: '🌍',
            title: 'International Stocks Trending Down',
            message: `International stocks are showing negative trends in ${assetPerformance.intlStocks.negativeYearsPercent}% of simulation years. Average return: ${(assetPerformance.intlStocks.avgReturn * 100).toFixed(2)}%`,
            recommendation: 'Consider reducing international stock allocation and shifting to US stocks or bonds.',
            funds: [
                { name: 'Vanguard Total Stock Market (VTI)', type: 'US Stock ETF', reason: 'Broad US market exposure, lower volatility than international' },
                { name: 'Vanguard S&P 500 (VOO)', type: 'US Stock ETF', reason: 'Large-cap US companies, historically stable' },
                { name: 'Schwab U.S. Dividend Equity (SCHD)', type: 'US Dividend ETF', reason: 'Quality dividend stocks for income and stability' }
            ]
        });
    }
    
    // Check Bond Market trend
    if (assetPerformance.bonds.trendingDown) {
        alerts.push({
            type: 'warning',
            icon: '📊',
            title: 'Bond Market Trending Down',
            message: `Bonds are showing negative trends in ${assetPerformance.bonds.negativeYearsPercent}% of simulation years. Average return: ${(assetPerformance.bonds.avgReturn * 100).toFixed(2)}%`,
            recommendation: 'Consider shorter-duration bonds or high-yield savings for better performance in rising rate environments.',
            funds: [
                { name: 'Vanguard Short-Term Bond (BSV)', type: 'Short-Term Bond ETF', reason: 'Less sensitive to interest rate changes' },
                { name: 'iShares 1-3 Year Treasury Bond (SHY)', type: 'Treasury ETF', reason: 'Very low risk, minimal rate sensitivity' },
                { name: 'Vanguard High Dividend Yield (VYM)', type: 'Dividend Stock ETF', reason: 'Alternative income source with growth potential' }
            ]
        });
    }
    
    // Check if portfolio is too aggressive
    if (results.successRate < 80 && assetPerformance.overallVolatility > 0.15) {
        alerts.push({
            type: 'danger',
            icon: '⚠️',
            title: 'Portfolio Too Aggressive',
            message: `Success rate is ${results.successRate.toFixed(1)}% with high volatility (${(assetPerformance.overallVolatility * 100).toFixed(1)}%)`,
            recommendation: 'Reduce stock allocations and increase bonds/cash to improve portfolio stability and success rate.',
            funds: [
                { name: 'Vanguard Total Bond Market (BND)', type: 'Bond ETF', reason: 'Broad bond diversification, reduces volatility' },
                { name: 'Vanguard Balanced Index (VBIAX)', type: 'Balanced Fund', reason: '60/40 stock/bond mix for moderate risk' },
                { name: 'iShares Core Moderate Allocation (AOM)', type: 'Allocation ETF', reason: 'Pre-balanced moderate portfolio' }
            ]
        });
    }
    
    // Check if portfolio is too conservative
    if (results.successRate > 95 && assetPerformance.overallReturn < 0.06) {
        alerts.push({
            type: 'info',
            icon: '💡',
            title: 'Portfolio May Be Too Conservative',
            message: `Success rate is very high (${results.successRate.toFixed(1)}%) but average return is low (${(assetPerformance.overallReturn * 100).toFixed(2)}%)`,
            recommendation: 'Consider increasing stock allocation to potentially grow your portfolio more while maintaining good success rate.',
            funds: [
                { name: 'Vanguard Total Stock Market (VTI)', type: 'US Stock ETF', reason: 'Broad US market exposure for growth' },
                { name: 'Vanguard Total International Stock (VXUS)', type: 'International Stock ETF', reason: 'Global diversification' },
                { name: 'Vanguard Growth Index (VUG)', type: 'Growth Stock ETF', reason: 'Higher growth potential with quality companies' }
            ]
        });
    }
    
    // Display alerts
    const alertsDiv = document.getElementById('allocationAlerts');
    if (alerts.length > 0) {
        let html = '<div class="alerts-header"><h3>🎯 Portfolio Allocation Alerts</h3></div>';
        
        alerts.forEach(alert => {
            const alertClass = `alert-${alert.type}`;
            html += `
                <div class="allocation-alert ${alertClass}">
                    <div class="alert-header">
                        <span class="alert-icon">${alert.icon}</span>
                        <strong>${alert.title}</strong>
                    </div>
                    <div class="alert-body">
                        <p class="alert-message">${alert.message}</p>
                        <p class="alert-recommendation"><strong>Recommendation:</strong> ${alert.recommendation}</p>
            `;
            
            // Add fund suggestions if available
            if (alert.funds && alert.funds.length > 0) {
                html += `
                        <div class="fund-suggestions">
                            <strong>💼 Suggested Funds:</strong>
                            <ul class="fund-list">
                `;
                alert.funds.forEach(fund => {
                    html += `
                                <li class="fund-item">
                                    <span class="fund-name">${fund.name}</span>
                                    <span class="fund-type">${fund.type}</span>
                                    <span class="fund-reason">${fund.reason}</span>
                                </li>
                    `;
                });
                html += `
                            </ul>
                        </div>
                `;
            }
            
            html += `
                    </div>
                </div>
            `;
        });
        
        alertsDiv.innerHTML = html;
        alertsDiv.style.display = 'block';
    } else {
        alertsDiv.innerHTML = `
            <div class="allocation-alert alert-success">
                <div class="alert-header">
                    <span class="alert-icon">✅</span>
                    <strong>Portfolio Allocation Looks Good</strong>
                </div>
                <div class="alert-body">
                    <p class="alert-message">Your current asset allocation is performing well across simulations with no major concerns.</p>
                </div>
            </div>
        `;
        alertsDiv.style.display = 'block';
    }
}

/**
 * Analyze asset performance from simulation results
 */
function analyzeAssetPerformance(results) {
    // Get current allocations from form
    const usStockAlloc = parseFloat(document.getElementById('usStockAllocation').value) / 100;
    const intlStockAlloc = parseFloat(document.getElementById('intlStockAllocation').value) / 100;
    const bondAlloc = parseFloat(document.getElementById('bondAllocation').value) / 100;
    const cashAlloc = parseFloat(document.getElementById('cashAllocation').value) / 100;
    
    // Simulate asset returns to analyze trends
    const numSamples = 1000;
    const usStockReturns = [];
    const intlStockReturns = [];
    const bondReturns = [];
    
    // Use Monte Carlo engine's return parameters
    const assetReturns = {
        usStocks: { mean: 0.10, stdDev: 0.18 },
        intlStocks: { mean: 0.08, stdDev: 0.20 },
        bonds: { mean: 0.05, stdDev: 0.06 }
    };
    
    for (let i = 0; i < numSamples; i++) {
        usStockReturns.push(generateNormalRandom(assetReturns.usStocks.mean, assetReturns.usStocks.stdDev));
        intlStockReturns.push(generateNormalRandom(assetReturns.intlStocks.mean, assetReturns.intlStocks.stdDev));
        bondReturns.push(generateNormalRandom(assetReturns.bonds.mean, assetReturns.bonds.stdDev));
    }
    
    // Calculate statistics
    const usStocksNegative = usStockReturns.filter(r => r < 0).length;
    const intlStocksNegative = intlStockReturns.filter(r => r < 0).length;
    const bondsNegative = bondReturns.filter(r => r < 0).length;
    
    const usStocksAvg = usStockReturns.reduce((a, b) => a + b, 0) / numSamples;
    const intlStocksAvg = intlStockReturns.reduce((a, b) => a + b, 0) / numSamples;
    const bondsAvg = bondReturns.reduce((a, b) => a + b, 0) / numSamples;
    
    const overallReturn = (usStockAlloc * usStocksAvg) + 
                         (intlStockAlloc * intlStocksAvg) + 
                         (bondAlloc * bondsAvg) + 
                         (cashAlloc * 0.02);
    
    const overallVolatility = Math.sqrt(
        Math.pow(usStockAlloc * assetReturns.usStocks.stdDev, 2) +
        Math.pow(intlStockAlloc * assetReturns.intlStocks.stdDev, 2) +
        Math.pow(bondAlloc * assetReturns.bonds.stdDev, 2)
    );
    
    return {
        usStocks: {
            avgReturn: usStocksAvg,
            negativeYearsPercent: ((usStocksNegative / numSamples) * 100).toFixed(1),
            trendingDown: usStocksNegative > 350 // More than 35% negative years
        },
        intlStocks: {
            avgReturn: intlStocksAvg,
            negativeYearsPercent: ((intlStocksNegative / numSamples) * 100).toFixed(1),
            trendingDown: intlStocksNegative > 350 // More than 35% negative years
        },
        bonds: {
            avgReturn: bondsAvg,
            negativeYearsPercent: ((bondsNegative / numSamples) * 100).toFixed(1),
            trendingDown: bondsNegative > 200 // More than 20% negative years
        },
        overallReturn: overallReturn,
        overallVolatility: overallVolatility
    };
}

/**
 * Generate normal random number (helper function)
 */
function generateNormalRandom(mean, stdDev) {
    const u1 = Math.random();
    const u2 = Math.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return mean + z0 * stdDev;
}

/**
 * Format number as currency
 */
function formatCurrency(value) {
    if (value >= 1000000) {
        return '$' + (value / 1000000).toFixed(2) + 'M';
    } else if (value >= 1000) {
        return '$' + (value / 1000).toFixed(0) + 'K';
    } else {
        return '$' + value.toFixed(0);
    }
}

/**
 * Show loading indicator
 */
function showLoading() {
    document.getElementById('loadingIndicator').classList.remove('hidden');
    document.getElementById('resultsSection').classList.add('hidden');
    document.getElementById('calculateBtn').disabled = true;
    const historicalBtn = document.getElementById('historicalBtn');
    if (historicalBtn) {
        historicalBtn.disabled = true;
    }
}

/**
 * Hide loading indicator
 */
function hideLoading() {
    document.getElementById('loadingIndicator').classList.add('hidden');
    document.getElementById('calculateBtn').disabled = false;
    const historicalBtn = document.getElementById('historicalBtn');
    if (historicalBtn) {
        historicalBtn.disabled = false;
    }
}

/**
 * Show results section
 */
function showResults() {
    document.getElementById('resultsSection').classList.remove('hidden');
    
    // Smooth scroll to results
    document.getElementById('resultsSection').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Made with Bob
