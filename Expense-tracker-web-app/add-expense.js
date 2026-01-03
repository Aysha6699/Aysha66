function addExpense() {
    const amount = document.getElementById("amount").value;
    const title = document.getElementById("title").value;

    if (amount === "" || amount <= 0) {
        alert("Enter valid expense amount");
        return;
    }

    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    expenses.push({
        title: title,
        amount: Number(amount)
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));
    alert("Expense Added");
}