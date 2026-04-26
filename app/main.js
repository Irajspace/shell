const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});


rl.setPrompt("$ ");
rl.prompt();
rl.on("line",(answer)=>{
  if(answer==='exit'){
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