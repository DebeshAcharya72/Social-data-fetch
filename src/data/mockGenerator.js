// Deterministic PRNG based on string seed (Cyrb128 + SFC32)
function getRand(seedString) {
  let h1 = 1779033703, h2 = 3024734711, h3 = 3362453659, h4 = 50249339;
  for (let i = 0, k; i < seedString.length; i++) {
    k = seedString.charCodeAt(i);
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
  }
  h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
  h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
  h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
  h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);
  
  let a = (h1^h2^h3^h4)>>>0;
  let b = (h2^h1)>>>0;
  let c = (h3^h1)>>>0;
  let d = (h4^h1)>>>0;

  return function() {
    a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
    var t = (a + b) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0;
    t = (t + d) | 0;
    c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  }
}

const NICHES = [
  { name: 'Technology', tags: ['#tech', '#gadgets', '#reviews', '#future', '#developer'], brands: ['Apple', 'Google', 'Samsung', 'ASUS', 'Sony'], avatars: ['https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=150&h=150&fit=crop&q=80', 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=150&h=150&fit=crop&q=80'] },
  { name: 'Gaming', tags: ['#gaming', '#twitch', '#ps5', '#gamer', '#letsplay'], brands: ['Sony', 'Xbox', 'Nintendo', 'Logitech', 'Razer'], avatars: ['https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=150&h=150&fit=crop&q=80', 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=150&h=150&fit=crop&q=80'] },
  { name: 'Fashion', tags: ['#ootd', '#fashion', '#style', '#styling', '#lookbook'], brands: ['Zara', 'Nike', 'Gucci', 'ASOS', 'H&M'], avatars: ['https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=150&h=150&fit=crop&q=80', 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=150&h=150&fit=crop&q=80'] },
  { name: 'Fitness', tags: ['#workout', '#fitness', '#gym', '#healthylifestyle', '#diet'], brands: ['Gymshark', 'Nike', 'Adidas', 'UnderArmour', 'MyProtein'], avatars: ['https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=150&h=150&fit=crop&q=80', 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=150&h=150&fit=crop&q=80'] },
  { name: 'Travel', tags: ['#wanderlust', '#travel', '#adventure', '#explore', '#vacation'], brands: ['Airbnb', 'Expedia', 'GoPro', 'Patagonia', 'Rimowa'], avatars: ['https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=150&h=150&fit=crop&q=80', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=150&h=150&fit=crop&q=80'] },
  { name: 'Food', tags: ['#foodie', '#recipe', '#cooking', '#yummy', '#chef'], brands: ['HelloFresh', 'KitchenAid', 'WholeFoods', 'BlueApron', 'Nespresso'], avatars: ['https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=150&h=150&fit=crop&q=80', 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=150&h=150&fit=crop&q=80'] },
  { name: 'Finance', tags: ['#investing', '#finance', '#stocks', '#crypto', '#savings'], brands: ['Robinhood', 'Coinbase', 'Chime', 'Vanguard', 'Fidelity'], avatars: ['https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=150&h=150&fit=crop&q=80', 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=150&h=150&fit=crop&q=80'] },
  { name: 'Education', tags: ['#learning', '#science', '#history', '#mindset', '#didyouknow'], brands: ['Skillshare', 'Coursera', 'Duolingo', 'MasterClass', 'Audible'], avatars: ['https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&h=150&fit=crop&q=80', 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=150&h=150&fit=crop&q=80'] }
];

const COUNTRIES = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'India', 'Japan', 'Brazil'];
const LANGUAGES = ['English', 'Spanish', 'French', 'German', 'Japanese', 'Portuguese', 'Hindi'];
const TONES = ['Professional', 'Informative', 'Friendly & Casual', 'Humorous & Witty', 'High Energy', 'Analytical', 'Inspiring & Motivational'];

// Helper to select item using deterministic random
function pickItem(arr, rand) {
  return arr[Math.floor(rand() * arr.length)];
}

function parseInput(input) {
  // Cleans the input and returns platform and clean handle/id
  let cleaned = input.trim();
  let platform = 'instagram';
  let id = cleaned;

  if (cleaned.includes('youtube.com') || cleaned.includes('youtu.be') || cleaned.startsWith('UC') || cleaned.startsWith('@') && !cleaned.includes('/') && cleaned.length > 15) {
    platform = 'youtube';
  }

  // Check URL patterns
  if (cleaned.includes('instagram.com/')) {
    platform = 'instagram';
    let parts = cleaned.split('instagram.com/')[1].split('/');
    id = parts[0] === 'p' || parts[0] === 'reel' ? parts[1] : parts[0];
  } else if (cleaned.includes('youtube.com/')) {
    platform = 'youtube';
    let parts = cleaned.split('youtube.com/')[1].split('/');
    if (parts[0] === 'channel') {
      id = parts[1];
    } else if (parts[0].startsWith('@')) {
      id = parts[0];
    } else if (parts[0] === 'c' || parts[0] === 'user') {
      id = parts[1];
    } else {
      id = parts[0];
    }
  }

  // Remove queries or anchors
  id = id.split('?')[0].split('#')[0];
  
  // Clean handle signs for Instagram
  if (platform === 'instagram' && id.startsWith('@')) {
    id = id.slice(1);
  }

  return { platform, handle: id };
}

export function generateInfluencer(inputString, realDataOverrides = null) {
  const { platform, handle } = parseInput(inputString);
  const rand = getRand(handle.toLowerCase() + platform);
  
  // Pick Niche
  const primaryNicheObj = pickItem(NICHES, rand);
  let secondaryNicheObj = pickItem(NICHES, rand);
  while (secondaryNicheObj.name === primaryNicheObj.name) {
    secondaryNicheObj = pickItem(NICHES, rand);
  }
  
  // Format Name
  let displayName = realDataOverrides?.displayName || handle
    .replace(/[._-]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
  if (platform === 'youtube' && !displayName.startsWith('@') && !realDataOverrides) {
    displayName = displayName.replace(/^UC/, 'Channel ');
  } else if (platform === 'youtube' && displayName.startsWith('@') && !realDataOverrides) {
    displayName = displayName.slice(1);
  }

  const country = pickItem(COUNTRIES, rand);
  const language = pickItem(LANGUAGES, rand);
  const tone = pickItem(TONES, rand);
  const isVerified = realDataOverrides ? true : (rand() > 0.35);
  
  // Stats
  let followers = realDataOverrides?.followers || 0;
  let engagementRate = 0;
  let postCount = realDataOverrides?.postCount || 0;
  
  if (!realDataOverrides) {
    if (rand() > 0.8) { // Mega Creator
      followers = Math.floor(5000000 + rand() * 12000000);
      engagementRate = parseFloat((0.8 + rand() * 2.5).toFixed(2));
      postCount = Math.floor(300 + rand() * 1500);
    } else if (rand() > 0.4) { // Macro Creator
      followers = Math.floor(500000 + rand() * 4500000);
      engagementRate = parseFloat((1.5 + rand() * 4).toFixed(2));
      postCount = Math.floor(200 + rand() * 800);
    } else { // Micro Creator
      followers = Math.floor(15000 + rand() * 485000);
      engagementRate = parseFloat((3 + rand() * 8.5).toFixed(2));
      postCount = Math.floor(50 + rand() * 450);
    }
  } else {
    // Calculate realistic engagement rate based on real followers count
    if (followers > 5000000) {
      engagementRate = parseFloat((0.8 + rand() * 2.0).toFixed(2));
    } else if (followers > 500000) {
      engagementRate = parseFloat((1.2 + rand() * 3.5).toFixed(2));
    } else {
      engagementRate = parseFloat((2.5 + rand() * 7.5).toFixed(2));
    }
  }

  // Calculate Avg engagement metric (likes/comments or views)
  const totalEngagement = Math.floor((followers * engagementRate) / 100);
  const avgLikes = Math.floor(totalEngagement * 0.85);
  const avgComments = Math.floor(totalEngagement * 0.15);
  const avgViews = realDataOverrides?.avgViews || (platform === 'youtube' ? Math.floor(totalEngagement * 8) : 0);
  
  // Profile picture
  const avatar = realDataOverrides?.avatar || pickItem(primaryNicheObj.avatars, rand);

  // Bio
  const biography = realDataOverrides?.biography || pickItem([
    `Digital creator sharing insights on ${primaryNicheObj.name.toLowerCase()} & ${secondaryNicheObj.name.toLowerCase()}. 📍 ${country}. For collabs: contact@${handle.toLowerCase()}.com`,
    `Just a ${primaryNicheObj.name.toLowerCase()} enthusiast. Weekly posts. Powered by coffee ☕. Business: management@${handle.toLowerCase()}.agency`,
    `Award-winning creator exploring all things ${primaryNicheObj.name.toLowerCase()}. Business inquiries only. | ${country}`,
    `Daily dose of ${primaryNicheObj.name.toLowerCase()} tips, reviews, and hacks. Subscribe for more! 🚀 #creator`
  ], rand);

  // Suggested posting time
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const bestDay = pickItem(days, rand);
  const bestHour = Math.floor(9 + rand() * 11); // between 9 AM and 7 PM
  const bestPostTime = `${bestDay} at ${bestHour > 12 ? Math.floor(bestHour - 12) : bestHour}:00 ${bestHour >= 12 ? 'PM' : 'AM'}`;

  // Content Quality and Consistency Indexes
  const consistencyScore = Math.floor(70 + rand() * 28);
  const qualityScore = Math.floor(65 + rand() * 32);
  const safetyScore = Math.floor(80 + rand() * 20); // brand safety 0-100
  const creatorScore = Math.floor((consistencyScore * 0.3) + (qualityScore * 0.4) + ((100 - (10 - engagementRate * 2)) * 0.3));

  // Tags & Brands
  const tags = [...primaryNicheObj.tags.slice(0, 3), ...secondaryNicheObj.tags.slice(0, 2)];
  const brands = [primaryNicheObj.brands[0], primaryNicheObj.brands[1], secondaryNicheObj.brands[0]];
  const taggedUsers = [`@${primaryNicheObj.brands[2].toLowerCase()}_official`, `@collab_partner`, `@industry_lead`];

  // Post history generator
  let posts = [];
  if (realDataOverrides?.posts && realDataOverrides.posts.length > 0) {
    posts = realDataOverrides.posts;
  } else {
    const contentTypes = ['Educational', 'Vlog', 'Tutorial', 'Review', 'Behind the Scenes', 'Collaborative', 'Q&A'];
    for (let i = 0; i < 6; i++) {
      const postRand = getRand(handle + i + platform);
      const likes = Math.floor(avgLikes * (0.6 + postRand() * 0.8));
      const comments = Math.floor(avgComments * (0.5 + postRand() * 1.0));
      const views = platform === 'youtube' ? Math.floor(avgViews * (0.5 + postRand() * 1.2)) : 0;
      const postEngagement = parseFloat((((likes + comments) / followers) * 100).toFixed(2));
      
      const postTypes = {
        instagram: [
          'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&h=500&fit=crop&q=80',
          'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&h=500&fit=crop&q=80',
          'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=500&fit=crop&q=80',
          'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&h=500&fit=crop&q=80',
          'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&h=500&fit=crop&q=80',
          'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=500&h=500&fit=crop&q=80'
        ],
        youtube: [
          'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=500&h=300&fit=crop&q=80',
          'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=500&h=300&fit=crop&q=80',
          'https://images.unsplash.com/photo-1541746972996-4e0b0f43e01a?w=500&h=300&fit=crop&q=80',
          'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=500&h=300&fit=crop&q=80',
          'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=500&h=300&fit=crop&q=80',
          'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=500&h=300&fit=crop&q=80'
        ]
      };

      posts.push({
        id: `post_${i}`,
        thumbnail: postTypes[platform][i % postTypes[platform].length],
        title: platform === 'youtube' ? `How I mastered ${primaryNicheObj.name} in 2026 - Episode ${i+1}` : `Loving this new ${primaryNicheObj.name} setup! Let me know what you think in the comments. 🚀`,
        likes,
        comments,
        views,
        engagementRate: postEngagement,
        type: pickItem(contentTypes, postRand),
        date: `${i+1} day${i === 0 ? '' : 's'} ago`
      });
    }
  }

  // Growth prediction calculations
  const monthlyGrowthRate = parseFloat((0.8 + rand() * 4).toFixed(2));
  const currentFollowers = followers;
  const projected6Months = Math.floor(currentFollowers * Math.pow(1 + (monthlyGrowthRate / 100), 6));
  const projected12Months = Math.floor(currentFollowers * Math.pow(1 + (monthlyGrowthRate / 100), 12));

  // AI Summary paragraphs
  const whoTheyAre = `${displayName} is a prominent ${primaryNicheObj.name.toLowerCase()} content creator based in the ${country}, communicating primarily in ${language}. Known for a ${tone.toLowerCase()} communication style, ${displayName} has cultivated a highly engaged audience focused on ${primaryNicheObj.name.toLowerCase()} trends, products, and tutorials.`;
  const audienceDetails = `The creator attracts an audience primarily composed of young professionals and enthusiasts interested in ${primaryNicheObj.name.toLowerCase()} and ${secondaryNicheObj.name.toLowerCase()}. The demographics show a strong alignment with urban consumer patterns, showing high affinity for brands like ${brands.join(', ')}.`;
  const collaborationSuitability = `${displayName} presents an ${creatorScore > 85 ? 'exceptional' : 'above-average'} opportunity for brand collaborations. With an engagement rate of ${engagementRate}%, which is ${engagementRate > 3 ? 'higher than the niche baseline' : 'steady for this account size'}, campaigns focusing on product integrations and high-quality review segments are highly recommended. Brand safety rating is scored at ${safetyScore}%, reflecting clean, family-friendly, and professional content.`;

  return {
    handle,
    displayName,
    platform,
    avatar,
    biography,
    followers,
    engagementRate,
    postCount,
    isVerified,
    country,
    language,
    primaryNiche: primaryNicheObj.name,
    secondaryNiche: secondaryNicheObj.name,
    tone,
    avgLikes,
    avgComments,
    avgViews,
    bestPostTime,
    consistencyScore,
    qualityScore,
    safetyScore,
    creatorScore,
    hashtags: tags,
    brands,
    taggedUsers,
    posts,
    monthlyGrowthRate,
    projected6Months,
    projected12Months,
    dataSource: realDataOverrides?.dataSource || 'simulated',
    insights: {
      whoTheyAre,
      audienceDetails,
      collaborationSuitability,
      growthOpportunities: [
        `Expand video content into short-form formats to capture mobile audiences.`,
        `Initiate joint campaigns with other creators in the ${secondaryNicheObj.name} niche.`,
        `Introduce Q&A streams to boost community loyalty and engagement further.`
      ],
      pros: [
        `High posting consistency (${consistencyScore}%)`,
        `Strong affinity with top-tier brands like ${brands[0]}`,
        `Highly brand-safe content layout`
      ],
      cons: [
        `Relatively high proportion of static image posts (Instagram only)`,
        `Posting times are slightly mismatched with active peak weekend hours`
      ]
    }
  };
}
