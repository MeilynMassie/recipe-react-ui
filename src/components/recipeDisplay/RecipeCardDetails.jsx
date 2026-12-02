import { useId } from 'react'

function formatValue(value, suffix = '') {
    return value !== null && value !== undefined && value !== ''
        ? `${value}${suffix}`
        : 'Not specified'
}

function getSourceFields(source) {
    if (source === null || source === undefined || source === '') return []

    if (typeof source !== 'object') {
        return [['Source', source]]
    }

    const entries = Array.isArray(source)
        ? source.map((value, index) => [`Source ${index + 1}`, value])
        : Object.entries(source)

    return entries
        .filter(([, value]) =>
            ['string', 'number', 'boolean'].includes(typeof value)
        )
        .map(([label, value]) => [
            label
                .replaceAll('_', ' ')
                .replace(/\b\w/g, character => character.toUpperCase()),
            value
        ])
}

function RecipeCardDetails({ recipe = {}, onClose }) {
    const sectionId = useId()
    const ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : []
    const instructions = Array.isArray(recipe.instructions) ? recipe.instructions : []
    const sourceFields = getSourceFields(recipe.source)
    const sortedInstructions = instructions.slice().sort((first, second) =>
        Number(first?.stepNumber || 0) - Number(second?.stepNumber || 0)
    )

    return (
        <section className="recipe-card-details" aria-labelledby={`${sectionId}-title`}>
            <header className="recipe-card-details__header">
                <button
                    className="recipe-card-details__back"
                    onClick={onClose}
                    type="button"
                >
                    Back to recipe overview
                </button>
                <h2 id={`${sectionId}-title`}>{recipe.name || 'Untitled recipe'}</h2>
            </header>

            <p className="recipe-card-details__description">
                {recipe.description || 'No description provided.'}
            </p>

            <dl className="recipe-card-details__summary">
                <div>
                    <dt>Prep time</dt>
                    <dd>{formatValue(recipe.prepTime, ' min')}</dd>
                </div>
                <div>
                    <dt>Cook time</dt>
                    <dd>{formatValue(recipe.cookTime, ' min')}</dd>
                </div>
                <div>
                    <dt>Servings</dt>
                    <dd>{formatValue(recipe.servings)}</dd>
                </div>
            </dl>

            <section
                className="recipe-card-details__section"
                aria-labelledby={`${sectionId}-ingredients`}
            >
                <h3 id={`${sectionId}-ingredients`}>Ingredients</h3>
                {ingredients.length > 0 ? (
                    <ul>
                        {ingredients.map((ingredient, index) => {
                            const amount = [ingredient?.quantity, ingredient?.unit]
                                .filter(value => value !== null && value !== undefined && value !== '')
                                .join(' ')

                            return (
                                <li key={ingredient?.id ?? index}>
                                    {amount && <span>{amount} </span>}
                                    {ingredient?.name || 'Unnamed ingredient'}
                                    {ingredient?.section && <span> — {ingredient.section}</span>}
                                </li>
                            )
                        })}
                    </ul>
                ) : (
                    <p>No ingredients listed.</p>
                )}
            </section>

            <section
                className="recipe-card-details__section"
                aria-labelledby={`${sectionId}-instructions`}
            >
                <h3 id={`${sectionId}-instructions`}>Instructions</h3>
                {sortedInstructions.length > 0 ? (
                    <ol>
                        {sortedInstructions.map((instruction, index) => (
                            <li key={instruction?.id ?? index}>
                                <strong>Step {instruction?.stepNumber || index + 1}:</strong>{' '}
                                {instruction?.description || 'No description provided.'}
                            </li>
                        ))}
                    </ol>
                ) : (
                    <p>No instructions listed.</p>
                )}
            </section>

            <section className="recipe-card-details__source">
                <h3>Source</h3>
                {sourceFields.length > 0 ? (
                    <dl>
                        {sourceFields.map(([label, value]) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                ) : (
                    <p>Not specified</p>
                )}
            </section>
        </section>
    )
}

export default RecipeCardDetails
