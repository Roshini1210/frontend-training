function StudentCard(props){
    return(
        <div>
            <h2>Name : {props.name}</h2>
            <h3>Dept : {props.dept}</h3>
            <h3>Year of Study : {props.year}</h3>
            <h5>College : {props.clg}</h5>
        </div>
    )
}

export default StudentCard;