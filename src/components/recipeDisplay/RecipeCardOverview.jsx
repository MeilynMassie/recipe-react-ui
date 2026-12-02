import { useId, useState } from 'react'
import RecipeCardDetails from './RecipeCardDetails'
import './RecipeCardOverview.css'

function RecipeCardOverview({ recipe = {} }) {
    const [isExpanded, setIsExpanded] = useState(false)
    const detailsId = useId()
    const title = recipe.name || 'Untitled recipe'

    return (
        <article className={`recipe-card-overview${isExpanded ? ' recipe-card-overview--expanded' : ''}`}>
            <button
                aria-controls={detailsId}
                aria-expanded={isExpanded}
                aria-label={`${isExpanded ? 'Hide' : 'Show'} details for ${title}`}
                className="recipe-card-overview__tile"
                onClick={() => setIsExpanded(expanded => !expanded)}
                type="button"
            >
                <span className="recipe-card-overview__title">{title}</span>
            </button>
            <div className="recipe-card-overview__details" hidden={!isExpanded} id={detailsId}>
                <RecipeCardDetails
                    onClose={() => setIsExpanded(false)}
                    recipe={recipe}
                />
            </div>
        </article>
    )
}

export default RecipeCardOverview