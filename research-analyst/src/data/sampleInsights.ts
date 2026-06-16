import { EarningInsight } from '../types';

export const STATIC_SAMPLE_INSIGHTS: EarningInsight[] = [
  {
    companyId: 'aapl',
    companyName: 'Apple Inc.',
    ticker: 'AAPL',
    period: 'Q2 2026',
    executiveSummary: 'Apple posted record-breaking services revenues offsetting minor headwinds in hardware replacement cycles. Total revenue grew to $97.2 billion, up 5.4% Year-over-Year, fueled primarily by the robust integration of proprietary onboard AI (Apple Intelligence) premium configurations.',
    financialMetrics: [
      {
        label: 'Total Net Sales',
        value: '$97.2 Billion',
        trend: 'up',
        change: '+5.4%',
        description: 'Driven by massive Apple Intelligence user conversions and unprecedented Services subscriptions growth.'
      },
      {
        label: 'Services Revenue',
        value: '$25.4 Billion',
        trend: 'up',
        change: '+24.5%',
        description: 'Reached all-time gross margin high of 46.8% due to high-margin digital cloud operations.'
      },
      {
        label: 'Diluted EPS',
        value: '$1.65',
        trend: 'up',
        change: '+8.5%',
        description: 'Exceeded institutional consensus estimates by $0.09 due to active capital buyback actions.'
      }
    ],
    segments: [
      {
        name: 'Services & Cloud App Store',
        revenue: '$25.4 Billion',
        growth: '+24.5%'
      },
      {
        name: 'iPhone Hardware sales',
        revenue: '$48.3 Billion',
        growth: '-1.2%'
      },
      {
        name: 'iPad Pro OLED line',
        revenue: '$6.1 Billion',
        growth: '+15.6%'
      }
    ],
    keyHighlights: [
      'Active global installed device base surpassed an unprecedented 2.6 billion active units.',
      'Board of Directors authorized an additional $110 billion in stock buyback programs.',
      'Record-high consolidated gross margins hitting 46.8% driven by high-margin software suite.'
    ],
    keyRisks: [
      'Regulatory compliance actions under European Digital Markets Act causing payment friction.',
      'Elongated smartphone hardware replacement cycles in major metropolitan Asian corridors.',
      'Intensifying competition from domestic handset manufacturers in greater China.'
    ],
    outlook: 'For Q3 2026, Apple expects mid-single-digit overall revenue growth. Services momentum remains elevated, with continuous investments in deep neural accelerators.',
    analystTakeaway: 'Apple remains an exceptional defensive core holding for long-term equity allocations due to massive capital compounders, software product stickiness, and proprietary TPU ecosystem dominance.',
    transcriptAnalysis: '',
    sentimentScore: 82
  },
  {
    companyId: 'googl',
    companyName: 'Alphabet Inc.',
    ticker: 'GOOGL',
    period: 'Q1 2026',
    executiveSummary: 'Alphabet delivered a stellar performance with revenues reaching $88.5 billion, up 15.4% YoY. High-density Gemini models and Custom TPU infrastructure significantly reduced server search deduction costs by 45%, while enterprise cloud sales skyrocketed by over 31%.',
    financialMetrics: [
      {
        label: 'Consolidated Revenue',
        value: '$88.5 Billion',
        trend: 'up',
        change: '+15.4%',
        description: 'Fueled by outstanding Google Cloud growth and Search Generative Experience conversions.'
      },
      {
        label: 'Google Cloud Sales',
        value: '$11.8 Billion',
        trend: 'up',
        change: '+31.1%',
        description: 'Operating income crossed $1.45 billion, proving massive institutional scalability.'
      },
      {
        label: 'Operating Margin %',
        value: '33.2%',
        trend: 'up',
        change: '+3.7%',
        description: 'Expanded from 29.5% in prior year due to rigorous corporate restructuring and hardware efficiencies.'
      }
    ],
    segments: [
      {
        name: 'Google Cloud Platform',
        revenue: '$11.8 Billion',
        growth: '+31.1%'
      },
      {
        name: 'YouTube Streaming Ads',
        revenue: '$9.2 Billion',
        growth: '+19.5%'
      },
      {
        name: 'Google Search & Other',
        revenue: '$52.1 Billion',
        growth: '+11.2%'
      }
    ],
    keyHighlights: [
      'Gemini model API usage grew ten-fold among Fortune 500 enterprises, driving enterprise cloud migration.',
      'Waymo commercial rides scaled past 150,000 paid weekly passenger trips in California and Texas.',
      'Consolidated Free Cash Flow logged at a record $21.4 billion for the single quarter.'
    ],
    keyRisks: [
      'Excessive CapEx requirements on GPU clusters and server land leases, hitting $13.2 billion.',
      'Ongoing regulatory litigation with US Department of Justice concerning search distribution agreements.',
      'Transition friction on traditional advertising conversion rates due to SGE answer formatting.'
    ],
    outlook: 'Alphabet projects continued structural margin improvements and consistent focus on hardware accelerated algorithms throughout 2026. Custom TPU v6 scaling remains on course.',
    analystTakeaway: 'Alphabet showcases extreme structural power. Its lead in sovereign cloud solutions and Waymo autonomy provides an asymmetric bullish pathway that offsets traditional regulatory headwinds.',
    transcriptAnalysis: '',
    sentimentScore: 89
  }
];
