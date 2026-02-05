let ans = confirm("shall we play a game mapla?");
if(ans){
    let usr = prompt("rock? paper? scissor?");
    let cop = Math.floor(Math.random()*3+1);
    if (usr != null) {
    usr = usr.toLowerCase().trim();
    }
    let res = (cop===1) ? "rock" : (cop===2) ? "paper" : "scissor";
    if((usr === "rock")||usr === ("paper") || usr ===("scissor")){
        let fin = 
        usr === res
        ? "Tie!!" 
        : res === "paper" && usr === "rock"
        ? "i won! looser"
        : res === "rock" && usr === "scissor"
        ? "i won! looser"
        : res === "scissor" && usr === "paper"
        ? "i won! looser"
        : "you won princess, i love you <3"  
        ans = confirm(fin);
        let again = confirm("inor aata poduvoma?");
        again ? location.reload() : confirm("apo kelambalam, bye!");
    }
    else{
        ans = confirm("kandadha poda koodadhu ^_^");
        ans? location.reload() : location.reload();
    }
}
else{
    ans = confirm(" ser kelambu bye!")
}