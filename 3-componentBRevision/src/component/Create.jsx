import React from 'react'

const Create = (props) => {

    // const [username, setusername] = useState("")
    // const [userage, setuserage] = useState(Number)

    let username=props.username;
    let setusername=props.setusername;
    let userage=props.setuserage;
    let setuserage=props.setuserage;
    
    let newusers=[]; 
    
    function haldlesubmit(e){
        e.preventDefault();
        let p={
        username,
        userage,
        }
        newusers.push(p);
        console.log(p);
        console.log(newusers);
    }
    return (
        <div>
            <h1>User Details</h1>
            <form onSubmit={haldlesubmit}>
                <label htmlFor="name">Full Name:</label>
                <input
                    id='name'
                    type="text"
                    placeholder='Full Name'
                    value={username}
                    onChange={(event) => {
                        setusername(event.target.value)
                    }}
                />

                <br />
                <br />

                <label htmlFor="age">Age:</label>
                <input
                    id='age'
                    type="number"
                    placeholder='Age'
                    value={userage}
                    onChange={(event) => {
                        setuserage(event.target.value);
                    }}
                />
                <br />
                <br />
                <button type="submit" >Submit</button>
            </form>
        </div>
    )
}

export default Create