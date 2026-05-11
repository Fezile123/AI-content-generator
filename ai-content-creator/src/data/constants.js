export const CONTENT_TYPES = [
  { value: "blog",    label: "Blog Post",       icon: "✍️",  desc: "Long-form article" },
  { value: "email",   label: "Email",           icon: "✉️",  desc: "Professional message" },
  { value: "social",  label: "Social Caption",  icon: "📱",  desc: "Multi-platform copy" },
  { value: "summary", label: "Summary",         icon: "📋",  desc: "Executive overview" },
  { value: "ad",      label: "Ad Copy",         icon: "📣",  desc: "Conversion-focused" },
];

export const TONES = [
  "Professional",
  "Casual",
  "Inspiring",
  "Educational",
  "Persuasive",
  "Conversational",
  "Witty",
  "Empathetic",
];

export const AUDIENCES = [
  "General Public",
  "Professionals",
  "Students",
  "Entrepreneurs",
  "Software Developers",
  "Business Executives",
  "Content Creators",
  "Startup Founders",
];

export const PROMPT_LIBRARY = [
  {
    id: 1,
    label: "Viral LinkedIn Post",
    category: "Social",
    topic: "remote work productivity habits that top engineers swear by",
    tone: "Inspiring",
    audience: "Professionals",
    type: "social",
  },
  {
    id: 2,
    label: "Cold Outreach Email",
    category: "Email",
    topic: "SaaS product demo request for a project management tool",
    tone: "Professional",
    audience: "Business Executives",
    type: "email",
  },
  {
    id: 3,
    label: "SEO Blog Post",
    category: "Blog",
    topic: "benefits of daily meditation for software developers and engineers",
    tone: "Educational",
    audience: "Software Developers",
    type: "blog",
  },
  {
    id: 4,
    label: "Product Summary",
    category: "Summary",
    topic: "AI-powered customer support tool that reduces ticket resolution time by 60%",
    tone: "Persuasive",
    audience: "Startup Founders",
    type: "summary",
  },
  {
    id: 5,
    label: "Twitter Thread Hook",
    category: "Social",
    topic: "how I grew my newsletter to 10k subscribers in 6 months with zero paid ads",
    tone: "Conversational",
    audience: "Content Creators",
    type: "social",
  },
  {
    id: 6,
    label: "Google Ad Copy",
    category: "Ad",
    topic: "online coding bootcamp with job guarantee for career switchers",
    tone: "Persuasive",
    audience: "Students",
    type: "ad",
  },
];

export const PROMPT_IMPROVEMENTS = [
  {
    label: "Vague → Specific",
    tag: "Topic",
    before: "Write about productivity.",
    after: "Write about how async work habits help remote software developers ship faster without burnout.",
    why: "Specific topics give the AI concrete context, eliminating generic filler and producing content that feels researched and intentional.",
  },
  {
    label: "No Audience → Defined",
    tag: "Audience",
    before: "Write a blog post about investing.",
    after: "Write a blog post about index fund investing for first-generation college graduates earning their first salary.",
    why: "Defining the audience calibrates vocabulary, examples, assumed knowledge level, and emotional tone — turning generic advice into a felt connection.",
  },
  {
    label: "Flat Tone → Calibrated",
    tag: "Tone",
    before: "Write a LinkedIn post about our new product.",
    after: "Write an inspiring LinkedIn post about our new product that makes early adopters feel they're part of a movement, not just buying software.",
    why: "Tone adjectives anchor the emotional register, preventing the AI from defaulting to bland, corporate-sounding language.",
  },
];