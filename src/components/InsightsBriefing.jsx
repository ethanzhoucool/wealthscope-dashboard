import React, { useState } from 'react';
import { 
  TrendingUp, 
  Globe, 
  Lightbulb, 
  ArrowRight, 
  PieChart, 
  AlertTriangle, 
  Target,
  Zap,
  Shield,
  BarChart3,
  DollarSign,
  Activity
} from 'lucide-react';

// Flip Card Component
const FlipCard = ({ icon, title, description, bgColor, iconBg, iconColor, gradientColor }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="h-56 perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div 
        className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* Front of card */}
        <div 
          className={`absolute inset-0 ${bgColor} rounded-2xl p-6 border border-gray-100 flex flex-col items-center justify-center text-center backface-hidden`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className={`${iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-4`}>
            <span className={iconColor}>{icon}</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-xs text-gray-400 mt-2">Hover to learn more</p>
        </div>

        {/* Back of card */}
        <div 
          className={`absolute inset-0 bg-gradient-to-br ${gradientColor} rounded-2xl p-6 flex flex-col justify-center text-white backface-hidden`}
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <h3 className="text-lg font-bold mb-3">{title}</h3>
          <p className="text-sm leading-relaxed text-white/90">{description}</p>
        </div>
      </div>
    </div>
  );
};

// Flip Card for Global Trends (slightly different styling)
const TrendFlipCard = ({ icon, title, description, tag, tagColor }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="h-56 perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div 
        className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* Front of card */}
        <div 
          className="absolute inset-0 bg-white rounded-2xl p-6 border border-gray-200 flex flex-col items-center justify-center text-center backface-hidden hover:border-[#6b88fa]/30"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <span className={`text-xs px-2 py-1 rounded-full ${tagColor} mb-3`}>
            {tag}
          </span>
          <div className="p-3 bg-gray-100 rounded-xl mb-4">
            <span className="text-gray-600">{icon}</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-xs text-gray-400 mt-2">Hover to learn more</p>
        </div>

        {/* Back of card */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-[#203180] to-[#6b88fa] rounded-2xl p-6 flex flex-col justify-center text-white backface-hidden"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <span className={`text-xs px-2 py-1 rounded-full bg-white/20 text-white self-start mb-3`}>
            {tag}
          </span>
          <h3 className="text-lg font-bold mb-3">{title}</h3>
          <p className="text-sm leading-relaxed text-white/90">{description}</p>
        </div>
      </div>
    </div>
  );
};

const InsightsBriefing = ({ userLevel, onContinue }) => {
  // Portfolio insights based on skill level
  const portfolioInsights = {
    beginner: [
      {
        icon: <TrendingUp className="w-6 h-6" />,
        title: "You're Making Money! 🎉",
        description: "Your portfolio is up 13% this year. That means for every $100 you invested, you now have $113. Keep it up!",
        color: "from-green-500 to-emerald-600",
        bgColor: "bg-green-50",
        iconBg: "bg-green-100",
        iconColor: "text-green-600"
      },
      {
        icon: <PieChart className="w-6 h-6" />,
        title: "Most Eggs in One Basket",
        description: "55% of your money is in tech stocks. That's like betting mostly on one team—exciting when they win, risky if they don't.",
        color: "from-amber-500 to-orange-600",
        bgColor: "bg-amber-50",
        iconBg: "bg-amber-100",
        iconColor: "text-amber-600"
      },
      {
        icon: <Target className="w-6 h-6" />,
        title: "Beating the Pros",
        description: "You're outperforming the S&P 500 by 2.1%. That's better than most professional fund managers this year!",
        color: "from-[#203180] to-[#6b88fa]",
        bgColor: "bg-[#6b88fa]/10",
        iconBg: "bg-[#6b88fa]/20",
        iconColor: "text-[#203180]"
      }
    ],
    intermediate: [
      {
        icon: <Activity className="w-6 h-6" />,
        title: "Alpha Generation: +2.1%",
        description: "Your portfolio is generating positive alpha, indicating returns beyond what market exposure alone would provide. Your stock selection is adding value.",
        color: "from-green-500 to-emerald-600",
        bgColor: "bg-green-50",
        iconBg: "bg-green-100",
        iconColor: "text-green-600"
      },
      {
        icon: <PieChart className="w-6 h-6" />,
        title: "Sector Concentration Risk",
        description: "Technology allocation at 55.1% exceeds recommended diversification thresholds (typically 30-40%). Consider rebalancing to reduce single-sector exposure.",
        color: "from-amber-500 to-orange-600",
        bgColor: "bg-amber-50",
        iconBg: "bg-amber-100",
        iconColor: "text-amber-600"
      },
      {
        icon: <BarChart3 className="w-6 h-6" />,
        title: "Strong Monthly Momentum",
        description: "5.2% monthly return significantly outpaces historical averages (~0.8%/month for S&P 500). Monitor for mean reversion opportunities.",
        color: "from-[#203180] to-[#6b88fa]",
        bgColor: "bg-[#6b88fa]/10",
        iconBg: "bg-[#6b88fa]/20",
        iconColor: "text-[#203180]"
      }
    ],
    advanced: [
      {
        icon: <Activity className="w-6 h-6" />,
        title: "Risk-Adjusted Efficiency: Sharpe 1.42",
        description: "Portfolio Sharpe ratio of 1.42 indicates strong risk-adjusted returns (>1.0 considered good). Current beta of 1.08 suggests slight market amplification with positive alpha extraction.",
        color: "from-green-500 to-emerald-600",
        bgColor: "bg-green-50",
        iconBg: "bg-green-100",
        iconColor: "text-green-600"
      },
      {
        icon: <AlertTriangle className="w-6 h-6" />,
        title: "HHI Concentration: 0.38",
        description: "Herfindahl-Hirschman Index indicates high portfolio concentration. Tech exposure (55.1%) creates significant idiosyncratic risk. Consider defensive sector allocation for tail risk hedging.",
        color: "from-amber-500 to-orange-600",
        bgColor: "bg-amber-50",
        iconBg: "bg-amber-100",
        iconColor: "text-amber-600"
      },
      {
        icon: <Shield className="w-6 h-6" />,
        title: "Drawdown Tolerance: -8.3%",
        description: "Maximum drawdown within acceptable parameters. Current VaR (95%) estimated at -4.2% monthly. Consider protective puts on concentrated positions during elevated VIX periods.",
        color: "from-[#203180] to-[#6b88fa]",
        bgColor: "bg-[#6b88fa]/10",
        iconBg: "bg-[#6b88fa]/20",
        iconColor: "text-[#203180]"
      }
    ]
  };

  // Global trends based on skill level
  const globalTrends = {
    beginner: [
      {
        icon: <DollarSign className="w-6 h-6" />,
        title: "Interest Rates Are High",
        description: "The Federal Reserve has raised rates, meaning savings accounts pay more but loans cost more. This often slows down the economy and can affect stock prices.",
        tag: "What it means for you",
        tagColor: "bg-blue-100 text-blue-700"
      },
      {
        icon: <Globe className="w-6 h-6" />,
        title: "AI is Changing Everything",
        description: "Companies using artificial intelligence (like your Apple and Microsoft stocks) are seeing big growth. This tech wave is why your portfolio is doing well.",
        tag: "Why your stocks are up",
        tagColor: "bg-purple-100 text-purple-700"
      },
      {
        icon: <Zap className="w-6 h-6" />,
        title: "Inflation is Cooling Down",
        description: "Prices aren't rising as fast anymore. This is good news! When inflation is lower, your money keeps its value better and stocks tend to perform well.",
        tag: "Good news",
        tagColor: "bg-green-100 text-green-700"
      }
    ],
    intermediate: [
      {
        icon: <DollarSign className="w-6 h-6" />,
        title: "Fed Pivot Expectations",
        description: "Markets are pricing in 2-3 rate cuts in 2026. Lower rates historically benefit growth stocks—your tech-heavy portfolio could see tailwinds if cuts materialize.",
        tag: "Rate sensitivity",
        tagColor: "bg-blue-100 text-blue-700"
      },
      {
        icon: <Globe className="w-6 h-6" />,
        title: "AI Capex Cycle Continues",
        description: "Enterprise AI spending projected to grow 35% YoY. MSFT and AAPL positioned well for this trend. Consider monitoring cloud infrastructure exposure.",
        tag: "Sector tailwind",
        tagColor: "bg-purple-100 text-purple-700"
      },
      {
        icon: <Activity className="w-6 h-6" />,
        title: "Earnings Growth Divergence",
        description: "Magnificent 7 earnings growth (+25%) outpacing broader market (+8%). This justifies premium valuations but creates concentration risk if momentum reverses.",
        tag: "Valuation watch",
        tagColor: "bg-amber-100 text-amber-700"
      }
    ],
    advanced: [
      {
        icon: <DollarSign className="w-6 h-6" />,
        title: "Yield Curve Normalization",
        description: "2s10s spread moving positive after prolonged inversion. Historical precedent suggests 12-18 month lag before economic impact. Position for potential late-cycle dynamics.",
        tag: "Macro signal",
        tagColor: "bg-blue-100 text-blue-700"
      },
      {
        icon: <Activity className="w-6 h-6" />,
        title: "Volatility Regime Shift",
        description: "VIX term structure in contango with 3M-1M spread at 2.1pts. Consider systematic vol-selling strategies or protective collar structures for concentrated positions.",
        tag: "Vol dynamics",
        tagColor: "bg-purple-100 text-purple-700"
      },
      {
        icon: <Globe className="w-6 h-6" />,
        title: "Factor Rotation Signals",
        description: "Momentum factor showing mean reversion signals (12M Z-score: +2.1). Quality factor outperforming. Consider factor tilt toward low-vol/quality as cycle matures.",
        tag: "Quant insights",
        tagColor: "bg-amber-100 text-amber-700"
      }
    ]
  };

  const insights = portfolioInsights[userLevel] || portfolioInsights.beginner;
  const trends = globalTrends[userLevel] || globalTrends.beginner;

  const levelLabels = {
    beginner: 'Beginner',
    intermediate: 'Intermediate', 
    advanced: 'Advanced'
  };

  const levelDescriptions = {
    beginner: "Here's what you need to know about your investments, explained simply.",
    intermediate: "Key metrics and market context for your portfolio decisions.",
    advanced: "Quantitative insights and macro factors for portfolio optimization."
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-[#cae7ed]/20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#203180] to-[#6b88fa] text-white">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex items-center gap-2 mb-4">
            <img src="/images/logo.png" alt="WealthScope" className="w-8 h-8 object-contain" />
            <span className="text-white/70 text-sm">WealthScope</span>
            <span className="text-white/50 mx-2">·</span>
            <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">{levelLabels[userLevel]} View</span>
          </div>
          <h1 className="text-4xl font-bold mb-3">Your Daily Briefing</h1>
          <p className="text-white/80 text-lg max-w-2xl">
            {levelDescriptions[userLevel]}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Portfolio Insights Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#203180] rounded-lg">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Your Portfolio Insights</h2>
              <p className="text-gray-500 text-sm">3 key takeaways about your investments</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger-children">
            {insights.map((insight, idx) => (
              <FlipCard 
                key={idx}
                icon={insight.icon}
                title={insight.title}
                description={insight.description}
                bgColor={insight.bgColor}
                iconBg={insight.iconBg}
                iconColor={insight.iconColor}
                gradientColor={insight.color}
              />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="relative my-12">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-4 text-sm text-gray-500">What's happening in the markets</span>
          </div>
        </div>

        {/* Global Trends Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#6b88fa] rounded-lg">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Global Market Trends</h2>
              <p className="text-gray-500 text-sm">3 external factors affecting your portfolio</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger-children">
            {trends.map((trend, idx) => (
              <TrendFlipCard 
                key={idx}
                icon={trend.icon}
                title={trend.title}
                description={trend.description}
                tag={trend.tag}
                tagColor={trend.tagColor}
              />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-[#203180] to-[#6b88fa] rounded-2xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Ready to dive deeper?</h3>
              <p className="text-white/80">
                Explore your full portfolio dashboard with detailed analytics and actionable recommendations.
              </p>
            </div>
            <button
              onClick={onContinue}
              className="flex items-center gap-3 bg-white text-[#203180] px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap active:scale-[0.97] group"
            >
              View Full Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </div>

        {/* Footer hint */}
        <p className="text-center text-gray-400 text-sm mt-8">
          This briefing updates daily based on your portfolio and market conditions
        </p>
      </div>
    </div>
  );
};

export default InsightsBriefing;
