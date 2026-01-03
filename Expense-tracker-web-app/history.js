let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let table = document.getElementById("historyTable");

if (expenses.length === 0) {
    let row = document.createElement("tr");
    row.innerHTML = `
        <td colspan="3" style="text-align:center;">No expense data found</td>
    `;
    table.appendChild(row);
} else {
    expenses.forEach(exp => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${exp.date}</td>
            <td>${exp.title}</td>
            <td>₹${exp.amount}</td>
        `;
        table.appendChild(row);
    });

    let total = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
    let totalRow = document.createElement("tr");
    totalRow.innerHTML = `
        <td colspan="2"><strong>Total</strong></td>
        <td><strong>₹${total}</strong></td>
    `;
    table.appendChild(totalRow);
}
