/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BusinessNiche } from './types.ts';

export const BUSINESS_NICHES: BusinessNiche[] = [
  {
    id: 'bloom',
    name: 'Bloom Studio',
    slogan: 'Nurture your spaces. Grow beautifully.',
    accentColor: '#4ade80', // green
    logoIcon: 'Sprout',
    keywords: ['Botanical', 'Espresso', 'Handmade Goods', 'Local Organic'],
    adStrategy: [
      'Launch a "Bring a Plant Friend" weekend referral discount program.',
      'Promote high-quality vertical aesthetics on Instagram showing cozy indoor atmospheres.',
      'Deploy localized Google Maps search ads for "artisan coffee and crafts" in a 5km radius.'
    ],
    flyerTitle: 'Grand Opening & Plant Swap',
    flyerOffer: 'First 50 guests receive a free custom potted succulemt and 20% off all brew.'
  },
  {
    id: 'iron',
    name: 'Iron Forge Gym',
    slogan: 'Forged in metal. Refined by fire.',
    accentColor: '#ef4444', // red
    logoIcon: 'Dumbbell',
    keywords: ['Heavy Lifters', 'Strength Academy', 'No Gym Timers', 'Raw Grip'],
    adStrategy: [
      'Offer a "Stronger Together" corporate partner rate to local business employees.',
      'Distribute high-contrast physical flyers with free 3-day guest passes to surrounding neighborhoods.',
      'Run highly localized Instagram video advertisements showing dynamic lifting records.'
    ],
    flyerTitle: 'Summer Shred Challenge',
    flyerOffer: 'Join this week and get a free customized nutrition planner + $0 sign-up fee.'
  },
  {
    id: 'pulse',
    name: 'Pulse Wellness',
    slogan: 'Realign your rhythm. Restore your strength.',
    accentColor: '#38bdf8', // light blue
    logoIcon: 'Activity',
    keywords: ['Holistic Care', 'Yoga & Massage', 'Stress Decompression', 'Therapeutic'],
    adStrategy: [
      'Partner with corporate office parks to offer 15-minute express desk massages.',
      'Publish short informational reels explaining fast posture relief routines on YouTube.',
      'Design high-contrast direct mailers targeting high-stress zip codes near downtown.'
    ],
    flyerTitle: 'Mindfulness & Recovery Seminar',
    flyerOffer: 'Free entry. Includes a 20-minute guided relaxation session and essential oil sample.'
  },
  {
    id: 'craft',
    name: 'Craft & Co',
    slogan: 'Timeless woods. Handcrafted design.',
    accentColor: '#eab308', // amber/yellow
    logoIcon: 'Hammer',
    keywords: ['Ames Woodwork', 'Custom Furniture', 'Slick Finishes', 'Sustainable Goods'],
    adStrategy: [
      'Host a live "Woodworking Basics" interactive workshop to generate community foot traffic.',
      'Post ASMR restoration and wood carving videos on TikTok to build active online authority.',
      'Introduce a custom engraving insert card for all seasonal gift orders.'
    ],
    flyerTitle: 'Artisan Woodworking Workshop',
    flyerOffer: 'Create your own custom cherry wood cheese board. All materials and tools provided.'
  },
  {
    id: 'novatech',
    name: 'NovaTech',
    slogan: 'Intelligent systems. Seamless design.',
    accentColor: '#a78bfa', // purple
    logoIcon: 'Cpu',
    keywords: ['Tech Consulting', 'Cloud Deployment', 'Bespoke Software', 'Secure Code'],
    adStrategy: [
      'Publish case studies highlighting measurable cost-savings from customized software.',
      'Target regional tech managers with key data infographics on LinkedIN with direct CTA.',
      'Host a free local security-audit seminar for local small business owners.'
    ],
    flyerTitle: 'Small Business Security Audit',
    flyerOffer: 'Sign up for a free network vulnerability assessment and get 3 months of free monitoring.'
  }
];

export const TRUST_PARTNERS = [
  'Bloom Studio',
  'Iron Forge Gym',
  'Pulse Wellness',
  'Craft & Co',
  'NovaTech Systems',
  'Aura Living',
  'Apex Performance'
];

export const FAQS = [
  {
    q: 'How long does it take to get a website built?',
    a: 'Most single-page boutique websites are complete in 3-5 business days. Full multi-page platforms usually take 1-2 weeks depending on your features. We prioritize sleek designs completed at your pace.'
  },
  {
    q: 'Do I need a domain name before starting?',
    a: 'Not at all. We will research the best available domains, handle securing them under your ownership, and completely configure the DNS setups so everything works out of the box.'
  },
  {
    q: 'What if I don\'t know what my logo should look like?',
    a: 'That is exactly why we are here! We will review your company values, desired brand voice, and competition to craft multiple distinct artistic concepts for your final selection.'
  },
  {
    q: 'What does an advertisement strategy session cover?',
    a: 'We map out a clear budget playbook showing where your target customers spend time, exact message copy guidelines, recommended flyer placements, and specific digital ad campaigns.'
  },
  {
    q: 'Can I purchase just a single individual service?',
    a: 'Absolutely. Whether you only need a quick flyer layout, a custom logo upgrade, or a secure domain migration, you can select exact individual services to match your present goal.'
  }
];
