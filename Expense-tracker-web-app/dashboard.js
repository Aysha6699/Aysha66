document.addEventListener("DOMContentLoaded", () => {

    // Username
    const user = localStorage.getItem("user") || "Guest";
    document.getElementById("user").innerText = user;

    // Total Balance
    const totalBalance = Number(localStorage.getItem("totalBalance")) || 0;

    // Expenses
    const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
    let totalExpense = 0;
    expenses.forEach(exp => totalExpense += Number(exp.amount));

    // Remaining Balance
    const remaining = totalBalance - totalExpense;

    // Display
    document.getElementById("totalBalance").innerText = totalBalance;
    document.getElementById("totalExpense").innerText = totalExpense;
    document.getElementById("remainingBalance").innerText = remaining;
});