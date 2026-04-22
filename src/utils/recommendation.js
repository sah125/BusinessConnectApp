import { getAllBusinesses, getUserInterests } from '../services/localDatabase';

export async function getPersonalizedRecommendations(userId) {
  try {
    if (!userId) return await getPopularBusinesses();
    const userInterests = await getUserInterests(userId);
    const allBusinesses = await getAllBusinesses();
    let recommendations = [];
    if (userInterests && userInterests.length > 0) {
      const categories = [...new Set(userInterests.map(i => i.category).filter(c => c))];
      const viewedBusinessIds = userInterests.map(i => i.business_id).filter(id => id);
      if (categories.length > 0) {
        let categoryBased = allBusinesses.filter(b => categories.includes(b.category) && b.is_active && !viewedBusinessIds.includes(b.id));
        recommendations = categoryBased.slice(0, 10);
      }
      if (recommendations.length < 5) {
        const popular = await getPopularBusinesses();
        const existingIds = recommendations.map(r => r.id);
        const newRecommendations = popular.filter(p => !existingIds.includes(p.id));
        recommendations = [...recommendations, ...newRecommendations.slice(0, 5 - recommendations.length)];
      }
    } else {
      recommendations = await getPopularBusinesses();
    }
    recommendations = recommendations.map(b => ({ ...b, ai_score: calculateAIScore(b, userInterests || []) }));
    recommendations.sort((a,b) => b.ai_score - a.ai_score);
    return recommendations.slice(0,10);
  } catch (error) {
    console.error(error);
    return await getPopularBusinesses();
  }
}

async function getPopularBusinesses() {
  const businesses = await getAllBusinesses();
  return businesses.filter(b => b.is_active).sort((a,b) => b.rating_avg - a.rating_avg).slice(0,10);
}

function calculateAIScore(business, userInterests) {
  let score = (business.rating_avg || 0) * 2 + Math.min(business.total_reviews || 0, 100) / 20;
  const matchingInterests = userInterests.filter(i => i.category === business.category);
  score += matchingInterests.length * 3;
  const daysOld = (Date.now() - new Date(business.created_at).getTime()) / (1000*60*60*24);
  score += Math.max(0, 5 - daysOld/30);
  return Math.round(score * 10) / 10;
}