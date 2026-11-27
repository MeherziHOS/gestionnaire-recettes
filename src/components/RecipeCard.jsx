function RecipeCard({ recipe, onSelect, onDelete }) {
    const { id, name, category, duration, ingredients } = recipe;
    return (
        <article>
            <p>
                {category} . {duration} min
            </p>
            <h2>{name}</h2>
            <p>{ingredients.length} ingrédients</p>
            <button type="button" onClick={() => onSelect(id)}>
                Voir la recette
            </button>
            <button
                type="button"
                onClick={() => onDelete(id)}
                aria-label={'Supprimer la recette & {name}'}
            >
                X
            </button>
        </article>
    );
}

export default RecipeCard;
