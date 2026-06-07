import { useEffect, useState } from "react"
import axios from "axios";
import "./Day4.css";
const Day4Assignment=()=>{
    const[user,SetUser]=useState([]);
    const [load,SetLoad]=useState(true);
    const [error,SetError]=useState(false);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users").then((PosRes)=>{
            const{data}=PosRes;
            SetUser(data);
            SetLoad(false);
        }).catch((err)=>{
        SetError(true);
        SetLoad(false);
        })
    },[]);
    return(
        <>
        {
            user.length==0 ? ( load ?
                (<h2 className="load">Loading....
                <span className="fa fa-spinner fa-spin"></span></h2>): error ?(<h2 className="load">Failed to fetch...</h2>):(
                    <h2 className="load">No data found...</h2>
                )
            ):(
               <>
                <h1 style={{textAlign:"center", color:"red"}}>User Cards</h1>
               <div className="teamCard"> {
                        user.map((element,index)=>{
                            return(<fieldset key={index} className="team" style={{width:"60vh", height:"55vh"
                               }}>
                                <h2 style={{textAlign:"center"}}>🆔Id:{element.id}</h2>
                                  <h2>👤Name: {element.name}</h2>
                                   <h2>🔠UserName: {element.username}</h2>
                                    <h2>📧Email: {element.email}</h2>
                                     <h2>📞Phone No:{element.phone}</h2>
                            </fieldset>)
                        })
                    }
                </div>
                </>
            )
        }
        
        </>
    )
}
export default Day4Assignment;