document.addEventListener("DOMContentLoaded",function(){
 expenseForm = document.getElementById("expense-form");
 expenseNameInput = document.getElementById("expense-name");
 expenseamountInput = document.getElementById("expense-amount");
 expense_list_display = document.getElementById("expense-list");
 total_amount_display = document.getElementById("total-amount");

let expenses = []
let totalAmount = calculatetotal()

expenseForm.addEventListener("submit", (e) =>{
    e.preventDefault()
    const name = expenseNameInput.value.trim()
    const amount = parseFloat(expenseamountInput.value.trim())

    if(name !== "" && !isNaN(amount) && amount> 0){
        const newExpense = {
            id: Date.now(),
            name:name,
            amount: amount
        }
        expenses.push(newExpense)
        
        saveToLocal()
        
    }
})




function saveToLocal(){
    localStorage.setItem("expense",JSON.stringify(expenses))
}

function calculatetotal(){

}




















})