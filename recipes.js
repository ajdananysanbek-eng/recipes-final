// Массив рецептов (сохраняется в браузере)
let recipes = JSON.parse(localStorage.getItem('recipes')) || [
    {
        id: 1,
        name: "Classic Cheeseburger",
        category: "Fast Food",
        ingredients: "Beef patty, cheese, bun, tomato, onion, lettuce",
        steps: "Grill the patty, toast the bun, assemble all ingredients",
        calories: 720
    },
    {
        id: 2,
        name: "Pasta Carbonara",
        category: "Italian",
        ingredients: "Spaghetti, eggs, bacon, parmesan cheese, black pepper",
        steps: "Cook pasta, fry bacon, mix eggs with cheese, combine everything",
        calories: 680
    },
    {
        id: 3,
        name: "Greek Salad",
        category: "Salad",
        ingredients: "Tomato, cucumber, onion, feta cheese, olives, olive oil",
        steps: "Chop vegetables, add cheese and olives, dress with olive oil",
        calories: 320
    }
];

// Функция отображения таблицы
function renderTable(data = recipes) {
    const tbody = $('#tableBody');
    tbody.empty();   // очищаем таблицу

    data.forEach(recipe => {
        const row = `
            <tr>
                <td>${recipe.name}</td>
                <td>${recipe.category}</td>
                <td>${recipe.calories}</td>
                <td>
                    <button class="btn btn-sm btn-warning edit-btn me-2" data-id="${recipe.id}">Edit</button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${recipe.id}">Delete</button>
                </td>
            </tr>`;
        tbody.append(row);
    });
}

// === SAVE (Create + Update) ===
$('#saveBtn').click(function() {
    const id = $('#editId').val();
    
    const newRecipe = {
        id: id ? parseInt(id) : Date.now(),
        name: $('#name').val().trim(),
        category: $('#category').val().trim(),
        ingredients: $('#ingredients').val().trim(),
        steps: $('#steps').val().trim(),
        calories: parseInt($('#calories').val())
    };

    if (id) {
        // Update
        const index = recipes.findIndex(r => r.id == id);
        recipes[index] = newRecipe;
    } else {
        // Create
        recipes.push(newRecipe);
    }

    localStorage.setItem('recipes', JSON.stringify(recipes));
    renderTable();
    
    // Закрываем модальное окно и очищаем форму
    $('#recipeModal').modal('hide');
    $('#recipeForm')[0].reset();
    $('#editId').val('');
});

// === EDIT ===
$(document).on('click', '.edit-btn', function() {
    const id = $(this).data('id');
    const recipe = recipes.find(r => r.id == id);

    $('#editId').val(recipe.id);
    $('#name').val(recipe.name);
    $('#category').val(recipe.category);
    $('#ingredients').val(recipe.ingredients);
    $('#steps').val(recipe.steps);
    $('#calories').val(recipe.calories);

    $('#modalTitle').text('Edit Recipe');
    $('#recipeModal').modal('show');
});

// === DELETE with animation ===
$(document).on('click', '.delete-btn', function() {
    if (confirm('Are you sure you want to delete this recipe?')) {
        const id = $(this).data('id');
        const row = $(this).closest('tr');

        row.fadeOut(500, function() {
            recipes = recipes.filter(r => r.id != id);
            localStorage.setItem('recipes', JSON.stringify(recipes));
            renderTable();
        });
    }
});

// === SEARCH ===
$('#searchInput').on('keyup', function() {
    const term = $(this).val().toLowerCase();
    
    const filtered = recipes.filter(recipe => 
        recipe.name.toLowerCase().includes(term) || 
        recipe.category.toLowerCase().includes(term)
    );
    
    renderTable(filtered);
});

// === SORTING ===
$('#sortSelect').change(function() {
    let sortedRecipes = [...recipes];
    const sortType = $(this).val();

    if (sortType === 'name') {
        sortedRecipes.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortType === 'calories') {
        sortedRecipes.sort((a, b) => a.calories - b.calories);
    }

    renderTable(sortedRecipes);
});

// Запуск при загрузке страницы
$(document).ready(function() {
    renderTable();
});