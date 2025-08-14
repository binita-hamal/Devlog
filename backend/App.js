// import express from 'express'
// import axios from 'axios'
// import dotenv from "dotenv";
// import cors from 'cors'
// dotenv.config(); // this reads .env and adds variables to process.env

// const app= express();
// app.use(cors());


// // let userAccessToken=null;




// app.get("/auth/github/callback", async(req,res)=>{
//   const code = req.query.code;
//   const client_id = process.env.GITHUB_CLIENT_ID;
//   const client_secret = process.env.GITHUB_CLIENT_SECRET;


//   try{
//     const tokenResponse = await axios.post(
//         `https://github.com/login/oauth/access_token`,
//         { client_id, client_secret, code },
//         { headers: { Accept: "application/json" } }
//       );
  
//       userAccessToken= tokenResponse.data.access_token;
//       console.log("Access token stored: ",userAccessToken)
  



// //redirect back to the frontend
//       res.redirect("http://localhost:5173?connected=true");


//     } catch (err) {
//         res.status(500).json({ error: "GitHub auth failed" });
//       }
//   });




// app.get("/repos",async(req,res)=>{
//   if(!userAccessToken){
//     return res.status(401).json({error:"Not authenticated"})
//   }

//   try{
//     const userReposFromBackend = await axios.get("https://api.github.com/user/repos",
//     {
//       headers:{
//         Authorization : `token ${userAccessToken}`
//       },
//     }
//     );

//     res.json({repos : userReposFromBackend.data})

//   }
//   catch(err){
//     res.status(500).json({error: "Failed to fetch repos"})
//   }

// })










// app.listen(5000, () => console.log("Backend running on port 5000"));




















import express from 'express'
import axios from 'axios'
import dotenv from "dotenv";
import cors from 'cors'
dotenv.config();

const app = express();
// app.use(cors());

// Use CORS middleware to allow requests from the frontend
app.use(cors({ origin: "http://localhost:5173" }));


let userAccessToken = null;

app.get("/auth/github/callback", async (req, res) => {
  const code = req.query.code;
  const client_id = process.env.GITHUB_CLIENT_ID;
  const client_secret = process.env.GITHUB_CLIENT_SECRET;

  try {
    const tokenResponse = await axios.post(
      `https://github.com/login/oauth/access_token`,
      { client_id, client_secret, code },
      { headers: { Accept: "application/json" } }
    );

    userAccessToken = tokenResponse.data.access_token;
    console.log("Access token stored:", userAccessToken);

    // Redirect browser to frontend
    res.redirect("http://localhost:5173?connected=true");
  } catch (err) {
    console.error(err);
    res.status(500).send("GitHub auth failed");
  }
});

// Fetch repos
app.get("/repos", async (req, res) => {
  if (!userAccessToken) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  try {
    const userReposFromBackend = await axios.get("https://api.github.com/user/repos", {
      headers: { Authorization: `token ${userAccessToken}` },
    });

    res.json({ repos: userReposFromBackend.data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch repos" });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));
