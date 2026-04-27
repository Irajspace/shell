const readline = require("readline");
const path= require("path")
const fs=require("fs").promises
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});


rl.setPrompt("$ ");
rl.prompt();
rl.on("line",async (answer)=>{
  const allowed=["type","echo","exit"]
  if(answer.startsWith("type "))
  {
    const text=answer.slice(5);
    
      if(allowed.includes(text))
      {
        console.log(`${text} is a shell builtin`)
        rl.prompt();
        return;
        
      }
      const dirpath=process.env.PATH.split(path.delimiter);
      for (let dirs of dirpath)
      {
        const fullPath=path.join(dirs,text);
         try {
       
        await fs.access(fullPath, fs.constants.X_OK);

        console.log(`${text} is ${fullPath}`);
        rl.prompt();
        return; 
      } catch (err) {
        console.log(`${text}: not found`);
         rl.prompt();
      }
    }

      
      
        
      

      
    
   

    
  }
  else if(answer.startsWith("echo "))
  {
    const text = answer.slice(5); 
    console.log(text);
    rl.prompt();
  }
  else if(answer==='exit'){
    rl.close();
  }
  else
  {
     console.log(`${answer}: command not found`)
     rl.prompt();
  }
 
})
rl.on("close",()=>{
  process.exit(0);
})