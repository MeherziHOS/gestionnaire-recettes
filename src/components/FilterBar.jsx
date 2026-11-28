import styles from './FilterBar.module.css';
const CATEGORIES = ['Toutes', 'Entrée', 'Plat', 'Dessert', 'Boisson'];

function FilterBar({ category, onFilter, total, filteredCount }) {
    return (
        <section className={styles.container}>
            <div className={styles.filters}>
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        type="button"
                        className={
                            category === cat ? `${styles.button} ${styles.active}` : styles.button
                        }
                        onClick={() => onFilter(cat)}
                        aria-pressed={category === cat}
                    >
                        {cat}
                    </button>
                ))}
            </div>
            <p className={styles.counter} aria-live="polite">
                {total} recettes au total
                {category !== 'Toutes' && ` · ${filteredCount} dans « ${category} »`}
            </p>
        </section>
    );
}
export default FilterBar;
