import { useState } from 'react';
import FilterBar from './components/FilterBar.jsx';
import Header from './components/Header.jsx';
import RecipeList from './components/RecipeList.jsx';
import RecipeDetail from './components/RecipeDetail.jsx';
import RecipeForm from './components/RecipeForm.jsx';
import styles from './App.module.css';

const INITIAL_RECIPES = [
    {
        id: 1,
        name: 'Salade César',
        category: 'Entrée',
        duration: 15,
        ingredients: ['Salade romaine', 'Parmesan', 'Croûtons'],
        steps: ['Laver la salade', 'Mélanger avec la sauce', 'Parsemer de parmesan'],
    },
    {
        id: 2,
        name: 'Salade composée',
        category: 'Entrée',
        duration: 15,
        ingredients: ['Tomates', 'Concombre', 'Salade'],
        steps: ['Laver les légumes.', 'Couper les légumes.', 'Mélanger les ingrédients.'],
    },
    {
        id: 3,
        name: 'Risotto aux champignons',
        category: 'Plat',
        duration: 40,
        ingredients: ['Riz', 'Champignons', 'Oignon', 'Parmesan'],
        steps: [
            'Faire revenir les oignons.',
            'Ajouter les champignons et le riz.',
            'Ajouter le bouillon progressivement.',
        ],
    },
    {
        id: 4,
        name: 'Crêpes au chocolat',
        category: 'Dessert',
        duration: 20,
        ingredients: ['Farine', 'Œufs', 'Lait', 'Chocolat'],
        steps: ['Préparer la pâte.', 'Faire cuire les crêpes.', 'Ajouter le chocolat.'],
    },
    {
        id: 5,
        name: 'Gratin dauphinois',
        category: 'Plat',
        duration: 30,
        ingredients: ['Pommes de terre', 'Crème', 'Ail', 'Sel'],
        steps: [
            'Éplucher les pommes de terre.',
            'Couper en fines rondelles.',
            'Ajouter la crème et faire cuire au four.',
        ],
    },
    {
        id: 6,
        name: 'Citronnade maison',
        category: 'Boisson',
        duration: 10,
        ingredients: ['Citrons', 'Eau', 'Sucre'],
        steps: ['Presser les citrons.', 'Ajouter l’eau et le sucre.', 'Mélanger et servir frais.'],
    },
];

function App() {
    const [category, setCategory] = useState('Toutes');
    const [recipes, setRecipes] = useState(INITIAL_RECIPES);
    const [selectedId, setSelectedId] = useState(null);

    const filteredRecipes =
        category === 'Toutes' ? recipes : recipes.filter((recipe) => recipe.category === category);
    const selectedRecipe = recipes.find((recipe) => recipe.id === selectedId);

    function handleDelete(id) {
        setRecipes((prevRecipes) => prevRecipes.filter((recipe) => recipe.id !== id));
        if (selectedId === id) {
            setSelectedId(null);
        }
    }
    function handleAddRecipe(newRecipe) {
        const recipe = {
            ...newRecipe,
            id: Date.now(),
        };

        setRecipes((prevRecipes) => [recipe, ...prevRecipes]);
    }
    return (
        <div className={styles.app}>
            <Header title="Mes recettes" />
            <main className={styles.main}>
                {selectedRecipe ? (
                    <RecipeDetail
                        recipe={selectedRecipe}
                        onBack={() => setSelectedId(null)}
                        onDelete={handleDelete}
                    />
                ) : (
                    <>
                        <FilterBar
                            category={category}
                            onFilter={setCategory}
                            total={recipes.length}
                            filteredCount={filteredRecipes.length}
                        />

                        <RecipeForm onAdd={handleAddRecipe} />
                        <RecipeList
                            recipes={filteredRecipes}
                            onSelect={setSelectedId}
                            onDelete={handleDelete}
                        />
                    </>
                )}
            </main>
        </div>
    );
}

export default App;
