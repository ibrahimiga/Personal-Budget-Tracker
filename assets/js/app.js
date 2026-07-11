let transactions = JSON.parse(localStorage.getItem('budgetTransactions')) || [];
const budget = document.getElementById('budget');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const categoryInput = document.getElementById('category');

const totalIncomeEl = document.getElementById('totalIncome');
const totalExpensesEl = document.getElementById('totalExpenses');
const balanceEl = document.getElementById('balance');
const transactionTableBody = document.getElementById('transactionTableBody');

const ctx = document.getElementById('expenseChart').getContext('2d');
let myChart;

budget.addEventListener('submit', function (event) {

    event.preventDefault();

    const description = descriptionInput.value;
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const transaction = {


        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category

    };
    transactions.push(transaction);

    updateDashboard();

    budget.reset();

    });

function updateDashboard() {

    let income = 0;
    let expenses = 0;

    transactionTableBody.innerHTML = '';

    transactions.forEach(function (item) {

        if (item.type === 'income') {

            income += item.amount;
        } else {

            expenses += item.amount;
        }

        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${item.description}</td>
            <td>${item.category}</td>
            <td class="${item.type === 'income' ? 'table-income' : 'table-expense'}">
            ${item.type.toUpperCase()}
            </td>
            <td>£${item.amount.toFixed(2)}</td>
            `;

            transactionTableBody.appendChild(row);
    });

    const balance = income - expenses;

    totalIncomeEl.innerText = `£${income.toFixed(2)}`;
    totalExpensesEl.innerText = `£${expenses.toFixed(2)}`;
    balanceEl.innerText = `£${balance.toFixed(2)}`;

    if (balance < 0) {
        balanceEl.style.color = 'red';
    }

    localStorage.setItem('budgetTransactions', JSON.stringify(transactions));

    updateChart();
}
updateDashboard();

function updateChart() {

    let categories = {food: 0, housing: 0, entertainment: 0, transportation: 0, utilities: 0, health: 0, other: 0};
    
    transactions.forEach(item =>{
        
        if (item.type === 'expense' && categories[item.category] !== undefined) {
            categories[item.category] += item.amount;
        }
    });

    const chartData = [categories.food, categories.housing, categories.entertainment, categories.transportation, categories.utilities, categories.health, categories.other];
    const chartLabels = ['Food', 'Housing', 'Entertainment', 'Transportation', 'Utilities', 'Health', 'Other'];

    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: chartLabels,
            datasets:[{
                data: chartData,
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}
