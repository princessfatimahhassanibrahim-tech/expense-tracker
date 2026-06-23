let total = 0;

function addexpense(){
    const name =
    document.getElementById("expenseName").value;
     const amount = 
     Number(document.getElementById("expenseName").value);
     
     if (name === "" || amount <= 0) {
        alert("Please enter a valid expense.");
        return;
     }

      const list =
      document.getElementById("expenselist");

      const li = document.createElement("li");
      li.innerHTML = `
      ${name} - ₦${amount}
      <button onclick="deleteExpense(this, ${amount})">Delete</button>`;

      list.appendChild(li);
      total+= amount;
      document.getElementById("total").textContent = total;
      document.getElementById("expenseName").value = "";
      document.getElementById("expenseAmount").value = "";
    }
     function deleteExpense(button, amount){
        button.parentElement.remove();
        total -= amount;

        document.getElementById("total").textContent = total;
     }

     
