import { useEffect, useState } from 'react'
import RecipeCardOverview from '../components/recipeDisplay/RecipeCardOverview'
import { useAuth } from '../context/AuthContext'
import { getRecipes } from '../services/RecipeApi'

function ViewRecipesPage() {
    const { chef } = useAuth()
    const token = chef?.token
    const chefId = chef?.chefId
    const [recipeResult, setRecipeResult] = useState({
        token: null,
        recipes: [],
        error: ''
    })

    useEffect(() => {
        if (!token) return

        let cancelled = false

        getRecipes(token, chefId)
            .then(data => {
                if (!cancelled) {
                    setRecipeResult({
                        token,
                        recipes: Array.isArray(data) ? data : [data],
                        error: ''
                    })
                }
            })
            .catch(error => {
                if (!cancelled) {
                    setRecipeResult({
                        token,
                        recipes: [],
                        error: error.message
                    })
                }
            })

        return () => {
            cancelled = true
        }
    }, [token])

    const recipes = token && recipeResult.token === token
        ? recipeResult.recipes
        : []
    const error = !token
        ? 'Please log in to view your recipes.'
        : recipeResult.token === token
            ? recipeResult.error
            : ''

    return (
        <main>
            {error && <p role="alert">{error}</p>}
            {recipes.map((recipe, index) => (
                <RecipeCardOverview
                    key={recipe.id ?? index}
                    recipe={recipe}
                />
            ))}
        </main>
    )
}

export default ViewRecipesPage