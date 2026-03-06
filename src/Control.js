import React from "react";


function Delete(){
    return (
        <div>
            <label for='textbox'>Text Box</label>
            <input type="textbox" id="textbox"></input>
            <button>Delete</button>
        </div>
    )
}



function Controls(){
    return (
        <div>
            <Delete />
            <button>Sort by Group</button>
            <button>Sort by ID</button>
            <button>Grid/List</button>

        </div>
    );
}


export default Controls;