import React,{useState,useEffect} from 'react'
import axios from 'axios'
function RepoList() {

    const[repos,setRepos] = useState([])

    // useEffect(()=>{
    //     const urlParameters = new URLSearchParams(window.location.search);
    //     const connected = urlParameters.get("connected")

    //     if(connected){
    //         axios.get("http://localhost:5000/repos")
    //         .then((res)=>{
    //             setRepos(res.data.repos)
    //         })
    //         .catch((err)=> console.error(err))
    //     }



    // },[]);




    useEffect(() => {


        console.log("URL Search Params:", window.location.search); // Debugging


        const params = new URLSearchParams(window.location.search);
        const connected = params.get("connected");
      
        if (connected) {
          axios
            .get("http://localhost:5000/repos")
            .then((res) => setRepos(res.data.repos))
            .catch((err) => console.error(err));
        }
      }, []);
      


  return (
    <div>
      <h2>Your github repositories</h2>

      <ul>
        {repos.map((repo)=>(
            <li key={repo.id}>
            <h3>{repo.name}</h3>
            <p>Last updated: {new Date(repo.updated_at).toLocaleString()}</p>

            </li>
        ))}
      </ul>
    </div>
  )
}

export default RepoList
