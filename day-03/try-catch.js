/*
Exercise 1 — Safe Division
Beginner
Write a function divide(a, b).

Requirements:
- If b === 0, throw an Error with "Cannot divide by zero".
- Otherwise return the result.
- Call the function inside try/catch.
- Print the error message if an error occurs.
- Print "Program completed" after the try/catch.
*/
function divide(a,b){
    if(b===0)
        throw new Error("Cannot divide by zero!");
    else{
       return a/b;
    }
}
try{
    console.log("Quotient : ",divide(10,2));
    console.log("Quotient : ",divide(10,0));
}
catch(err){
    console.log("Error occured : ",err.message);
}
console.log("Program completed");

/*
Exercise 2 — Promise Failure Handling
Intermediate
Create a function fetchUser() that returns a Promise.
- After 1 second, reject the Promise with new Error("Failed to fetch user").
- Create an async function displayUser().
- Use try/catch with await fetchUser().
- In catch, print the error message.
- In finally, print "User request completed".
Expected output:
Error: Failed to fetch user
User request completed
*/

function fetchUser(){
    return new Promise((resolve,reject)=>{
         setTimeout(()=>{
reject(new Error("Failed to fetch user"));

         },1000)
        
       
    })
    
    
}
async function displayUser(){
    try{
        await fetchUser();
    }
    catch(mes){
        console.log("Error : ",mes.message);
    }
    finally{
        console.log("User request completed");
    }
}

displayUser();

/*
Exercise 3 — Order Processing with Error Handling
Intermediate
Reuse the order processing concept from our previous session.

Create:
- getProduct() → resolves with { name: "Laptop", price: 50000 } after 2 seconds.
- getDiscount() → resolves with 10 after 1 second.
- calculateOrder() → awaits both and calculates the final price.
Now add error handling:
- If product price is less than or equal to zero, throw new Error("Invalid product price").
- Handle errors using try/catch.
- Use finally to print "Order processing finished".
Test both valid and invalid product prices.
*/

async function getProduct(price=50000){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve({name : "Laptop", price : price});
        },2000)
    })
}

async function getDiscount(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(10);
        },1000)
    })
}

async function calculateOrder(price){
    try{
        const product = await getProduct(price);
        const discount = await getDiscount();
        if(product.price<=0)
            throw new Error("Invalid product price");
        else{
            const finalPrice = product.price*(100-discount)/100;
            console.log("Final Price : ",finalPrice);
        }
    }
    catch(err){
        console.log("Error : ",err.message);
    }
    finally{
        console.log("Order processing finished");
    }

}

calculateOrder(0);
calculateOrder(70000);