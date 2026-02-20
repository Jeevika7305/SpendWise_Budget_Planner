let budget = Number(localStorage.getItem("budget")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Set Budget
function setBudget() {
    const budgetInput = document.getElementById("budgetInput").value;
    budget = Number(budgetInput);

    document.getElementById("budgetDisplay").innerText = budget;
    localStorage.setItem("budget", budget);
    updateUI();
}

// Add Expense
function addExpense() {
    const amountValue = Number(document.getElementById("expenseInput").value);
    const categoryValue = document.getElementById("categoryInput").value;

    if (amountValue > 0) {
        const expense = {
            id: Date.now(),
            amount: amountValue,
            category: categoryValue
        };

        expenses.push(expense);
        localStorage.setItem("expenses", JSON.stringify(expenses));
        renderExpenseList();
        updateUI();
    }

    document.getElementById("expenseInput").value = "";
}

// Update UI
function updateUI() {
    const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const remaining = budget - totalSpent;
    const percentUsed = budget > 0 ? ((totalSpent / budget) * 100).toFixed(1) : 0;

    document.getElementById("spentDisplay").innerText = totalSpent;
    document.getElementById("remainingDisplay").innerText = remaining;
    document.getElementById("percentDisplay").innerText = percentUsed;

    const progressBar = document.getElementById("progressBar");
    progressBar.style.width = percentUsed + "%";

    // Color logic
    if (percentUsed >= 100) {
        progressBar.style.background = "red";
    } else if (percentUsed >= 80) {
        progressBar.style.background = "orange";
    } else {
        progressBar.style.background = "green";
    }
}

function renderExpenseList() {
    const list = document.getElementById("expenseList");
    list.innerHTML = "";

    expenses.forEach((expense) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ₹${expense.amount} - ${expense.category}
            <button onclick="deleteExpense(${expense.id})">Delete</button>
        `;

        list.appendChild(li);
    });
}

function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    renderExpenseList();
    updateUI();
}

// Initialize on load
document.getElementById("budgetDisplay").innerText = budget;
renderExpenseList();
updateUI();