var restartbtn = document.getElementById("restart_btn");
var cards = document.querySelectorAll('div#cards_container > div');
var clickedbtns=0;
var cardtext=[];
var clickedcards=[];
var lockboard= false;
var cardnoarray = Array.from(cards).map(card =>
    card.querySelector(".card-back").innerText
);

cards.forEach((element)=>{
element.addEventListener('click', function(){
    if (lockboard) 
        return;
     if (element.classList.contains("matched")) 
        return;
     if (clickedcards.includes(element)) 
        return;
   element.classList.add("cardflipping_animation");
    
   clickedbtns+=1;
   cardtext.push(element.innerText);
   clickedcards.push(element);
   if(clickedbtns==2){
    lockboard = true;
       if(cardtext[0]!=cardtext[1]){
      setTimeout(() => {
                    clickedcards.forEach((cardelement) => {
                    cardelement.classList.remove("cardflipping_animation");
                    });
                   reset();
                   lockboard = false;
                     }, 800);
    }
    else{
         clickedcards.forEach((cardelement) => {
                    cardelement.classList.add("matched");
                });
         reset();
         lockboard = false;
    }
   }
});
});
function reset() {
    cardtext = [];
    clickedbtns = 0;
    clickedcards = [];
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
restartbtn.addEventListener("click", function () {
    reset();
    lockboard = false;
    cards.forEach(card => {
        card.classList.remove("cardflipping_animation");
        card.classList.remove("matched");
    });
    setTimeout(()=>{
     var values = [...cardnoarray];
    shuffle(values);
     cards.forEach((card, index) => {
        card.querySelector(".card-back").innerText = values[index];
    });
    }, 600);
   
});


