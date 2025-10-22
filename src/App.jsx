import "./App.css"
import Button from "./Components/Button"
import H1 from "./Components/H1"



const App =()=>{
  return(
   <div>
    <div>
      <H1 headings="PREAMBLE"/>
    
      <Button tittle="Enter" />
      <hr />

    </div>

     <div>
      <H1 headings="CHAPTER-1"/>
    
      <Button tittle="Submit" />
      <hr />

    </div>

     <div>
      <H1 headings="CHAPTER-2"/>
    
      <Button tittle="Sign-Up" />
      <hr />

    </div>


    

   </div>
  )
}

export default App