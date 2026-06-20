/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Terminal, Check, Copy } from 'lucide-react';

interface TerminalTab {
  id: string;
  name: string;
  lines: { text: string; color: 'd' | 'g' | 'b' | 'y' | 'r' | 'p' | 'w' | 'raw' }[];
}

export default function InteractiveTerminal() {
  const [activeTab, setActiveTab] = useState<string>('bloom');
  const [copied, setCopied] = useState<boolean>(false);

  // Tabs structure representing real configs
  const tabs: TerminalTab[] = [
    {
      id: 'bloom',
      name: 'bloom-studio.brand',
      lines: [
        { text: '# Brand Package — Bloom Studio', color: 'd' },
        { text: '#──────────────────────────────────────────', color: 'd' },
        { text: ' ', color: 'raw' },
        { text: '[+] WEBSITE → www.bloomstudio.com', color: 'b' },
        { text: '[+]   DOMAIN: bloomstudio.com (configured)', color: 'g' },
        { text: '[+]   HOSTING: Managed + Cloudflare SSL (live)', color: 'g' },
        { text: ' ', color: 'raw' },
        { text: '[+] BRAND IDENTITY', color: 'b' },
        { text: '[+]     ├── Logo: 3 custom transparent variants delivered', color: 'w' },
        { text: '[+]     ├── Business Cards: Premium digital QR + Matte Print Paper', color: 'w' },
        { text: '[+]     └── Tailored Palette: Forest Emerald (#15803d) & Birch White', color: 'w' },
        { text: ' ', color: 'raw' },
        { text: '[+] MARKETING DESIGN', color: 'b' },
        { text: '[+]     ├── Flyer A: Fresh Spring Plant Swap (Ready PDF / 300dpi)', color: 'y' },
        { text: '[+]     └── Social Grid Theme: Botanical grids with vector icons', color: 'y' },
        { text: ' ', color: 'raw' },
        { text: '[!] ADVERTISING STRATEGY', color: 'p' },
        { text: '[!]   1. Launch localized Instagram ads with native flora photos', color: 'r' },
        { text: '[!]   2. Local search engine optimization mapping "Artisan Cafe"', color: 'r' },
        { text: '[!]   3. Bring-a-Friend loyalty promo cards with receipt stapled', color: 'r' },
        { text: ' ', color: 'raw' },
        { text: '# Compilation successful. Status: ONLINE', color: 'g' },
      ],
    },
    {
      id: 'iron',
      name: 'iron-gym.brand',
      lines: [
        { text: '# Brand Package — Iron Forge Gym', color: 'd' },
        { text: '#──────────────────────────────────────────', color: 'd' },
        { text: ' ', color: 'raw' },
        { text: '[+] WEBSITE → www.ironforgegym.fit', color: 'b' },
        { text: '[+]   DOMAIN: ironforgegym.fit (secured)', color: 'g' },
        { text: '[+]   ROUTING: Custom nameservers active (CDN live)', color: 'g' },
        { text: ' ', color: 'raw' },
        { text: '[+] BRAND IDENTITY', color: 'b' },
        { text: '[+]     ├── Symbol: Custom Iron Fist Vector (delivered)', color: 'w' },
        { text: '[+]     ├── Print Cards: Black Matte Finish (350gsm spec)', color: 'w' },
        { text: '[+]     └── Visual Spectrum: Crimson (#ef4444) & Slate Gray', color: 'w' },
        { text: ' ', color: 'raw' },
        { text: '[+] PROMOTION FLIERS', color: 'b' },
        { text: '[+]     └── Flyer B: Summer Shred Kickoff (print formatted)', color: 'y' },
        { text: ' ', color: 'raw' },
        { text: '[!] BRAND AD STRATEGY', color: 'p' },
        { text: '[!]   1. Video hooks targeting corporate office wellness perks', color: 'r' },
        { text: '[!]   2. Facebook localized geographic drop in a 3-mile scope', color: 'r' },
        { text: '[!]   3. 3-Day Guest Pass insert given with every smoothie', color: 'r' },
        { text: ' ', color: 'raw' },
        { text: '# Assets compiled. Deploy state: READY', color: 'g' },
      ],
    },
    {
      id: 'pulse',
      name: 'pulse-wellness.brand',
      lines: [
        { text: '# Brand Package — Pulse Wellness', color: 'd' },
        { text: '#──────────────────────────────────────────', color: 'd' },
        { text: ' ', color: 'raw' },
        { text: '[+] WEBSITE → www.pulsewell.com', color: 'b' },
        { text: '[+]   DOMAIN: pulsewell.com (pointing)', color: 'g' },
        { text: '[+]   CERTIFICATE: Active Let\'s Encrypt SSL', color: 'g' },
        { text: ' ', color: 'raw' },
        { text: '[+] IDENTITY', color: 'b' },
        { text: '[+]     └── Colors: Calm Cyan (#06b6d4) & Muted Sage', color: 'w' },
        { text: ' ', color: 'raw' },
        { text: '[+] COLLATERAL DESIGN', color: 'b' },
        { text: '[+]     ├── Corporate stress-relief informational handouts', color: 'y' },
        { text: '[+]     └── Custom social banners for relaxing wellness ideas', color: 'y' },
        { text: ' ', color: 'raw' },
        { text: '[!] PROMOTION PLAYS', color: 'p' },
        { text: '[!]   1. Mobile desk-massage coupons for technology offices', color: 'r' },
        { text: '[!]   2. Local organic wellness articles with geo-targeting', color: 'r' },
        { text: ' ', color: 'raw' },
        { text: '# Deployment verification: SUCCESSFUL', color: 'g' },
      ],
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  const handleCopy = () => {
    const rawText = currentTab.lines.map((l) => l.text).join('\n');
    navigator.clipboard.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 200);
  };

  const getColorClass = (color: string) => {
    switch (color) {
      case 'd':
        return 'text-neutral-600';
      case 'g':
        return 'text-neutral-300 font-medium';
      case 'b':
        return 'text-neutral-300 font-medium';
      case 'y':
        return 'text-neutral-400';
      case 'r':
        return 'text-neutral-500';
      case 'p':
        return 'text-neutral-300 font-medium';
      case 'w':
        return 'text-neutral-400';
      default:
        return 'text-neutral-450';
    }
  };

  return (
    <div className="bg-neutral-950 border border-white/10 rounded-xl overflow-hidden font-mono text-xs md:text-sm">
      {/* Tab bar header */}
      <div className="flex items-center justify-between px-4 py-3 bg-neutral-900 border-b border-white/5">
        <div className="flex items-center gap-6">
          <div className="flex gap-1.5 items-center">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-800"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-850"></span>
          </div>

          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded cursor-pointer transition-all ${
                  activeTab === tab.id
                    ? 'bg-white/10 text-white font-medium'
                    : 'text-white/40 hover:text-white/75'
                }`}
              >
                <span className="hidden sm:inline">{tab.name}</span>
                <span className="sm:hidden">{tab.id}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-white/40 hover:text-white bg-white/5 px-2 py-1 rounded hover:bg-white/10 transition-all cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Copied' : 'Copy Spec'}</span>
        </button>
      </div>

      {/* Terminal Board body */}
      <div className="p-5 md:p-6 overflow-x-auto min-h-[350px] leading-relaxed select-text">
        <div className="space-y-1.5 min-w-[300px]">
          {currentTab.lines.map((line, idx) => (
            <div key={idx} className={`line flex transition-transform hover:translate-x-1 duration-200 ${getColorClass(line.color)}`}>
              {line.text === ' ' ? (
                <span>&nbsp;</span>
              ) : (
                <span>{line.text}</span>
              )}
            </div>
          ))}

          {/* Prompt blink cursor */}
          <div className="flex items-center gap-1.5">
            <span className="text-white/30">a15_deploy@agency_srv:~$</span>
            <span className="w-2 h-4 bg-white/40 cursor-blink inline-block align-middle"></span>
          </div>
        </div>
      </div>
    </div>
  );
}
