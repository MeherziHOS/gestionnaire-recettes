import RecipeCard from './RecipeCard.jsx';

function RecipeList({ recipes }) {
    return (
        <section>
            {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
        </section>
    );
}
export default RecipeList;
