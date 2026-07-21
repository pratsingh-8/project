

const inp = document.getElementById('inp1');
const bt = document.getElementById('btn');
// const cir1=document.getElementById('c1');
// const cir2=document.getElementById('c2');
// const cir3=document.getElementById('c2');
// const bigcir=document.querySelector('.c');
const cs= document.getElementById('csmain');
const cir=[document.getElementById('c1'),document.getElementById('c2'),document.getElementById('c3')];



// for checking is username is correct or not
function check(username){
    if(username === ""){
        alert("please enter the username");
        return false;
    }
    else{
        const regex=/^[a-zA-Z0-9_]+$/
        if(!regex.test(username)){
            alert("Invalid user id");
            return false;
        }
        return regex.test(username);
    }
} 
// calculation 
function cal(jdata){
    let a=['totalEasy','totalHard','totalMedium'];
    let b =['easySolved','mediumSolved','hardSolved'];
    let c=['easy','medium','hard'];
    for(let i=0;i<a.length;i++){
        let to=jdata[a[i]];
        let ou=jdata[b[i]];
        cir[i].innerHTML=`<p>${ou}/${to}<br>${c[i]}</p>`;
        let cal=(ou/to)*100;
        cir[i].style.background=`conic-gradient(rgb(10, 140, 10) ${cal}%,rgb(0, 0, 0) 0%)`;
    }


}
// fetch data
async function getdata(data) {
    try{
        bt.textContent="searching";
        bt.disabled = true;
        const url=`https://alfa-leetcode-api.onrender.com/${data}/profile`;
        const d = await fetch(url);
        const jdata = await d.json();
        bt.textContent="click me"
        bt.disabled=false;
        cal(jdata);
    }
    catch(error){
        throw new error("kuch toh dikkat hai");
    }
    
}
// for clicking 
bt.addEventListener('click',(event)=>{
    const data = inp.value;
   console.log(event);
   
    //console.log(data);
    if(check(data)){
        getdata(data);
    }
    
})