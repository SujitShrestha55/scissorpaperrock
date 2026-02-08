
let result="";
let computermove="";
function roll(){
    let num = Math.random();
    if( num<1/3)
        {
            computermove='scissor'
        }
    else if (num<2/3) {
        computermove='paper'
        } 
    else {
           computermove='rock'
    }
  
   
    return computermove;
}
function play(a){
    
    computermove=roll();
  
   
    document.querySelector('.result').innerHTML="";
    document.querySelector('h1').innerHTML="";
    document.querySelector('.container').innerHTML=` <div class="imgs">
            <div class="boxa"></div>
            <div class="boxb"></div>
        </div>`;
    setTimeout(function(){
        
      if(a=="rock" && computermove=="rock"){
          document.querySelector('.container').innerHTML=` <div class="imgs">
            <div class="boxr"></div>
            <div class="boxir"></div>
        </div>`;
      }
      if(a=="rock" && computermove=="paper"){
        document.querySelector('.container').innerHTML=` <div class="imgs">
          <div class="boxr"></div>
          <div class="boxip"></div>
      </div>`;
    }
    
    document.querySelector('h1').innerHTML=`You choose ${a} computer choose ${computermove}.`
       
    if(a=="rock" && computermove=="scissor"){
        document.querySelector('.container').innerHTML=` <div class="imgs">
          <div class="boxr"></div>
          <div class="boxis"></div>
      </div>`;
    }
    if(a=="paper" && computermove=="rock"){
        document.querySelector('.container').innerHTML=` <div class="imgs">
          <div class="boxp"></div>
          <div class="boxir"></div>
      </div>`;
    }
    if(a=="paper" && computermove=="paper"){
      document.querySelector('.container').innerHTML=` <div class="imgs">
        <div class="boxp"></div>
        <div class="boxip"></div>
    </div>`;
  }
  if(a=="paper" && computermove=="scissor"){
      document.querySelector('.container').innerHTML=` <div class="imgs">
        <div class="boxp"></div>
        <div class="boxis"></div>
    </div>`;
  }
  if(a=="scissor" && computermove=="rock"){
    document.querySelector('.container').innerHTML=` <div class="imgs">
      <div class="boxs"></div>
      <div class="boxir"></div>
  </div>`;
}
if(a=="scissor" && computermove=="paper"){
  document.querySelector('.container').innerHTML=` <div class="imgs">
    <div class="boxs"></div>
    <div class="boxip"></div>
</div>`;
}
if(a=="scissor" && computermove=="scissor"){
  document.querySelector('.container').innerHTML=` <div class="imgs">
    <div class="boxs"></div>
    <div class="boxis"></div>
</div>`;
}
       },2200);
    

  if(a=='rock' ){
    
    if(a==computermove){
        
        result="It's Draw";
       
   }else if(computermove=="paper"){
       
          result="You Lose!";
    }
    else{
     
        result="You Win!";
    }
  }
  if(a=='paper'){
    
    if(a==computermove){
        
        result="It's Draw";
       
   }else if(computermove=="scissor"){
      
        result="You Lose!";
    }
    else{
      
        result="You Win!";
    }
  }
  if(a=='scissor'){
    
    if(a==computermove){
        
        result="It's Draw";
       
   }else if(computermove=="rock"){
       
        result="You Lose!";
    }
    else{
        
        result="You Win!";
    }
  }
 setTimeout(()=>{
     document.querySelector('.result').innerHTML=`<h1>${result}</h1>
     <div><button onclick="reset();">Play Again</button></div>`
     if(result==="You Win!"){
        document.getElementById("winSound").play();

     } else if(result==="It's Draw"){
        document.getElementById("drawSound").play(); 

     }else{
        document.getElementById("loseSound").play();

     }

 },2500)
  
 

    
}
function reset(){
 
        location.reload(); 
      
    }

