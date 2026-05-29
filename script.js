const form = document.getElementById("transaction-form");

const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const transactionList = document.getElementById("transaction-list");

let transactions = [];

form.addEventListener("submit", (e) => {

  e.preventDefault();

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: Number(amount.value),
    type: type.value
  };

  transactions.push(transaction);

  addTransaction(transaction);

  updateValues();

  form.reset();
});

function addTransaction(transaction){

  const li = document.createElement("li");

  li.classList.add(
    transaction.type === "income"
    ? "income-item"
    : "expense-item"
  );

  li.innerHTML = `
    <span>${transaction.text}</span>

    <strong>
      ${transaction.type === "income" ? "+" : "-"}
      ₹${transaction.amount}
    </strong>
  `;

  transactionList.appendChild(li);
}

function updateValues(){

  const incomeAmount = transactions
    .filter(item => item.type === "income")
    .reduce((acc, item) => acc + item.amount, 0);

  const expenseAmount = transactions
    .filter(item => item.type === "expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const total = incomeAmount - expenseAmount;

  income.innerText = `₹${incomeAmount}`;
  expense.innerText = `₹${expenseAmount}`;
  balance.innerText = `₹${total}`;
}