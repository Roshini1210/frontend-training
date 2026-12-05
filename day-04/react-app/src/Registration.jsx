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

    

  return (
    <div>
        <form >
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
        </form>
        <h2>Name : {value.name}</h2>
        <h2>Email : {value.email}</h2>
        <h2>Department : {value.department}</h2>
    </div>
  )
}

export default Registration;