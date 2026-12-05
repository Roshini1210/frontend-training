import { useState } from "react";

function Registration() {

    const [value,setValue] = useState(
      {
        name : "",
        email : "",
        department : ""
      }
    );
    

    function handleChange(e){
        setValue(
          {
            ...value,
            [e.target.name] : e.target.value
          }
        )
    }

    function handleSubmit(e){
      e.preventDefault();
      console.log("Form submitted!")
    }

    

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input 
            label="name"
            type="text"
            name = "name"
            value = {value.name}
            onChange={handleChange}
             />

             <input type="email"
                    label = "email"
                    name = "email"
                    value = {value.email}
                    onChange = {handleChange} 
              />
              <input type="text"
                    label = "department"
                    name = "department"
                    value = {value.department}
                    onChange = {handleChange} 
              />
              <button type = "submit" onClick={handleSubmit}>Register</button>
        </form>
        <h2>Name : {value.name}</h2>
        <h2>Email : {value.email}</h2>
        <h2>Department : {value.department}</h2>
    </div>
  )
}

export default Registration;