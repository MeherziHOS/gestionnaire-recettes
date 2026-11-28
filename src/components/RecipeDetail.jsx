import styles from './RecipeDetail.module.css';

function RecipeDetail({ recipe, onBack, onDelete }) {
    const { id, name, category, duration, ingredients, steps } = recipe;
    return (
        <section className={styles.detail}>
            <div className={styles.navigation}>
                <button className={styles.back} type="button" onClick={onBack}>
                    ← Retour
                </button>
            </div>

            <h2 className={styles.title}>{name}</h2>
            <div className={styles.info}>
                <span className={styles.category}>Catégories : {category}</span>
                <span className={styles.duration}>Temps : {duration} min</span>
            </div>

            <div className={styles.columns}>
                <div className={styles.panel}>
                    <h3>Ingrédients : </h3>
                    <ul>
                        {ingredients.map((ingredient, index) => (
                            <li key={index}>{ingredient}</li>
                        ))}
                    </ul>
                </div>
                <div className={styles.panel}>
                    <h3>Étapes : </h3>
                    <ol>
                        {steps.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>
                </div>
            </div>
            <div className={styles.actions}>
                <button className={styles.delete} type="button" onClick={() => onDelete(id)}>
                    Supprimer cette recette
                </button>
            </div>
        </section>
    );
}

export default RecipeDetail;
