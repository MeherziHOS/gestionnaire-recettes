const CATEGORIES = ['Toutes', 'Entrée', 'Plat', 'Dessert', 'Boisson'];

function FilterBar({ category, onFilter }) {
    return (
        <section>
            {CATEGORIES.map((cat) => (
                <button
                    key={cat}
                    type="button"
                    onClick={() => onFilter(cat)}
                    aria-pressed={category === cat}
                >
                    {cat}
                </button>
            ))}
        </section>
    );
}
export default FilterBar;
