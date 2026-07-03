import { generateInfluencer } from './mockGenerator';

const SAMPLE_HANDLES = [
  { handle: 'mkbhd', platform: 'youtube', name: 'Marques Brownlee', niche: 'Technology', followers: 19400000, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80' },
  { handle: 'cristiano', platform: 'instagram', name: 'Cristiano Ronaldo', niche: 'Fitness', followers: 625000000, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80' },
  { handle: 'mrbeast', platform: 'youtube', name: 'MrBeast', niche: 'Gaming', followers: 245000000, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&q=80' },
  { handle: 'taylorswift', platform: 'instagram', name: 'Taylor Swift', niche: 'Music', followers: 283000000, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&q=80' },
  { handle: 'gordonramsay', platform: 'youtube', name: 'Gordon Ramsay', niche: 'Food', followers: 20400000, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80' },
  { handle: 'travel_luxe', platform: 'instagram', name: 'Travel Luxury', niche: 'Travel', followers: 1200000, avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop&q=80' },
  { handle: 'fashion_forward', platform: 'instagram', name: 'Aria Montano', niche: 'Fashion', followers: 850000, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80' },
  { handle: 'wealth_wizard', platform: 'youtube', name: 'Finance Wizard', niche: 'Finance', followers: 340000, avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&q=80' }
];

export const POPULAR_INFLUENCERS = SAMPLE_HANDLES.map(item => {
  const profile = generateInfluencer(item.handle);
  return {
    ...profile,
    displayName: item.name,
    platform: item.platform,
    followers: item.followers,
    primaryNiche: item.niche,
    avatar: item.avatar,
    isVerified: true
  };
});
