import './RecipeCardOverview.css'

function RecipeCardOverview({ recipe = {}, onClick }) {
    const title = recipe.name || 'Untitled recipe'

    return (
        <button
            className="recipe-card-overview"
            onClick={onClick}
            type="button"
            aria-label={`Open recipe: ${title}`}
        >
            <span className="recipe-card-overview__title">{title}</span>
        </button>
    )
}

export default RecipeCardOverview