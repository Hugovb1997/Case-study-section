
export interface Metric {
  label: string;
  value: string;
  sublabel?: string;
}

export interface Founder {
  name: string;
  role: string;
  image: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  logo: string;
  title: string;
  category: string;
  before: string;
  after: string;
  heroMetric: string;
  heroMetricLabel: string;
  heroDescription: string;
  founder: Founder;
  metrics: Metric[];
}
