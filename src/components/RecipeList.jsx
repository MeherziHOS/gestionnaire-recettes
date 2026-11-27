import RecipeCard from './RecipeCard.jsx';

function RecipeList({ recipes, onSelect }) {
    if (recipes.length === 0) {
        return <p>Aucune recettte dans cette catégorie.</p>;
    }
    return (
        <section>
            {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} onSelect={onSelect} />
            ))}
        </section>
    );
}
export default RecipeList;
