import React, { useState } from 'react';
import { ArrowRight, TrendingUp, BarChart3, PieChart } from 'lucide-react';
import WealthScopeDashboard from './WealthScopeDashboard';
import InsightsBriefing from './InsightsBriefing';

const WealthScopeSurvey = ({ onComplete = () => {} }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [userLevel, setUserLevel] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [totalQuestions, setTotalQuestions] = useState(3);
  const [showInsights, setShowInsights] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);

  const questions = [
    {
      id: 'experience',
      question: 'How long have you been actively investing?',
      options: [
        { value: 'none', label: 'Just getting started / Less than 6 months', points: 0 },
        { value: 'beginner', label: '6 months - 2 years', points: 1 },
        { value: 'intermediate', label: '2 - 5 years', points: 2 },
        { value: 'advanced', label: '5+ years', points: 3 }
      ]
    },
    {
      id: 'familiarity',
      question: 'Which of these investment concepts are you comfortable with?',
      subtitle: 'Select the one that best describes you',
      options: [
        { value: 'basic', label: 'Stocks, bonds, and basic mutual funds', points: 0 },
        { value: 'moderate', label: 'ETFs, dividends, expense ratios, and asset allocation', points: 1 },
        { value: 'advanced', label: 'Options, derivatives, portfolio rebalancing strategies', points: 2 },
        { value: 'expert', label: 'Alpha, beta, Sharpe ratio, and risk-adjusted returns', points: 3 }
      ]
    },
    {
      id: 'analysis',
      question: 'What kind of portfolio insights are you looking for?',
      options: [
        { value: 'simple', label: 'Simple overview - am I making or losing money?', points: 0 },
        { value: 'comparison', label: "How I'm doing compared to the market", points: 1 },
        { value: 'detailed', label: 'Detailed breakdowns of performance by sector and asset class', points: 2 },
        { value: 'technical', label: 'In-depth technical analysis with risk metrics and optimization suggestions', points: 3 }
      ]
    }
  ];

  const followUpQuestions = {
    clarify_intermediate: {
      id: 'trading_frequency',
      question: 'How often do you make changes to your portfolio?',
      options: [
        { value: 'rarely', label: 'Rarely - I mostly buy and hold', points: 0 },
        { value: 'quarterly', label: 'A few times per year', points: 1 },
        { value: 'monthly', label: 'Monthly or more frequently', points: 2 },
        { value: 'weekly', label: 'Weekly - I actively manage my positions', points: 3 }
      ]
    },
    clarify_tools: {
      id: 'tools',
      question: 'Do you use any tools to analyze your investments?',
      options: [
        { value: 'none', label: 'No, just my brokerage account', points: 0 },
        { value: 'basic', label: 'Basic charts and news from my brokerage', points: 1 },
        { value: 'multiple', label: 'Multiple research platforms and financial sites', points: 2 },
        { value: 'advanced', label: 'Advanced tools like Bloomberg Terminal, financial modeling software', points: 3 }
      ]
    }
  };

  const calculateLevel = (allAnswers) => {
    const scores = Object.values(allAnswers);
    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;

    if (avgScore <= 0.8) return 'beginner';
    if (avgScore <= 2) return 'intermediate';
    return 'advanced';
  };

  const determineNextQuestion = () => {
    if (currentQuestion === 2) {
      const scores = Object.values(answers);
      const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
      
      // If score is ambiguous (around intermediate range), ask clarifying questions
      if (avgScore > 1 && avgScore < 2.2 && !answers.trading_frequency) {
        return followUpQuestions.clarify_intermediate;
      }
      if (avgScore > 1.5 && avgScore < 2.5 && !answers.tools && answers.trading_frequency !== undefined) {
        return followUpQuestions.clarify_tools;
      }
    }
    return null;
  };

  const handleAnswer = (questionId, points) => {
    const newAnswers = { ...answers, [questionId]: points };
    setAnswers(newAnswers);
    setQuestionsAnswered(questionsAnswered + 1);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Check if we need follow-up questions
      const scores = Object.values(newAnswers);
      const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
      
      if (avgScore > 1 && avgScore < 2.2 && !newAnswers.trading_frequency) {
        setTotalQuestions(4);
        setCurrentQuestion(questions.length);
      } else if (avgScore > 1.5 && avgScore < 2.5 && !newAnswers.tools && newAnswers.trading_frequency !== undefined) {
        setTotalQuestions(5);
        setCurrentQuestion(questions.length + 1);
      } else {
        const level = calculateLevel(newAnswers);
        setUserLevel(level);
        setShowResults(true);
      }
    }
  };

  const getCurrentQuestion = () => {
    if (currentQuestion < questions.length) {
      return questions[currentQuestion];
    } else if (currentQuestion === questions.length) {
      return followUpQuestions.clarify_intermediate;
    } else if (currentQuestion === questions.length + 1) {
      return followUpQuestions.clarify_tools;
    }
    return questions[0]; // Fallback
  };

  const sampleDashboards = {
    beginner: {
      title: 'Your Portfolio at a Glance',
      description: 'Simple, easy-to-understand insights',
      metrics: [
        { label: 'Your Total Value', value: '$24,850', change: '+$2,850', positive: true },
        { label: 'This Month', value: '+5.2%', subtext: "You're doing great!" },
        { label: 'Compared to Market', value: '+2.1%', subtext: "You're beating the S&P 500!" }
      ],
      explanation: "Your investments have grown by $2,850. That means your money is working for you! You're also performing better than the overall market, which is a good sign."
    },
    intermediate: {
      title: 'Portfolio Performance Overview',
      description: 'Detailed performance metrics and analysis',
      metrics: [
        { label: 'Portfolio Value', value: '$24,850', change: '+13.0% YTD' },
        { label: 'vs. S&P 500', value: '+10.9% YTD', subtext: 'Outperforming by 2.1%' },
        { label: 'Top Sector', value: 'Technology', subtext: '38% of portfolio, +18.2% return' },
        { label: 'Diversification', value: '7 sectors', subtext: 'Well-balanced allocation' }
      ],
      explanation: "Your portfolio shows strong year-to-date performance with solid diversification across sectors. Technology holdings are driving returns, while your balanced allocation helps manage risk."
    },
    advanced: {
      title: 'Advanced Portfolio Analytics',
      description: 'Comprehensive risk-adjusted performance metrics',
      metrics: [
        { label: 'Total Return (YTD)', value: '+13.0%', subtext: 'Alpha: +2.1% | Beta: 1.08' },
        { label: 'Sharpe Ratio', value: '1.42', subtext: 'Strong risk-adjusted returns' },
        { label: 'Max Drawdown', value: '-8.3%', subtext: 'Within tolerance levels' },
        { label: 'Sector Concentration', value: 'Tech: 38%', subtext: 'HHI: 0.18 (moderate concentration)' }
      ],
      explanation: 'Portfolio demonstrates alpha generation with moderate systematic risk (beta 1.08). Sharpe ratio of 1.42 indicates efficient risk-adjusted returns. Sector allocation shows moderate concentration with potential for optimization in defensive sectors.'
    }
  };

  if (showDashboard && userLevel) {
    return <WealthScopeDashboard initialLevel={userLevel} />;
  }

  if (showInsights && userLevel) {
    return (
      <InsightsBriefing 
        userLevel={userLevel} 
        onContinue={() => {
          setShowDashboard(true);
          onComplete(userLevel);
        }} 
      />
    );
  }

  if (showResults) {
    const dashboard = sampleDashboards[userLevel];
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#cae7ed]/30 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#cae7ed]/50 rounded-full mb-4">
                <TrendingUp className="w-8 h-8 text-[#203180]" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to WealthScope!</h1>
              <p className="text-lg text-gray-600">
                We've customized your experience for {' '}
                <span className="font-semibold text-[#6b88fa] capitalize">{userLevel}</span> investors
              </p>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{dashboard.title}</h2>
              <p className="text-gray-600 mb-6">{dashboard.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {dashboard.metrics.map((metric, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-[#6b88fa]/10 to-[#b6c2fc]/20 rounded-lg p-5">
                    <div className="text-sm font-medium text-gray-600 mb-1">{metric.label}</div>
                    <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
                    {metric.change && (
                      <div className={`text-sm font-medium ${metric.positive ? 'text-green-600' : 'text-gray-600'}`}>
                        {metric.change}
                      </div>
                    )}
                    {metric.subtext && (
                      <div className="text-sm text-gray-600 mt-1">{metric.subtext}</div>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-[#6b88fa]/10 border-l-4 border-[#6b88fa] p-4 rounded">
                <p className="text-gray-700">{dashboard.explanation}</p>
              </div>

              <button 
                onClick={() => {
                  setShowInsights(true);
                }}
                className="mt-6 w-full bg-gradient-to-r from-[#203180] to-[#6b88fa] text-white py-3 rounded-lg font-semibold hover:from-[#203180]/90 hover:to-[#6b88fa]/90 transition-all duration-200 active:scale-[0.98] shine-effect glow-effect"
              >
                View Your Personalized Insights
              </button>
            </div>
          </div>

          <div className="text-center text-sm text-gray-600">
            <p>You can always adjust your experience level in Settings</p>
          </div>
        </div>
      </div>
    );
  }

  const question = getCurrentQuestion();
  const isFollowUpQuestion = currentQuestion >= questions.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#cae7ed]/30 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <div className="flex items-center justify-center mb-6">
              <img src="/images/logo.png" alt="WealthScope Logo" className="w-16 h-16 object-contain" />
            </div>
            <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
              Welcome to WealthScope
            </h1>
            <p className="text-center text-gray-600">
              {isFollowUpQuestion ? 'Just a couple more questions to personalize your experience' : "Let's personalize your experience"}
            </p>
          </div>

          {!isFollowUpQuestion && (
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">
                  Question {questionsAnswered + 1} of {questions.length}
                </span>
                <span className="text-sm font-medium text-[#6b88fa]">
                  {Math.round(((questionsAnswered + 1) / questions.length) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-[#203180] to-[#6b88fa] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((questionsAnswered + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>
          )}

          {isFollowUpQuestion && (
            <div className="mb-8 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#6b88fa]/10 text-[#203180] rounded-full text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6b88fa] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6b88fa]"></span>
                </span>
                Bonus Question
              </div>
            </div>
          )}

          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {question.question}
            </h2>
            {question.subtitle && (
              <p className="text-sm text-gray-600 mb-4">{question.subtitle}</p>
            )}
          </div>

          <div className="space-y-3 stagger-children">
            {question.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(question.id, option.points)}
                className="w-full text-left p-4 rounded-lg border-2 border-gray-200 hover:border-[#6b88fa] hover:bg-[#6b88fa]/5 transition-all duration-200 active:scale-[0.98] active:bg-[#6b88fa]/10 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-900 font-medium">{option.label}</span>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#6b88fa] group-hover:translate-x-1 transition-all duration-200" />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="text-center mt-6 text-sm text-gray-600">
          <p>This helps us show you the most relevant insights for your experience level</p>
        </div>
      </div>
    </div>
  );
};

export default WealthScopeSurvey;
