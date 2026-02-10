document.addEventListener("DOMContentLoaded",function(){
 const expenseForm = document.getElementById("expense-form");
 const expenseNameInput = document.getElementById("expense-name");
 const expenseamountInput = document.getElementById("expense-amount");
 const expense_list_display = document.getElementById("expense-list");
 const total_amount_display = document.getElementById("total-amount");

let expenses = JSON.parse(localStorage.getItem("expense")) || []
let totalAmount = calculatetotal()

renderExpenses()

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
        updateTotal()
        renderExpenses()

        expenseNameInput.value = ""
        expenseamountInput.value = ""
    }
})



function renderExpenses(){
    expense_list_display.innerHTML = ""
    expenses.forEach(expense =>{
        const li = document.createElement("li")
        li.innerHTML = `
        ${expense.name }-$${ expense.amount}
        <button data-id="${expense.id}">Delete</button>`

        expense_list_display.appendChild(li)
    })
}

function saveToLocal(){
    localStorage.setItem("expense",JSON.stringify(expenses))
}

function calculatetotal(){
   return expenses.reduce((sum, expense)=>sum + expense.amount, 0)
}

function updateTotal(){
    totalAmount = calculatetotal()
    total_amount_display.textContent = totalAmount.toFixed(2)
}

expense_list_display.addEventListener("click",(e)=>{
    if(e.target.tagName === "BUTTON"){
       const expenseID = parseInt(e.target.getAttribute("data-id"))
       expenses = expenses.filter(expense => expense.id !== expenseID)


       saveToLocal()
       renderExpenses()
       updateTotal()
    }
})




















})