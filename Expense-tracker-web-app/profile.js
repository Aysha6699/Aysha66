// Load saved balance when page opens
document.addEventListener("DOMContentLoaded", () => {
    const balance = localStorage.getItem("totalBalance");
    if (balance) {
        document.getElementById("totalBalanceInput").value = balance;
    }
});

function saveBalance() {
    const balance = document.getElementById("totalBalanceInput").value;

    if (balance === "" || balance < 0) {
        alert("Enter a valid balance");
        return;
    }

    localStorage.setItem("totalBalance", balance);
    alert("Total Balance Saved Successfully");
}