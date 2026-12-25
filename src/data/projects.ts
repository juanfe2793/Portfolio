export type Project = {
  title: string;
  problem: string;
  decision: string;
  impact: string;
  metrics: string[];
  tags: string[];
  link: string;
  duration: string;
  scope: string;
  diagram: { nodes: string[]; label: string };
};

export const projects: Project[] = [
  {
    title: 'Cloud Native API Gateway',
    problem: 'Every service domain solved routing, TLS and service discovery on its own, so operational cost grew with each new domain.',
    decision: 'One Kong-based gateway platform, delivered as a Terraform module that each domain owns and runs, with safe rollout and rollback built in.',
    impact: 'Became the organizational standard for cross-domain connectivity. Onboarding a gateway went from weeks to minutes, on a platform validated at multi-million RPS in stress tests.',
    metrics: ['Multi-million RPS Validated', 'Five-nines Target', 'Minutes to Onboard'],
    tags: ['Kong', 'Terraform', 'AWS'],
    link: '/docs/case-studies/api-gateway',
    duration: '2025 – Present',
    scope: 'Org-wide standard across service domains',
    diagram: { nodes: ['Client', 'Kong GW', 'Auth', 'Services'], label: 'API Gateway Architecture' },
  },
  {
    title: 'Organization-wide DNS Modernization',
    problem: 'Every new service, cluster migration or region needed a DNS ticket, which held back the growth of the Kubernetes platform.',
    decision: 'Treat DNS as a platform capability: zones and delegation defined in Terraform, records synced by ExternalDNS, and permissions scoped so teams serve themselves.',
    impact: 'Removed roughly 80% of DNS operational toil and let the platform expand across regions without DNS holding it back.',
    metrics: ['DNS as Code', '~80% Toil Removed', 'Multi-Region'],
    tags: ['Route53', 'ExternalDNS', 'Terraform'],
    link: '/docs/case-studies/dns-modernization',
    duration: '2024 – 2025',
    scope: 'Org-wide · DNS as code · Multi-region',
    diagram: { nodes: ['Cluster A', 'DNS Boundary', 'Cluster B', 'Route53'], label: 'DNS Architecture' },
  },
  {
    title: 'Gateway Observability & On-Demand Load Testing',
    problem: 'A shared gateway needs proof that it is reliable, but visibility differed per gateway and every load test needed custom code and infrastructure.',
    decision: 'Ship telemetry inside the gateway module first, then extend OpenTelemetry to other services, and package k6 with Helm so any engineer can run a load test on demand, with a performance gate in some pipelines.',
    impact: 'Load testing went from days of setup to two commands, and multiple engineering teams adopted the framework beyond the gateway project.',
    metrics: ['OTel, Starting With Kong', 'On-demand k6', 'Multi-team Adoption'],
    tags: ['OpenTelemetry', 'k6', 'Grafana'],
    link: '/docs/case-studies/observability-load-testing',
    duration: '2024 – 2025',
    scope: 'Kong gateway platform · Load testing across teams',
    diagram: { nodes: ['Kong', 'OTel Collector', 'Grafana'], label: 'Gateway Observability Stack' },
  },
];
