const readline = require("readline");
const fs=require("fs").promises
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});


rl.setPrompt("$ ");
rl.prompt();
rl.on("line",(answer)=>{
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
      const path=process.env.PATH.split(path.delimiter);
      for (let dirs of path)
      {
        const fullPath=path.join(dir,text);
        async function check()
        {
          await fs 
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