import { SPRING_API_URL } from '../services/Helpers'


export async function getRecipes(token, chefId) {
    console.log(`API URL: ${SPRING_API_URL}/recipe/${chefId}`)
    const response = await fetch(`${SPRING_API_URL}/recipe/${chefId}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        throw new Error('Failed to fetch recipes');
    }

    return response.json();
}