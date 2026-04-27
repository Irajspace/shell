const readline = require("readline");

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
    for(let i=0;i<allowed.length; i++)
    {
      if(allowed[i]===text)
      {
        console.log(`${text} is a shell builtin`);
        rl.prompt();
        return;
        
      }
    }
    console.log(`${text}: not found`)
    rl.prompt();

    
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