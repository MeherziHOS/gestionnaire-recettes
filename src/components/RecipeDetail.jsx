function RecipeDetail({ recipe, onBack, onDelete }) {
    const { id, name, category, duration, ingredients, steps } = recipe;
    return (
        <section>
            <button type="button" onClick={onBack}>
                ← Retour
            </button>
            <div>
                <h2>{name}</h2>
                <p>
                    Catégories : {category} . Temps : {duration}
                </p>
                <div>
                    <h3>Ingrédients : </h3>
                    <ul>
                        {ingredients.map((ingredient, index) => (
                            <li key={index}>{ingredient}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3>Étapes : </h3>
                    <ul>
                        {steps.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ul>
                </div>
            </div>
            <button type="button" onClick={() => onDelete(id)}>
                Supprimer cette recette
            </button>
        </section>
    );
}

export default RecipeDetail;
