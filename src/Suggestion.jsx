 import React,{useState,useEffect} from "react";
function Suggestion() {
  const [profile,setProfile]=useState(null);
  const[suggestion,setSuggestion]=useState([]);

  useEffect(()=>{

  fetch("http://localhost:3000/profile")
  .then((res)=> res.json())
  .then((data=>setProfile(data)))
 

  fetch("http://localhost:3000/suggestion")
  .then(res => res.json())
  .then(data =>setSuggestion(data))
  .catch (err => console.log(err));
  },[]);
  const handleFollow= async (id,username){
    axios.post("http://localhost:3000/followers", {"id":id,"userame":username})
    .then(alert('followed'))
    .catch(err => console.log(err))
  }
  return (
    <div>
      <div className="suggestion w-75 m-4">
       {profile ?
      <div className="d-flex">
          <img className=" dp rounded-circle" src={profile.image} alt=" Profile pic"/>
          <h5>{profile.username}</h5>
          <small className="ms-auto text-primary">Swtich</small>
        </div>
        :<p>loading</p>} 
        <div className="d-flex">
          <p>Suggestion for you</p>
          <b className="ms-auto">See all</b>
        </div>
            {suggestion.length > 0 ? (
        <div>
            {suggestion.map((suggestions)=>(
                <div key={suggestions.id}>
                    <div className="d-flex">
                        <img className=" dp rounded-circle" src={suggestions.image} alt=" Profile pic"/>
                        <h5>{suggestions.username}</h5>
                        <a className="text-primary ms-auto"onClick={()=>{handleFollow(suggestion.id,suggestion.username)}}>follow</a>
                    </div>
                </div>    
            ))}  
        </div>
      ) : (
        <div>Loading </div>
      )}
      </div>
    </div>
    
  )
}

export default Suggestion