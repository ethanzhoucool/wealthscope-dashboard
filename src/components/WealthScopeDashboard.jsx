import React, { useState } from 'react';
import { TrendingUp, DollarSign, BarChart3, Activity, AlertCircle, Target, Award, Calendar, BookOpen, Users, Briefcase, LineChart, Settings, Bell, Search, ChevronRight, Clock, Shield, Zap, Trophy, Eye, Share2, Lightbulb, Calculator, GitCompare, PieChart, Wallet, History, Play, Star, Newspaper, CalendarDays, Layers, Sparkles } from 'lucide-react';
import InsightsBriefing from './InsightsBriefing';

const WealthScopeDashboard = ({ initialLevel = 'beginner', onResetSurvey = () => {} }) => {
  const [userLevel, setUserLevel] = useState(initialLevel);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showInsights, setShowInsights] = useState(false);

  const portfolioData = {
    totalValue: 24850,
    totalGain: 2850,
    percentageGain: 13.0,
    ytdReturn: 13.0,
    monthReturn: 5.2,
    marketReturn: 10.9,
    alpha: 2.1,
    beta: 1.08,
    sharpeRatio: 1.42,
    maxDrawdown: -8.3,
    holdings: [
      { name: 'Apple Inc.', symbol: 'AAPL', value: 8500, allocation: 34.2, return: 22.5, sector: 'Technology' },
      { name: 'Microsoft Corp.', symbol: 'MSFT', value: 5200, allocation: 20.9, return: 15.8, sector: 'Technology' },
      { name: 'Vanguard S&P 500 ETF', symbol: 'VOO', value: 4100, allocation: 16.5, return: 10.9, sector: 'Index Fund' },
      { name: 'Tesla Inc.', symbol: 'TSLA', value: 3200, allocation: 12.9, return: 28.3, sector: 'Automotive' },
      { name: 'Johnson & Johnson', symbol: 'JNJ', value: 2150, allocation: 8.7, return: 5.2, sector: 'Healthcare' },
      { name: 'Procter & Gamble', symbol: 'PG', value: 1700, allocation: 6.8, return: 7.1, sector: 'Consumer Goods' }
    ],
    sectors: [
      { name: 'Technology', allocation: 55.1, return: 18.2 },
      { name: 'Index Fund', allocation: 16.5, return: 10.9 },
      { name: 'Automotive', allocation: 12.9, return: 28.3 },
      { name: 'Healthcare', allocation: 8.7, return: 5.2 },
      { name: 'Consumer Goods', allocation: 6.8, return: 7.1 }
    ]
  };

  const allocationTotal = portfolioData.sectors.reduce((sum, sec) => sum + sec.allocation, 0);
  const cashBuffer = Math.max(0, 100 - allocationTotal);

  const Tooltip = ({ term, children }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [tooltipStyle, setTooltipStyle] = useState({});
    const spanRef = React.useRef(null);

    const tooltips = {
      portfolio: "All of your investments combined together - stocks, bonds, and funds you own",
      ytd: "Year-to-Date: How much your investments have grown since January 1st of this year",
      allocation: "The percentage of your total money that's invested in this particular stock or fund",
      return: "How much money an investment has made (or lost) as a percentage. +10% means it grew by 10%",
      sector: "A category of similar businesses. For example, Apple and Microsoft are both in the Technology sector",
      market: "The overall stock market, usually measured by the S&P 500 (the 500 biggest US companies)",
      diversification: "Spreading your money across different types of investments so you're not putting all your eggs in one basket",
      benchmark: "A standard to compare against, like the S&P 500, to see if you're doing better or worse than average",
      value: "How much your investment is worth in dollars right now",
      gain: "The profit you've made - the difference between what you paid and what it's worth now",
      alpha: "The extra return your portfolio generates compared to the market. Positive alpha means you're beating the market",
      beta: "Measures how much your portfolio moves with the market. Beta of 1.0 = moves exactly with market. Higher = more volatile",
      sharpe: "Risk-adjusted return measure. Higher is better - shows how much return you get per unit of risk taken",
      drawdown: "The largest peak-to-trough decline in your portfolio. Shows worst-case loss scenario you've experienced",
      volatility: "How much your portfolio value fluctuates. Higher volatility means bigger swings up and down",
      correlation: "How two investments move together. High correlation = they move in the same direction",
      rebalancing: "Adjusting your portfolio back to your target allocation by buying/selling holdings"
    };

    const handleMouseEnter = () => {
      setIsHovered(true);
      if (spanRef.current) {
        const rect = spanRef.current.getBoundingClientRect();
        setTooltipStyle({
          position: 'fixed',
          left: `${rect.left + rect.width / 2}px`,
          top: `${rect.top - 10}px`,
          transform: 'translate(-50%, -100%)',
        });
      }
    };

    return (
      <span
        ref={spanRef}
        className="relative inline-block"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsHovered(false)}
      >
        <span
          className={`border-b-2 border-dotted cursor-help transition-colors duration-150 ${
            isHovered ? 'border-[#6b88fa] text-[#203180] bg-[#b6c2fc]/20 rounded-sm px-0.5' : 'border-[#6b88fa]/40'
          }`}
        >
          {children}
        </span>
        {isHovered && (
          <span 
            style={tooltipStyle}
            className="z-[9999] px-3 py-2 bg-gray-900 text-white text-xs rounded-lg shadow-xl w-64 text-center pointer-events-none tooltip-animate"
          >
            {tooltips[term]}
            <span className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900" />
          </span>
        )}
      </span>
    );
  };

  const BeginnerDashboard = () => (
    <div className="space-y-6">
      {/* Main Value Card */}
      <div className="bg-gradient-to-r from-[#203180] to-[#6b88fa] rounded-2xl p-8 text-white shadow-lg">
        <p className="text-white/70 text-sm mb-2">Your <Tooltip term="portfolio">Portfolio</Tooltip> is Worth</p>
        <h2 className="text-5xl font-bold mb-2">${portfolioData.totalValue.toLocaleString()}</h2>
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
            <TrendingUp className="w-4 h-4" />
            <span className="font-medium">+${portfolioData.totalGain.toLocaleString()}</span>
            <span className="text-white/70">all time</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
            <span className="font-medium">+{portfolioData.percentageGain}%</span>
            <span className="text-white/70"><Tooltip term="return">return</Tooltip></span>
          </div>
        </div>
      </div>

      {/* Simple Stats Row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-200 text-center">
          <p className="text-gray-500 text-sm mb-1">This Month</p>
          <p className="text-3xl font-bold text-green-600">+{portfolioData.monthReturn}%</p>
          <p className="text-xs text-gray-400 mt-1">You're doing great! 🎉</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 text-center">
          <p className="text-gray-500 text-sm mb-1">vs <Tooltip term="market">Market</Tooltip></p>
          <p className="text-3xl font-bold text-[#203180]">+{portfolioData.alpha}%</p>
          <p className="text-xs text-gray-400 mt-1">Beating the S&P 500</p>
        </div>
      </div>

      {/* Your Investments - Simplified */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
          <h3 className="font-semibold text-gray-900">Your Investments</h3>
          <p className="text-xs text-gray-500">What you own</p>
        </div>
        <div className="divide-y divide-gray-100">
          {portfolioData.holdings.slice(0, 4).map((holding, idx) => (
            <div key={idx} className="px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6b88fa]/20 to-[#b6c2fc]/30 flex items-center justify-center">
                  <span className="text-[#203180] font-bold text-xs">{holding.symbol.slice(0, 2)}</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{holding.symbol}</p>
                  <p className="text-xs text-gray-500">{holding.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">${holding.value.toLocaleString()}</p>
                <p className={`text-sm ${holding.return > 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {holding.return > 0 ? '↑' : '↓'} {Math.abs(holding.return)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sector Mix - Visual */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900">Where Your Money Is</h3>
            <p className="text-xs text-gray-500">By <Tooltip term="sector">sector</Tooltip> (<Tooltip term="diversification">diversification</Tooltip>)</p>
          </div>
        </div>
        {/* Visual bar */}
        <div className="h-8 rounded-lg overflow-hidden flex mb-4">
          {portfolioData.sectors.map((sector, idx) => {
            const colors = ['#203180', '#6b88fa', '#fac27d', '#cae7ed', '#b6c2fc'];
            return (
              <div 
                key={idx}
                className="h-full transition-all hover:opacity-80"
                style={{ 
                  width: `${sector.allocation}%`, 
                  backgroundColor: colors[idx % colors.length]
                }}
                title={`${sector.name}: ${sector.allocation}%`}
              />
            );
          })}
        </div>
        {/* Legend */}
        <div className="flex flex-wrap gap-3">
          {portfolioData.sectors.slice(0, 4).map((sector, idx) => {
            const colors = ['#203180', '#6b88fa', '#fac27d', '#cae7ed', '#b6c2fc'];
            return (
              <div key={idx} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: colors[idx % colors.length] }}
                />
                <span className="text-sm text-gray-600">{sector.name}</span>
                <span className="text-sm font-medium text-gray-900">{sector.allocation}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Simple Tip */}
      <div className="bg-gradient-to-r from-[#fac27d]/20 to-[#fac27d]/10 rounded-xl p-5 border border-[#fac27d]/30">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Lightbulb className="w-5 h-5 text-[#fac27d]" />
          </div>
          <div>
            <p className="font-semibold text-gray-900">💡 Quick Tip</p>
            <p className="text-sm text-gray-700 mt-1">
              {portfolioData.sectors[0].allocation}% of your money is in {portfolioData.sectors[0].name}. 
              That's a lot in one place! Consider spreading it out more for safety.
            </p>
            <div className="flex gap-2 mt-3">
              <span className="text-xs bg-white px-3 py-1 rounded-full text-gray-600">Less risk</span>
              <span className="text-xs bg-white px-3 py-1 rounded-full text-gray-600">More stable</span>
              <span className="text-xs bg-white px-3 py-1 rounded-full text-gray-600">Peace of mind</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const IntermediateDashboard = () => (
    <div className="space-y-6">
      {/* Hero Stats Row */}
      <div className="bg-gradient-to-r from-[#203180] to-[#6b88fa] rounded-2xl p-6 text-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-white/70 text-sm mb-1"><Tooltip term="portfolio">Portfolio</Tooltip> <Tooltip term="value">Value</Tooltip></p>
            <p className="text-3xl font-bold">${portfolioData.totalValue.toLocaleString()}</p>
            <p className="text-[#cae7ed] text-sm mt-1">↑ ${portfolioData.totalGain.toLocaleString()} all time</p>
          </div>
          <div>
            <p className="text-white/70 text-sm mb-1"><Tooltip term="ytd">YTD</Tooltip> <Tooltip term="return">Return</Tooltip></p>
            <p className="text-3xl font-bold">+{portfolioData.ytdReturn}%</p>
            <p className="text-[#cae7ed] text-sm mt-1">vs <Tooltip term="benchmark">S&P 500</Tooltip>: +{portfolioData.marketReturn}%</p>
          </div>
          <div>
            <p className="text-white/70 text-sm mb-1">Monthly Change</p>
            <p className="text-3xl font-bold">+{portfolioData.monthReturn}%</p>
            <p className="text-[#cae7ed] text-sm mt-1">+$1,292 this month</p>
          </div>
          <div>
            <p className="text-white/70 text-sm mb-1"><Tooltip term="alpha">Alpha</Tooltip> Generated</p>
            <p className="text-3xl font-bold">+{portfolioData.alpha}%</p>
            <p className="text-[#cae7ed] text-sm mt-1">Beating the <Tooltip term="market">market</Tooltip></p>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Holdings - Takes 2 columns */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Your Holdings</h3>
            <span className="text-sm text-gray-500">{portfolioData.holdings.length} positions</span>
          </div>
          <div className="divide-y divide-gray-100">
            {portfolioData.holdings.map((holding, idx) => (
              <div key={idx} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6b88fa]/20 to-[#b6c2fc]/30 flex items-center justify-center">
                      <span className="text-[#203180] font-bold text-sm">{holding.symbol.slice(0, 2)}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{holding.name}</p>
                      <p className="text-sm text-gray-500">{holding.symbol} · {holding.sector}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">${holding.value.toLocaleString()}</p>
                    <p className={`text-sm font-medium ${holding.return > 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {holding.return > 0 ? '↑' : '↓'} {Math.abs(holding.return)}%
                    </p>
                  </div>
                </div>
                {/* Mini allocation bar */}
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#6b88fa] rounded-full"
                      style={{ width: `${(holding.allocation / 40) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 w-12 text-right"><Tooltip term="allocation">{holding.allocation}%</Tooltip></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Sector Breakdown */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4"><Tooltip term="sector">Sector</Tooltip> Breakdown</h3>
            <div className="space-y-3">
              {portfolioData.sectors.map((sector, idx) => {
                const colors = ['#203180', '#6b88fa', '#fac27d', '#cae7ed', '#b6c2fc'];
                return (
                  <div key={idx} className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: colors[idx % colors.length] }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 truncate">{sector.name}</span>
                        <span className="text-sm font-medium text-gray-900 ml-2">{sector.allocation}%</span>
                      </div>
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      sector.return > 15 ? 'bg-green-100 text-green-700' :
                      sector.return > 5 ? 'bg-[#cae7ed]/50 text-[#203180]' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {sector.return > 0 ? '+' : ''}{sector.return}%
                    </span>
                  </div>
                );
              })}
            </div>
            {/* Visual pie representation */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 flex-wrap">
                {portfolioData.sectors.map((sector, idx) => {
                  const colors = ['#203180', '#6b88fa', '#fac27d', '#cae7ed', '#b6c2fc'];
                  return (
                    <div 
                      key={idx}
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${sector.allocation}%`, 
                        backgroundColor: colors[idx % colors.length],
                        minWidth: '8px'
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Performance Metrics</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-gray-50">
                <span className="text-sm text-gray-600">Best Performer</span>
                <span className="text-sm font-medium text-green-600">TSLA +28.3%</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-50">
                <span className="text-sm text-gray-600">Largest Position</span>
                <span className="text-sm font-medium text-gray-900">AAPL 34.2%</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-50">
                <span className="text-sm text-gray-600"><Tooltip term="diversification">Diversification</Tooltip></span>
                <span className="text-sm font-medium text-[#6b88fa]">5 sectors</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-600">Risk Level</span>
                <span className="text-sm font-medium px-2 py-0.5 bg-[#fac27d]/20 text-[#203180] rounded-full">Moderate</span>
              </div>
            </div>
          </div>

          {/* Insight Card */}
          <div className="bg-gradient-to-br from-[#6b88fa]/10 to-[#b6c2fc]/20 rounded-xl p-5 border border-[#6b88fa]/20">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <Lightbulb className="w-4 h-4 text-[#fac27d]" />
              </div>
              <div>
                <p className="font-medium text-gray-900 text-sm"><Tooltip term="portfolio">Portfolio</Tooltip> Insight</p>
                <p className="text-sm text-gray-600 mt-1">
                  Your tech-heavy <Tooltip term="allocation">allocation</Tooltip> is driving strong <Tooltip term="return">returns</Tooltip>. Consider adding bonds or REITs for stability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AdvancedDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <p className="text-xs text-gray-500 mb-1">TOTAL <Tooltip term="return">RETURN</Tooltip> (<Tooltip term="ytd">YTD</Tooltip>)</p>
          <p className="text-2xl font-bold text-[#203180]">+{portfolioData.ytdReturn}%</p>
          <p className="text-xs text-gray-600 mt-1"><Tooltip term="alpha">Alpha</Tooltip>: +{portfolioData.alpha}%</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <p className="text-xs text-gray-500 mb-1"><Tooltip term="beta">BETA</Tooltip></p>
          <p className="text-2xl font-bold text-[#6b88fa]">{portfolioData.beta}</p>
          <p className="text-xs text-gray-600 mt-1">Moderate systematic risk</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <p className="text-xs text-gray-500 mb-1"><Tooltip term="sharpe">SHARPE RATIO</Tooltip></p>
          <p className="text-2xl font-bold text-green-600">{portfolioData.sharpeRatio}</p>
          <p className="text-xs text-gray-600 mt-1">Strong risk-adj. returns</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <p className="text-xs text-gray-500 mb-1"><Tooltip term="drawdown">MAX DRAWDOWN</Tooltip></p>
          <p className="text-2xl font-bold text-[#f25f5c]">{portfolioData.maxDrawdown}%</p>
          <p className="text-xs text-gray-600 mt-1">Within tolerance levels</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <p className="text-xs text-gray-500 mb-1"><Tooltip term="portfolio">PORTFOLIO</Tooltip> <Tooltip term="value">VALUE</Tooltip></p>
          <p className="text-2xl font-bold text-gray-900">${(portfolioData.totalValue / 1000).toFixed(1)}K</p>
          <p className="text-xs text-green-600 mt-1">+{portfolioData.percentageGain}% total</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Position Analytics</h3>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-sm bg-[#6b88fa]/20 text-[#203180] rounded-lg font-medium">By Return</button>
            <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">By Risk</button>
            <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">By Allocation</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-gray-700">Symbol</th>
                <th className="text-right py-3 px-2 font-semibold text-gray-700">Value</th>
                <th className="text-right py-3 px-2 font-semibold text-gray-700">Weight</th>
                <th className="text-right py-3 px-2 font-semibold text-gray-700">Return</th>
                <th className="text-right py-3 px-2 font-semibold text-gray-700">Contribution</th>
                <th className="text-right py-3 px-2 font-semibold text-gray-700">Sector</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {portfolioData.holdings.map((holding, idx) => {
                const contribution = ((holding.allocation / 100) * holding.return).toFixed(2);
                return (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-2">
                      <div>
                        <p className="font-semibold text-gray-900">{holding.symbol}</p>
                        <p className="text-xs text-gray-500">{holding.name}</p>
                      </div>
                    </td>
                    <td className="text-right py-3 px-2 text-gray-900 font-mono">
                      ${holding.value.toLocaleString()}
                    </td>
                    <td className="text-right py-3 px-2 text-gray-600 font-mono">
                      {holding.allocation}%
                    </td>
                    <td className={`text-right py-3 px-2 font-semibold font-mono ${holding.return > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {holding.return > 0 ? '+' : ''}{holding.return}%
                    </td>
                    <td className={`text-right py-3 px-2 font-mono ${parseFloat(contribution) > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {parseFloat(contribution) > 0 ? '+' : ''}{contribution}%
                    </td>
                    <td className="text-right py-3 px-2 text-gray-600 text-xs">
                      {holding.sector}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Sector Concentration Risk</h3>
          <div className="space-y-3">
            {portfolioData.sectors.map((sector, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900">{sector.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-gray-600">{sector.allocation}%</span>
                    <span className={`text-xs font-mono ${sector.return > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {sector.return > 0 ? '+' : ''}{sector.return}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div 
                    className={`h-1.5 rounded-full ${
                      sector.allocation > 40 ? 'bg-[#f25f5c]' : 
                      sector.allocation > 25 ? 'bg-[#fac27d]' : 
                      'bg-[#cae7ed]'
                    }`}
                    style={{ width: `${sector.allocation}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-600">
                HHI: 0.38 (High concentration) • Tech exposure: 55.1% (Above recommended 40% threshold)
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Risk Decomposition</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Systematic Risk (Beta)</span>
                <span className="text-sm font-semibold text-gray-900">{portfolioData.beta}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#203180] h-2 rounded-full" style={{ width: '54%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Idiosyncratic Risk</span>
                <span className="text-sm font-semibold text-gray-900">46%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#b6c2fc] h-2 rounded-full" style={{ width: '46%' }} />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">VOLATILITY</p>
                  <p className="text-lg font-bold text-gray-900">18.3%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">VaR (95%)</p>
                  <p className="text-lg font-bold text-red-600">-$2,847</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#203180] to-[#6b88fa] rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-4">Optimization Recommendations</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-[#fac27d] rounded-full mt-1.5 flex-shrink-0"></div>
            <p>Portfolio demonstrates alpha generation (+{portfolioData.alpha}%) with moderate systematic risk exposure (beta={portfolioData.beta}). Sharpe ratio of {portfolioData.sharpeRatio} indicates efficient risk-adjusted returns relative to risk-free rate.</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-[#fac27d] rounded-full mt-1.5 flex-shrink-0"></div>
            <p>Sector concentration analysis reveals high HHI (0.38) with technology allocation at 55.1%, exceeding optimal diversification thresholds. Consider rebalancing to target 35-40% technology exposure.</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-[#fac27d] rounded-full mt-1.5 flex-shrink-0"></div>
            <p>Risk decomposition shows 54% systematic risk component. Increasing allocation to uncorrelated assets (commodities, international equities) could improve portfolio efficiency along the efficient frontier.</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-[#cae7ed] rounded-full mt-1.5 flex-shrink-0"></div>
            <p>Max drawdown of {portfolioData.maxDrawdown}% remains within acceptable risk parameters. Continue monitoring volatility metrics and correlation matrix for early warning signals.</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Tools & Insights Tab Content
  const ToolsAndInsights = () => (
    <div className="space-y-8">
      {/* Analysis Tools */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Calculator className="w-5 h-5 text-[#6b88fa]" />
          Analysis Tools
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-[#fac27d]/20 rounded-lg">
                <Zap className="w-5 h-5 text-[#fac27d]" />
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#6b88fa]" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Scenario Analysis</h4>
            <p className="text-sm text-gray-600">"What if" calculator - see how market changes would affect your portfolio</p>
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 mb-2">Quick scenario:</p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700">If tech drops 20%:</span>
                <span className="text-sm font-semibold text-[#f25f5c]">-$2,805</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-[#b6c2fc]/20 rounded-lg">
                <GitCompare className="w-5 h-5 text-[#b6c2fc]" />
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#6b88fa]" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Portfolio Comparison</h4>
            <p className="text-sm text-gray-600">Anonymous benchmarking against similar investors</p>
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 mb-2">Your ranking:</p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-green-600">Top 23%</span>
                <span className="text-sm text-gray-500">of similar portfolios</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-[#203180]/10 rounded-lg">
                <PieChart className="w-5 h-5 text-[#203180]" />
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#6b88fa]" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Correlation Matrix</h4>
            <p className="text-sm text-gray-600">See how your different holdings move together</p>
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 mb-2">Highest correlation:</p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700">AAPL ↔ MSFT:</span>
                <span className="text-sm font-semibold text-[#fac27d]">0.87</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Goal Tracking */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-[#6b88fa]" />
          Goal Tracking
        </h3>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#cae7ed]/30 to-[#cae7ed]/50 rounded-lg border border-[#cae7ed]">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#cae7ed] rounded-lg">
                  <Briefcase className="w-6 h-6 text-[#203180]" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Retirement Fund</h4>
                  <p className="text-sm text-gray-600">Target: $500,000 by 2045</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-[#203180]">5.0%</p>
                <p className="text-sm text-gray-500">$24,850 of $500K</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-gradient-to-r from-[#203180] to-[#6b88fa] h-3 rounded-full" style={{ width: '5%' }} />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">On track - ahead by $2,100</span>
              <button className="text-[#6b88fa] font-medium hover:text-[#203180]">+ Add new goal</button>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Assessment */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#6b88fa]" />
          Risk Assessment
        </h3>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-semibold text-gray-900">Your Risk Profile</h4>
              <p className="text-sm text-gray-600">Based on your survey and portfolio</p>
            </div>
            <span className="px-3 py-1 bg-[#fac27d]/30 text-[#203180] rounded-full text-sm font-medium">Moderate-Aggressive</span>
          </div>
          <div className="grid grid-cols-5 gap-2 mb-4">
            {['Conservative', 'Moderate-Cons.', 'Moderate', 'Moderate-Agg.', 'Aggressive'].map((level, idx) => (
              <div key={level} className={`p-3 rounded-lg text-center ${idx === 3 ? 'bg-[#6b88fa] text-white' : 'bg-gray-100 text-gray-600'}`}>
                <p className="text-xs font-medium">{level}</p>
              </div>
            ))}
          </div>
          <button className="w-full py-2 border border-[#6b88fa]/30 text-[#6b88fa] rounded-lg font-medium hover:bg-[#6b88fa]/10 transition-colors">
            Retake Risk Assessment
          </button>
        </div>
      </div>

      {/* Social & Educational */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#6b88fa]" />
          Learn & Connect
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer">
            <div className="p-2 bg-[#203180]/10 rounded-lg w-fit mb-3">
              <BookOpen className="w-5 h-5 text-[#203180]" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Investment Glossary</h4>
            <p className="text-sm text-gray-600">Full learning center with 150+ terms</p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer">
            <div className="p-2 bg-[#cae7ed]/50 rounded-lg w-fit mb-3">
              <Share2 className="w-5 h-5 text-[#203180]" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Share Portfolio</h4>
            <p className="text-sm text-gray-600">Share performance anonymously with friends</p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer">
            <div className="p-2 bg-[#b6c2fc]/30 rounded-lg w-fit mb-3">
              <Users className="w-5 h-5 text-[#6b88fa]" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Community Insights</h4>
            <p className="text-sm text-gray-600">See what similar investors are buying</p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer">
            <div className="p-2 bg-[#fac27d]/30 rounded-lg w-fit mb-3">
              <Trophy className="w-5 h-5 text-[#fac27d]" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Achievements</h4>
            <p className="text-sm text-gray-600">3 badges earned • 2 in progress</p>
          </div>
        </div>
      </div>

      {/* Advanced Features */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#6b88fa]" />
          Advanced Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-[#203180]/10 rounded-lg">
                <Wallet className="w-5 h-5 text-[#203180]" />
              </div>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">1 account</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Multiple Portfolios</h4>
            <p className="text-sm text-gray-600">Track 401k, IRA, taxable accounts separately</p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-[#6b88fa]/20 rounded-lg">
                <History className="w-5 h-5 text-[#6b88fa]" />
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#6b88fa]" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Backtesting</h4>
            <p className="text-sm text-gray-600">See how your portfolio would have performed historically</p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-[#cae7ed]/50 rounded-lg">
                <Play className="w-5 h-5 text-[#203180]" />
              </div>
              <span className="text-xs bg-[#cae7ed]/50 text-[#203180] px-2 py-1 rounded">Active</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Auto-Rebalancing</h4>
            <p className="text-sm text-gray-600">Set rules for automatic portfolio rebalancing</p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-[#fac27d]/30 rounded-lg">
                <Star className="w-5 h-5 text-[#fac27d]" />
              </div>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">12 stocks</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Watchlist</h4>
            <p className="text-sm text-gray-600">Track stocks you're interested in</p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-[#f25f5c]/20 rounded-lg">
                <Newspaper className="w-5 h-5 text-[#f25f5c]" />
              </div>
              <span className="text-xs bg-[#f25f5c]/20 text-[#f25f5c] px-2 py-1 rounded">3 new</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">News Feed</h4>
            <p className="text-sm text-gray-600">Relevant news for your holdings</p>
          </div>

          <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#6b88fa] hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-[#b6c2fc]/30 rounded-lg">
                <CalendarDays className="w-5 h-5 text-[#6b88fa]" />
              </div>
              <span className="text-xs bg-[#b6c2fc]/30 text-[#6b88fa] px-2 py-1 rounded">2 this week</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Earnings Calendar</h4>
            <p className="text-sm text-gray-600">Track when your companies report</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-[#203180] to-[#6b88fa] rounded-2xl p-6 text-white">
        <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-colors text-left">
            <Calculator className="w-6 h-6 mb-2" />
            <p className="font-medium">Run Scenario</p>
          </button>
          <button className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-colors text-left">
            <Target className="w-6 h-6 mb-2" />
            <p className="font-medium">Set New Goal</p>
          </button>
          <button className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-colors text-left">
            <Share2 className="w-6 h-6 mb-2" />
            <p className="font-medium">Share Report</p>
          </button>
          <button className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-colors text-left">
            <BookOpen className="w-6 h-6 mb-2" />
            <p className="font-medium">Learn More</p>
          </button>
        </div>
      </div>
    </div>
  );

  // Show Insights Briefing when requested
  if (showInsights) {
    return (
      <InsightsBriefing 
        userLevel={userLevel} 
        onContinue={() => setShowInsights(false)} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="WealthScope Logo" className="w-8 h-8 object-contain" />
              <h1 className="text-2xl font-bold text-gray-900">WealthScope</h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowInsights(true)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#203180] bg-[#6b88fa]/10 border border-[#6b88fa]/30 rounded-lg hover:bg-[#6b88fa]/20 transition-all duration-200 active:scale-[0.97] glow-effect"
              >
                <Sparkles className="w-4 h-4 hover-bounce" />
                Daily Insights
              </button>
              <button
                onClick={onResetSurvey}
                className="px-3 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all duration-200 active:scale-[0.97]"
              >
                Retake survey
              </button>
              <select 
                value={userLevel}
                onChange={(e) => setUserLevel(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#6b88fa] focus:ring-offset-1 transition-all duration-200 cursor-pointer hover:border-[#6b88fa]"
              >
                <option value="beginner">Beginner View</option>
                <option value="intermediate">Intermediate View</option>
                <option value="advanced">Advanced View</option>
              </select>
            </div>
          </div>
        </div>
        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 border-t border-gray-100 pt-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-all duration-200 active:scale-[0.97] ${
                activeTab === 'dashboard'
                  ? 'bg-[#6b88fa]/10 text-[#203180] border-b-2 border-[#6b88fa]'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <BarChart3 className={`w-4 h-4 transition-transform duration-200 ${activeTab === 'dashboard' ? 'scale-110' : ''}`} />
                Dashboard
              </div>
            </button>
            <button
              onClick={() => setActiveTab('tools')}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-all duration-200 active:scale-[0.97] ${
                activeTab === 'tools'
                  ? 'bg-[#6b88fa]/10 text-[#203180] border-b-2 border-[#6b88fa]'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <Lightbulb className={`w-4 h-4 transition-transform duration-200 ${activeTab === 'tools' ? 'scale-110' : ''}`} />
                Tools & Insights
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'dashboard' && (
          <div className="stagger-children">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {userLevel === 'beginner' && 'Your Portfolio Dashboard'}
                {userLevel === 'intermediate' && 'Portfolio Performance Overview'}
                {userLevel === 'advanced' && 'Advanced Portfolio Analytics'}
              </h2>
              <p className="text-gray-600">
                {userLevel === 'beginner' && 'Track your investments in simple terms - hover over underlined words to learn more!'}
                {userLevel === 'intermediate' && 'Detailed performance metrics and sector analysis'}
                {userLevel === 'advanced' && 'Comprehensive risk-adjusted performance analysis'}
              </p>
            </div>

            {userLevel === 'beginner' && <BeginnerDashboard />}
            {userLevel === 'intermediate' && <IntermediateDashboard />}
            {userLevel === 'advanced' && <AdvancedDashboard />}
          </div>
        )}

        {activeTab === 'tools' && (
          <div className="stagger-children">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Tools & Insights</h2>
              <p className="text-gray-600">Powerful features to analyze, track, and optimize your investments</p>
            </div>
            <ToolsAndInsights />
          </div>
        )}
      </div>
    </div>
  );
};

export default WealthScopeDashboard;