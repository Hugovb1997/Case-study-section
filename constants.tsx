
import { CaseStudy } from './types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'fullenrich',
    clientName: 'FULL ENRICH',
    logo: 'https://cdn.worldvectorlogo.com/logos/framer-1.svg',
    category: 'SaaS SCALE',
    title: 'FullEnrich',
    before: 'Legacy systems and fragmented data leads were resulting in 2.1% meeting rates despite heavy manual effort.',
    after: 'Deployed an automated technical infrastructure that lifted reply rates by 91% and scaled monthly opportunities to 100+.',
    heroMetric: '91%',
    heroMetricLabel: 'Efficiency Lift',
    heroDescription: "Orchestrating the technical layer of FullEnrich's outbound engine.",
    founder: {
      name: 'Benjamin Douablin',
      role: 'FOUNDER & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=600&auto=format&fit=crop'
    },
    metrics: [
      { label: 'Reply Rate', value: '2.1%' },
      { label: 'Capital Raised', value: '$2.0M' },
      { label: 'Meetings Booked', value: '102' }
    ]
  },
  {
    id: 'stackintegrated',
    clientName: 'STACK INFRA',
    logo: 'https://cdn.worldvectorlogo.com/logos/stack-overflow.svg',
    category: 'INFRASTRUCTURE',
    title: 'StackIntegrated',
    before: 'Zero outbound signal. Relying purely on founder-led network and manual referrals for growth.',
    after: 'Engineered a multi-channel prospecting system achieving $50k MRR in just 2 quarters from zero base.',
    heroMetric: '$50K',
    heroMetricLabel: 'Net New MRR',
    heroDescription: "Building the foundation for infrastructure-as-a-service sales.",
    founder: {
      name: 'Miko Garrido',
      role: 'CO-FOUNDER',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&h=600&auto=format&fit=crop'
    },
    metrics: [
      { label: 'Total Revenue', value: '$300k' },
      { label: 'Meeting Conversion', value: '4.8%' },
      { label: 'Deal Velocity', value: 'x2.5' }
    ]
  },
  {
    id: 'prosperly',
    clientName: 'PROSPERLY',
    logo: 'https://cdn.worldvectorlogo.com/logos/p-6.svg',
    category: 'FINTECH GROWTH',
    title: 'Prosperly',
    before: 'Manual outreach cycles were burning 20+ hours of the executive team\'s time weekly.',
    after: 'Implemented an autonomous data pipeline generating $1.3M in qualified pipeline on autopilot.',
    heroMetric: '$1.3M',
    heroMetricLabel: 'Pipeline Value',
    heroDescription: "Scaling Fintech acquisition through algorithmic lead scoring.",
    founder: {
      name: 'Peter Guba',
      role: 'FOUNDER',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&h=600&auto=format&fit=crop'
    },
    metrics: [
      { label: 'Pipeline Authored', value: '$1.3M' },
      { label: 'Prospects Reached', value: '122k' },
      { label: 'Proposal Value', value: '$220k' }
    ]
  }
];
