/*
Exercise 1 — Fetch and Display User Details (Beginner)
1. Fetch users from the JSONPlaceholder API.
2. Check whether the response is successful using response.ok.
3. Convert the response into JSON.
4. Display only the name, email, and city of each user.
5. Use map() to transform the data.
*/

/*
Exercise 2 — Filter Users (Intermediate)
1. Fetch all users.
2. Filter users whose city is "Gwenborough".
3. Display their names and email addresses.
4. Handle errors using try/catch.

*/

/*
Exercise 4 — Challenge: User Data Processing
Fetch all users and create a new array containing:
- User name
- Email
- City
- Company name
Then filter users who belong to the city "Gwenborough".
*/

async function getUser() {
   try {
        const userResponse = await fetch("https://jsonplaceholder.typicode.com/users");
        if (userResponse.ok === false)
            throw new Error(`HTTP error : ${userResponse.status}`);
        const user = await userResponse.json();
        const userDetails = user.map((user)=>{
            return {
            
                name : user.name,
                email : user.email,
                city : user.address.city
            }
        });
        console.log(userDetails);

        //EXERCISE 2

        console.log("Exercise 2 \n");
        const GwenboroughCity = user.filter(user=>user.address.city==="Gwenborough").map(user=>({
            name : user.name,
            email : user.email
        }));
        console.log("Gwenborough citizens \n",GwenboroughCity);

        //EXERCISE 4

        console.log("Exercise 4 \n");

        const processedUsers = user
        .map(user=>({
            UserName : user.name,
            Email : user.email,
            City : user.address.city,
            CompanyName : user.company.name
        }))
        .filter(user=>user.address.city==="Gwenborough");
        console.log("Exercise 4 PROCESSED USERS\n",processedUsers)
        
    }
    catch(err){
        console.log("Error : ",err.message)
    }
}
getUser();

/*
Exercise 3 — Complete API Error Handling (Intermediate)
Create a function getPosts().

Requirements:

1. Fetch posts from:

https://jsonplaceholder.typicode.com/posts
2. Check response.ok.
3. If the response is unsuccessful, throw an error containing the HTTP status.
4. Parse the response into JSON.
5. Display the total number of posts.
6. Handle errors using try/catch.
7. Use finally to print "Post request completed".
*/

async function getPosts(){
    try{
        const postResponse = await fetch("https://jsonplaceholder.typicode.com/posts");
        if(postResponse.ok===false)
            throw new Error(`HTTP error : ${userResponse.status}`);
        const posts = await postResponse.json();
        console.log("Total number of posts : ",posts.length);
        
    }
    catch(err)
    {
        console.log("Error : ",err.message)
    }
    finally{
        console.log("Post request completed");
    }
}
getPosts();