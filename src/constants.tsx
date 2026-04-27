import { 
  Shield, 
  Activity, 
  AlertTriangle, 
  Upload, 
  Search, 
  BarChart3, 
  Globe, 
  Eye, 
  Lock,
  Zap
} from 'lucide-react';

export const THEME = {
  bg: '#0A0A0A',
  cardBg: '#121212',
  accent: '#3B82F6', // Tech Blue
  accentSecondary: '#10B981', // Safe Green
  riskHigh: '#EF4444',
  riskMedium: '#F59E0B',
  riskLow: '#10B981',
  text: '#F9FAFB',
  textMuted: '#9CA3AF',
  border: '#1F2937'
};

export const FEATURES = [
  {
    title: "AI Detection Engine",
    description: "Gemini-powered visual fingerprinting detects unauthorized clips across 5,000+ social platforms in real-time.",
    icon: Search,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10"
  },
  {
    title: "Real-time Monitoring",
    description: "Constant surveillance of the digital landscape ensures you catch infringements as they happen, not hours later.",
    icon: Activity,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10"
  },
  {
    title: "Automated Alerts",
    description: "Instant notifications via Slack, Email, or Webhook when high-risk matches are detected.",
    icon: AlertTriangle,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10"
  },
  {
    title: "Revenue Recovery",
    description: "Flag rights-violating streams and redirect traffic to official platforms to reclaim lost advertising revenue.",
    icon: Zap,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10"
  }
];

export const PRICING = [
  {
    name: "Starter",
    price: "$999",
    period: "/mo",
    description: "Ideal for individual athletes and small creators.",
    features: ["5 Protected Assets", "24h Scan Interval", "Email Alerts", "Basic Analytics"],
    cta: "Start Free Trial",
    popular: false
  },
  {
    name: "Enterprise",
    price: "$4,999",
    period: "/mo",
    description: "Designed for national leagues and major clubs.",
    features: ["Unlimited Assets", "Real-time Detection", "API Access", "Automated Takedowns", "Dedicated Support"],
    cta: "Contact Sales",
    popular: true
  },
  {
    name: "Custom",
    price: "Custom",
    period: "",
    description: "Tailored solutions for global broadcasting giants.",
    features: ["White-labeling", "On-premise Engine", "Multi-region Tracking", "Compliance Suite"],
    cta: "Get a Quote",
    popular: false
  }
];

export const TESTIMONIALS = [
  {
    quote: "VisionTrack Pro has revolutionized how we manage our digital rights. The speed of detection is unmatched.",
    author: "James Wilson",
    role: "Head of Digital, EuroLeague",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James"
  },
  {
    quote: "The ROI was immediate. We recovered over $500k in potential ad revenue within the first 30 days.",
    author: "Sarah Chen",
    role: "IP Counsel, Global Sports Media",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  }
];

export const STEPS = [
  {
    id: "01",
    title: "Upload Media",
    description: "Upload original highlights or live stream data to our secure vault."
  },
  {
    id: "02",
    title: "Generate Fingerprint",
    description: "Our AI creates a unique digital signature for every frame of your content."
  },
  {
    id: "03",
    title: "Scan Internet",
    description: "Thousands of bots crawl social media and streaming sites globally."
  },
  {
    id: "04",
    title: "Detect Matches",
    description: "Visual analysis compares findings against your fingerprints with 99.9% accuracy."
  },
  {
    id: "05",
    title: "Alert & Protect",
    description: "View detections on your dashboard and initiate automated takedowns."
  }
];
