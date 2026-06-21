let expenses = [];

let chart;

/* LOGIN */

function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(username === "admin"
    && password === "1234"){

        /* USER STORAGE */

        if(localStorage.getItem(username)){

            expenses =
            JSON.parse(
            localStorage.getItem(username)
            );
        }
        else{

            expenses = [];
        }

        render();

        document.getElementById("loginPage")
        .style.display = "none";

        document.getElementById("app")
        .style.display = "block";
    }
    else{

        document.getElementById("error")
        .innerHTML =
        "❌ Invalid Username or Password";
    }
}

/* LOGOUT */

function logout(){

    document.getElementById("app")
    .style.display = "none";

    document.getElementById("loginPage")
    .style.display = "flex";
}

/* CREATE PERSONS */

function createPersons(){

    let count =
    Number(
    document.getElementById("personCount")
    .value
    );

    let container =
    document.getElementById("salaryContainer");

    container.innerHTML = "";

    if(count <= 0
    || isNaN(count)
    || !Number.isInteger(count)){

        alert(
        "Enter valid person count"
        );

        return;
    }

    for(let i=1;i<=count;i++){

        let div =
        document.createElement("div");

        div.innerHTML = `

            <input
            class="person-name"
            placeholder="Person ${i} Name">

            <input
            class="salary"
            type="number"
            placeholder="Person ${i} Salary">

        `;

        container.appendChild(div);
    }
}

/* ADD EXPENSE */

function addExpense(){

    let desc =
    document.getElementById("desc")
    .value.trim();

    let category =
    document.getElementById("category")
    .value;

    let amountInput =
    document.getElementById("amount")
    .value;

    let amount =
    Number(amountInput);

    if(desc === ""){

        alert(
        "Please enter expense name"
        );

        return;
    }

    if(amountInput === ""){

        alert(
        "Please enter amount"
        );

        return;
    }

    if(isNaN(amount)
    || amount <= 0){

        alert(
        "Enter valid amount"
        );

        return;
    }

    let expense = {

        id:Date.now(),

        desc:desc,

        category:category,

        amount:amount,

        date:new Date()
        .toLocaleDateString()
    };

    expenses.push(expense);

    saveData();

    render();

    document.getElementById("desc")
    .value = "";

    document.getElementById("amount")
    .value = "";
}

/* RENDER */

function render(){

    let list =
    document.getElementById("list");

    list.innerHTML = "";

    expenses.forEach(function(expense){

        let li =
        document.createElement("li");

        li.innerHTML = `

            ${expense.desc}
            - ${expense.category}
            - ₹${expense.amount}
            (${expense.date})

            <button
            class="delete-btn"
            onclick="deleteExpense(${expense.id})">
            X
            </button>

        `;

        list.appendChild(li);
    });
}

/* DELETE */

function deleteExpense(id){

    expenses =
    expenses.filter(function(expense){

        return expense.id !== id;
    });

    saveData();

    render();
}

/* CALCULATE */

function calculate(){

    let salaryInputs =
    document.querySelectorAll(".salary");

    let totalIncome = 0;

    salaryInputs.forEach(function(input){

        totalIncome +=
        Number(input.value) || 0;
    });

    let totalExpense = 0;

    let categoryTotals = {};

    expenses.forEach(function(expense){

        totalExpense += expense.amount;

        if(categoryTotals[expense.category]){

            categoryTotals[
            expense.category
            ] += expense.amount;
        }
        else{

            categoryTotals[
            expense.category
            ] = expense.amount;
        }
    });

    let balance =
    totalIncome - totalExpense;

    let target =
    Number(
    document.getElementById("target")
    .value
    ) || 0;

    document.getElementById("incomeResult")
    .innerHTML =
    "₹" + totalIncome;

    document.getElementById("expenseResult")
    .innerHTML =
    "₹" + totalExpense;

    document.getElementById("balanceResult")
    .innerHTML =
    "₹" + balance;

    if(balance < target){

        document.getElementById("warning")
        .innerHTML =
        "⚠ Not Reached";

        document.getElementById("warning")
        .style.color = "red";
    }
    else{

        document.getElementById("warning")
        .innerHTML =
        "✅ Achieved";

        document.getElementById("warning")
        .style.color = "green";
    }

    let summary = "";

    for(let key in categoryTotals){

        summary +=
        key +
        " : ₹" +
        categoryTotals[key]
        + "<br>";
    }

    document.getElementById(
    "categorySummary"
    ).innerHTML = summary;

    updateChart(categoryTotals);
}

/* CHART */

function updateChart(data){

    let labels =
    Object.keys(data);

    let values =
    Object.values(data);

    let ctx =
    document.getElementById(
    "expenseChart"
    );

    if(chart){

        chart.destroy();
    }

    chart = new Chart(ctx, {

        type:"pie",

        data:{

            labels:labels,

            datasets:[{

                data:values
            }]
        }
    });
}

/* CLEAR */

function clearAll(){

    expenses = [];

    saveData();

    render();

    document.getElementById(
    "incomeResult"
    ).innerHTML = "₹0";

    document.getElementById(
    "expenseResult"
    ).innerHTML = "₹0";

    document.getElementById(
    "balanceResult"
    ).innerHTML = "₹0";

    document.getElementById(
    "warning"
    ).innerHTML = "-";

    document.getElementById(
    "categorySummary"
    ).innerHTML = "";

    if(chart){

        chart.destroy();
    }
}

/* SAVE */

function saveData(){

    let username =
    document.getElementById("username")
    .value;

    localStorage.setItem(
    username,
    JSON.stringify(expenses)
    );
}