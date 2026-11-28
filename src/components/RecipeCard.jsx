import styles from './RecipeCard.module.css';
function RecipeCard({ recipe, onSelect, onDelete }) {
    const { id, name, category, duration, ingredients } = recipe;
    return (
        <article className={styles.card}>
            <p className={styles.info}>
                {category} . {duration} min
            </p>
            <h2 className={styles.title}>{name}</h2>
            <p className={styles.info}>{ingredients.length} ingrédients</p>
            <div className={styles.actions}>
                <button className={styles.view} type="button" onClick={() => onSelect(id)}>
                    Voir la recette
                </button>
                <button
                    className={styles.delete}
                    type="button"
                    onClick={() => onDelete(id)}
                    aria-label={'Supprimer la recette & {name}'}
                >
                    X
                </button>
            </div>
        </article>
    );
}

export default RecipeCard;
