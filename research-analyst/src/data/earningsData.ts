import { Company } from '../types';

export const POPULAR_COMPANIES: Company[] = [
  {
    id: 'aapl',
    name: 'Apple Inc.',
    ticker: 'AAPL',
    industry: 'Consumer Electronics & Software',
    description: 'Global designer and manufacturer of smartphones, personal computers, tablets, wearables, and distributor of software services.',
    hasPreloadedReport: true,
  },
  {
    id: 'googl',
    name: 'Alphabet Inc.',
    ticker: 'GOOGL',
    industry: 'Interactive Media & Internet Services',
    description: 'Leading provider of online search, advertising, cloud computing, mapping, hardware, and innovative technological ventures (Other Bets).',
    hasPreloadedReport: true,
  },
  {
    id: 'msft',
    name: 'Microsoft Corporation',
    ticker: 'MSFT',
    industry: 'Systems & Application Software',
    description: 'Major technology developer of operating systems, productivity suites, cloud computing solutions (Azure), gaming, and enterprise services.',
    hasPreloadedReport: true,
  },
  {
    id: 'nvda',
    name: 'NVIDIA Corporation',
    ticker: 'NVDA',
    industry: 'Semiconductors',
    description: 'Pioneer of GPU-accelerated computing, AI hardware complexes, deep learning processors, advanced graphics, and autonomous vehicle solutions.',
    hasPreloadedReport: true,
  },
  {
    id: 'tsla',
    name: 'Tesla, Inc.',
    ticker: 'TSLA',
    industry: 'Electric Vehicles & Clean Energy',
    description: 'Manufacturer of fully electric light vehicles, residential and commercial battery storage complexes, solar generation setups, and AI-enabled autopilot platforms.',
    hasPreloadedReport: true,
  },
];

export const PRELOADED_TRANSCRIPTS: Record<string, string> = {
  aapl: `
UNIFIED EARNINGS TRANSCRIPT & Q2 REPORT
APPLE INC. (NASDAQ: AAPL)
FISCAL SECOND QUARTER 2026 EARNINGS CALL

FINANCIAL METRICS DEMONSTRATED:
- Total Revenue: $97.2 billion, up 5.4% YoY.
- Products Revenue: $71.8 billion, flat YoY.
- Services Revenue: $25.4 billion, up 24.5% YoY (Representing 26.1% of total sales).
- Gross Margin Percentage: 46.8% (All-time high due to services mix).
- Diluted EPS: $1.65, up 8.5% YoY.
- Cash & Marketable Securities: $155.4 billion.
- Dividend declared: $0.26 per share.

SEGMENT BREAKDOWN:
1. iPhone Segment sales generated $48.3 billion, down 1.2% YoY, primarily reflecting softer dynamic replacement cycles in mature Western Europe and mainland China.
2. Mac Segment achieved $7.9 billion, up 8.2% YoY, heavily driven by early commercial and academic adoptions of the new M5-powered devices featuring Apple Intelligence.
3. iPad Segment pulled in $6.1 billion, up 15.6% YoY, benefiting from the refresh cycle of high-end iPad Pro models equipped with tandem-OLED displays.
4. Wearables, Home, and Accessories segment logged $9.5 billion, down 4% YoY, indicating high household penetration metrics.
5. Services Segment (App Store, iCloud, Apple Pay, Apple Music, Apple TV+, and iCloud Private Cloud Compute subscriptions) recorded $25.4 billion, reflecting unprecedented growth. Paid subscriptions reached 1.15 billion active digital accounts.

EXECUTIVE SUMMARY & OPERATIONAL DISCUSSION:
CEO Tim Cook noted Apple's active installed device base exceeded 2.6 billion active devices globally. The cornerstone of the call was the large-scale integration of "Apple Intelligence" across the consumer enterprise stack, driving robust upgrades in hardware and premium enterprise private server subscriptions. Cook emphasized deep investments in localized language models and custom internal silicon chips.
CFO Luca Maestri discussed Apple's aggressive share buyback plan, authorizing an additional $110 billion in common stock repurchases. OpEx grew 4.5% inline with expected infrastructure costs for proprietary AI data centers. Gross margins benefited significantly from Services expansion, offsetting standard manufacturing costs for hardware.

OUTLOOK & GOING FORWARD GUIDANCE:
For Q3 2026, Apple expects total revenue to grow in the mid-single digits. Gross margin is modeled between 46.0% and 47.0%. Services segment is expected to continue double-digit progression. However, adverse FX headwinds are modeled to impact total revenue by roughly 120 basis points. Supply chain logistics are completely smoothed out.
`,
  googl: `
UNIFIED EARNINGS TRANSCRIPT & Q1 REPORT
ALPHABET INC. (NASDAQ: GOOGL)
FISCAL FIRST QUARTER 2026 EARNINGS CALL

FINANCIAL METRICS DEMONSTRATED:
- Total revenue parsed at $88.5 billion, up 15.4% YoY.
- Google Search & Other: $52.1 billion, up 11.2% YoY.
- YouTube Ads: $9.2 billion, up 19.5% YoY.
- Google Cloud: $11.8 billion, up 31.1% YoY (Operating income crossed $1.45 billion).
- Other Bets: $380 million, operating loss narrowed to $610 million.
- Operating Margin: 33.2% (Up from 29.5% in prior year).
- Diluted EPS: $2.10, outperforming consensus estimates by $0.21.
- Free Cash Flow logged: $21.4 billion.

SEGMENT REVENUE DETAILS:
1. Search & Services: Strong resilient performance, benefiting from "Search Generative Experience" (SGE) monetization and advanced AI-overview commercial conversions.
2. YouTube Ads: Accelerated performance, led by YouTube Shorts monetized views, higher CPM rates, and connected TV (CTV) premium subscription packages.
3. Google Cloud: Skyrocketed to $11.8B. Enterprise cloud migration remains heavily weighted towards vertex AI integrations, with Gemini model API usage growing ten-fold among Fortune 500 enterprises.
4. Other Bets: Waymo automated commercial rides have scaled past 150,000 paid weekly passenger trips in California and Texas, signaling steady pathway toward long-term monetization.

EXECUTIVE SUMMARY & OPERATIONAL HIGHLIGHTS:
CEO Sundar Pichai delivered strong commentary on Alphabet's structural efficiency and product innovation. The rollout of Gemini 3.5 series into standard consumer queries has lowered overall inference costs by 45% via custom TPU v6 architecture. Pichai noted that Search volumes have grown post-AI rollout, disproving competitive concerns.
CFO Ruth Porat addressed capex investments, pointing out that capital expenditure hit $13.2 billion in Q1, primarily focused on scaling high-density servers, GPU clusters, and custom TPUs. She indicated Alphabet plans to maintain high capital asset commitments to lead in AI capabilities, while maintaining operational expense disciplines elsewhere.

GUIDANCE & STRATEGIC OUTLOOK:
Alphabet declined to give hard numerical guidance but projected continued structural margin improvements throughout 2026. CapEx will continue to be elevated but balanced with strong cloud growth. Waymo operations are looking to launch in additional US metropolitan corridors.
`,
  msft: `
UNIFIED EARNINGS TRANSCRIPT & Q3 REPORT
MICROSOFT CORPORATION (NASDAQ: MSFT)
FISCAL THIRD QUARTER 2026 EARNINGS CALL

FINANCIAL METRICS DEMONSTRATED:
- Revenue parsed: $69.4 billion, up 13.8% YoY.
- Productivity and Business Processes: $22.1 billion (Up 11.5% YoY).
- Intelligent Cloud: $29.8 billion (Up 19.2% YoY).
- More Personal Computing: $17.5 billion (Up 7.4% YoY).
- Azure and other cloud services growth: 33% YoY (With 11% contribution from active AI capacity workloads).
- Operating income: $28.5 billion (Operating margin of 41.1%).
- Diluted EPS reported at $3.15, up 16.7% YoY.
- Capital Expenditures: $14.9 billion (Predominantly graphics infrastructure and leased sites).

SEGMENT PERFORMANCE:
1. Productive Cloud Suite (Office 365 Enterprise): Revenue grew 13%, driven by higher ARPU (Average Revenue Per User) due to Microsoft 365 Copilot add-ons priced at $30/user/month. Commercial bookings grew 15%.
2. Intelligent Cloud (Azure, SQL Server, Windows Server): Azure grew 33%. AI resource capacity constraint was noted on the call, with demand currently exceeding available GPU server supply worldwide.
3. Personal Computing (Windows, Xbox, Surface): Xbox content and services revenue grew 31% YoY (sustained integration of Activision Blizzard franchises). Surface PC hardware registered modest 2% growth as business refresh models picked up speed.

EXECUTIVE STRATEGY DIALOGUE:
CEO Satya Nadella outlined that the "Copilot stack" is now embedded across all major developer and business environments. Over 70% of Fortune 100 individuals are using active Copilot implementations. Nadella highlighted Azure Arc momentum and security stack advancements.
CFO Amy Hood discussed high capital deployment, projecting capital expenditure to increase in Q4 2026 to support deep enterprise AI demands. Commercial deferred revenue was reported at $45.2 billion. Cloud margins remained healthy at 71%, despite ongoing initial depreciation drag from dense AI datacenters.

OUTLOOK & FORWARD GUIDANCE:
For Q4 2026, Microsoft guides to consolidated revenues of $71.0 to $72.0 billion. Azure growth is guided to remain robust between 31% and 32% constant currency. Intellectual property licensing will see incremental gains. Operating margins are guided to remain flat to slightly up for the full fiscal year.
`,
  nvda: `
UNIFIED EARNINGS TRANSCRIPT & Q4 REPORT
NVIDIA CORPORATION (NASDAQ: NVDA)
FISCAL FOURTH QUARTER 2025 EARNINGS CALL

FINANCIAL METRICS DEMONSTRATED:
- Record Revenue: $33.4 billion, up 211% YoY.
- Data Center revenue: $28.6 billion, up 255% YoY (Now representing 85.6% of entire corporate inventory).
- Gaming segment: $2.9 billion, up 55% YoY.
- Professional Visualization: $490 million, down 3% YoY.
- Automotive and Robotics: $410 million, up 37% YoY.
- Gross Margin %: 76.5% (Exceptional pricing power on H200 and Blackwell architectures).
- Diluted EPS: $5.12, up 486% YoY.
- Net Income: $16.8 billion.

KEY CUSTOMER & PRODUCT HIGHLIGHTS:
1. Data Center: Massive shipments of Blackwell GB200 systems commenced, with hyperscalers (Azure, AWS, Google Google Cloud, Meta) taking up the entire available inventory for the next four quarters. Sovereign AI architectures (national setups) added $4.2B in sales.
2. Co-packaged Optics and Networking: Quantum-2 InfiniBand and Spectrum-X Ethernet networks generated over $3.5B in sales, indicating NVIDIA is capturing the entire system fabric market, not just microprocessors.
3. Software & Services (NVIDIA AI Enterprise): Multi-billion dollar annual run-rate reached for enterprise subscription software licensing.

EXECUTIVE ROUNDTABLE & DISCUSSIONS:
CEO Jensen Huang stated that we are at the beginning of a multi-trillion dollar industrial transition from traditional general computing to accelerated computing and generative AI factories. Huang insisted Blackwell is seeing demand far outstripping supply.
CFO Colette Kress affirmed operating expenses stood at $3.2 billion, reflecting intense R&D and workforce expansion. She assured the supply chain was highly diversified with multiple packaging partners, though CoWoS-style capacities are still highly tight globally. Free cash flow of $11.5 billion returned to shareholders via buybacks.

OUTLOOK & GUIDANCE:
Guidance for Q1 fiscal 2026 is modeled at $35.0 billion +/- 2%. Gross margins are projected to settle around 76.0% with slight shifts depending on initial Blackwell production yields. Operating expenses are projected to be approximately $3.4 billion.
`,
  tsla: `
UNIFIED EARNINGS TRANSCRIPT & Q1 REPORT
TESLA, INC. (NASDAQ: TSLA)
FIRST QUARTER 2026 EARNINGS CALL

FINANCIAL METRICS DEMONSTRATED:
- Automotive Revenue: $18.9 billion, down 3.5% YoY (Reflecting ongoing global EV competitive dynamics).
- Energy Generation & Storage: $2.8 billion, up 84% YoY (Powerwall and Megapack deliveries reached record 5.2 GWh).
- Services & Other: $2.2 billion, up 15% YoY (Sustained insurance programs and supercharger networks).
- Total Revenue: $23.9 billion, up 1.5% YoY.
- Operating Margin: 7.9% (Impacted by lower vehicle ASPs and Model 3 high-ramp costs in Fremont).
- Non-GAAP Diluted EPS: $0.58, down 12% YoY.
- Capital Expenditures: $2.4 billion.

DELIVERIES & PRODUCTION SUMMARY:
1. Vehicle Deliveries: 422,000 electric vehicles delivered, down 1.8% YoY, but reflecting sequential growth. The Next-Gen $25,000 vehicle platform ramp is underway in Austin and Shanghai, scheduled to launch production in late 2026.
2. Full Self-Driving (FSD) adoption: FSD V12 logged over 1.2 billion miles of automated city street driving.
3. Tesla Energy segment: Unprecedented margins, growing to 23% gross profitability, fast becoming a secondary major growth engine.

OPERATIONAL RECAP & INSIGHTS:
CEO Elon Musk spent the majority of the discussion outlining the upcoming "Tesla Network" autonomous robotaxi fleet integration. Musk argued that valuing Tesla as an automotive firm is incorrect; it should be valued as an autonomy, robotics, and artificial intelligence organization. He emphasized their compute capacity scaling to over 100,000 H100 equivalent clusters.
CFO Vaibhav Taneja noted that cost reductions per vehicle continued, with cost of goods sold dropping to $35,502. He noted that despite price adjustments, automotive margins (excluding regulatory credits of $440M) held steady at 16.2%.

OUTLOOK & FORWARD STRATEGY:
Tesla expects vehicle delivery growth in 2026 to be slightly higher than 2025. Energy storage deployments are guided to grow at least 75% YoY. CapEx is guided to fluctuate between $9B and $10B as AI compute and robotics programs take precedent. Solid stable liquidity of $26.8 billion remains on hand.
`,
};
