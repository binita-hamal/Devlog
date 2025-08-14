import './App.css'
import React,{useState} from "react";
import Navbar from './components/Navbar'
import LogForm from './components/LogForm'
import LogList from './components/LogList'
import Github from './components/Github';
import SyncGithub from './components/SyncGithub';


function App() {
  const[activeSection,setActiveSection] = useState("logs")

  //to track the logs
  const [logs,setLogs] = useState([])

  function addLog(log){
    setLogs([...logs,log])
  }
 

  const[search,setSearch] = useState("")

  return (
    <>
      <Navbar setActiveSection={setActiveSection}/>

      <div>
      {activeSection === "logs" && <LogList
      logs={logs} search={search} setSearch={setSearch}
       />}
        {activeSection === "addLogs" && <LogForm 
        onAddLog={addLog}

        />}
        {activeSection === "syncGithub" && <SyncGithub />}
      </div>


{/* 
      {showLogsList ? <LogList logs={logs}
      search={search}
      setSearch={setSearch}
  
        
      /> : <LogForm onAddLog={addLog}/>} */}


      <Github/>

      {/* <Test/> */}
    
    </>
  )
}

export default App
