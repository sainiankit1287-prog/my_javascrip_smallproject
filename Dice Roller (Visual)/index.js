function rollDice(){
    const numOfDice=document.getElementById("numOfDice");
    const diceResult = document.getElementById("diceResult");
    const diceImage= document.getElementById("diceImage");
    const values=[];
    const image=[];


    for(let i=0;i<Number(numOfDice.value);i++){
        const value=Math.floor(Math.random()*6)+1;
        values.push(value);
        image.push(`<img src="photo/${value}.png" alt="Dice ${value}">`);
    }
    diceResult.textContent=`dice:${values.join(',')}`;
    diceImage.innerHTML=image.join('');   
}