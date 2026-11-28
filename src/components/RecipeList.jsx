import RecipeCard from './RecipeCard.jsx';
import styles from './RecipeList.module.css';

function RecipeList({ recipes, onSelect, onDelete }) {
    if (recipes.length === 0) {
        return <p className={styles.empty}>Aucune recettte dans cette catégorie.</p>;
    }
    return (
        <section className={styles.grid}>
            {recipes.map((recipe) => (
                <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onSelect={onSelect}
                    onDelete={onDelete}
                />
            ))}
        </section>
    );
}
export default RecipeList;
