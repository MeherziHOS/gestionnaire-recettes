import { useState } from 'react';
const CATEGORIES = ['Entrée', 'Plat', 'Dessert', 'Boisson'];

function RecipeForm({ onAdd }) {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('Entrée');
    const [duration, setDuration] = useState('');
    const [ingredients, setIngredients] = useState('');
    const [steps, setSteps] = useState('');
    const [error, setError] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        const ingredientList = ingredients
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean);

        const stepList = steps
            .split('\n')
            .map((step) => step.trim())
            .filter(Boolean);

        if (
            !name.trim() ||
            !Number.isFinite(Number(duration)) ||
            Number(duration) <= 0 ||
            stepList.length === 0
        ) {
            setError('Veuillez remplir tous les champs.');
            return;
        }
        onAdd({
            name: name.trim(),
            category,
            duration: Number(duration),
            ingredients: ingredientList,
            steps: stepList,
        });

        setName('');
        setCategory('Entrée');
        setDuration('');
        setIngredients('');
        setSteps('');
        setError('');
    }
    return (
        <details>
            <summary>+ Ajouter une recette</summary>

            <form onSubmit={handleSubmit} noValidate>
                {error && <p role="alert">{error}</p>}

                <div>
                    <label htmlFor="name">Nom de la recette *</label>
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="category">Catégorie</label>
                    <select
                        id="category"
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                    >
                        {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="duration">Temps en minutes *</label>
                    <input
                        id="duration"
                        type="number"
                        min="1"
                        value={duration}
                        onChange={(event) => setDuration(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="ingredients">Ingrédients séparés par des virgules *</label>
                    <textarea
                        id="ingredients"
                        value={ingredients}
                        onChange={(event) => setIngredients(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="steps">Étapes de préparation, une par ligne *</label>
                    <textarea
                        id="steps"
                        value={steps}
                        onChange={(event) => setSteps(event.target.value)}
                        required
                    />
                </div>

                <button type="submit">Ajouter la recette</button>
            </form>
        </details>
    );
}

export default RecipeForm;
