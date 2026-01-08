let gameseq=[];
let userseq=[];
let btns=["red" , "yellow" , "green" , "purple"];

let started=false;
let level= 0;
let h3=document.querySelector('h3');

document.addEventListener("keypress" , function(){
    if(started==false){
        console.log("game started");
        started=true;
        levelup();
    }
});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove('flash')
    }, 250);

}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove('userflash')
    }, 250);

}


function levelup(){
    userseq=[];
    level++;
    h3.innerText=`level ${level}`
    let randidx=Math.floor(Math.random()*3);
    let randcolor=btns[randidx];
    randBtn=document.querySelector(`.${randcolor}`);
    gameseq.push(randcolor);
    console.log(gameseq);

    gameFlash(randBtn);
}
    function checkAns(idx){
        if(userseq[idx] == gameseq[idx]){
            if(userseq.length == gameseq.length){
                setTimeout(levelup , 500)
            }

        }
        else{
            h3.innerHTML=`game over! your score was <b>${level}</b><br> press any key to start`;
            document.querySelector('body').style.backgroundColor="red";
            setTimeout(function(){
                 document.querySelector('body').style.backgroundColor="white";
            },150);
            reset();
        }

    }

function btnPress(){
    let btn=this;
    console.log(this);
    userFlash(btn);

    usercolor=btn.getAttribute("id");
   userseq.push(usercolor);
   checkAns(userseq.length-1);
}

let allBtns=document.querySelectorAll('.btn');
for(btn of allBtns){
    btn.addEventListener("click" , btnPress);
}
function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}