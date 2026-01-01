import React, { useEffect, useState } from 'react'
import { useParams ,Link,useNavigate} from 'react-router-dom'

function ViewStory() {
    const {id,tot}=useParams();
    const {story,setStory}=useState(null)
    //const navigate=useNavigate();
    useEffect(()=>{
        fetch(`http://localhost:3000/story/${id}`)
        .then(res => res.json())
        .then(data => setStory(data))
        .catch(err => console.log(err))                                            
    },[id]);
    if (id > tot || id <= 0){
      Navigate('/');

    }
        

  return (
    <div>
        {story? <div className='d-flex justify-content-center algin-iteams-center'>
          <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
          <img className='vh-100' src={story.image} alt="story"/></div>:<div>loading</div>}
         <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-circle-fill"></i></Link> 
    </div>
    

  )
}

export default ViewStory