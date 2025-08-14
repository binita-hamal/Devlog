import React,{useState} from 'react'

function RepoCard() {
    const [repos,setRepos] = useState([])

    fetch('http://localhost:5000/auth/github/callback?code=2615fa0ee55888679fdd').then(res=>res.json()).then(data=> setRepos(data.repos))

    return (
    <div>
    {repos.map(r =>(
        <div key={r.id}>
        <h3>{r.name}</h3>
        <p>{r.description}</p>
        <p>Last updated: {new Date(r.updated_at).toLocaleDateString()}</p>
        </div>
    ))}
      
    </div>
  )
}

export default RepoCard
