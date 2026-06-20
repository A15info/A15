/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BusinessNiche {
  id: string;
  name: string;
  slogan: string;
  accentColor: string;
  logoIcon: string;
  keywords: string[];
  adStrategy: string[];
  flyerTitle: string;
  flyerOffer: string;
}

export interface QuizState {
  nicheId: string;
  businessName: string;
  brandVibe: 'minimal' | 'technical' | 'bold' | 'classic';
  primaryGoal: string;
}
