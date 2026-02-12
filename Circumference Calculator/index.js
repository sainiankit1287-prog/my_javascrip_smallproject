const PI=3.1459;
let radius;
let circumference;

document.getElementById("mysubmit").onclick=function(){
    radius=document.getElementById("myradius").value;
    //type casting
    radius = Number(radius);
    circumference=2*PI*radius;
    document.getElementById("myH3").textContent=circumference+"cm"
}

