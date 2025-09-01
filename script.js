const WEB_APP_URL = https://script.google.com/macros/s/AKfycbxEBeygB9nW1gK9Mwisesdu-tmxfs3-ZqOM7tRP-WespZ-MRvNtfAkPOM7k28YlKtzfoA/exec;

const $ = (q)=>document.querySelector(q);

function computeSessionLoad(){
  const rpe = parseFloat($("#rpe").value||0);
  const dur = parseFloat($("#durationMin").value||0);
  $("#sessionLoad").value=Math.round(rpe*dur);
}
function computeWellnessScore(){
  const sleep=parseFloat($("#sleepHours").value||0);
  const fatigue=parseFloat($("#fatigue").value||0);
  const soreness=parseFloat($("#soreness").value||0);
  const stress=parseFloat($("#stress").value||0);
  const mood=parseFloat($("#mood").value||0);
  const sleepScore=Math.min(5,(sleep/8)*5);
  const score=((sleepScore+fatigue+soreness+stress+mood)/25)*100;
  $("#wellnessScore").value=Math.round(score);
}
function setStatus(msg,ok=false){
  const el=$("#status");el.textContent=msg;el.style.color=ok?"#22c55e":"#f59e0b";
}

window.addEventListener("load",()=>{
  ["rpe","durationMin"].forEach(id=>$("#"+id).addEventListener("input",computeSessionLoad));
  ["sleepHours","fatigue","soreness","stress","mood"].forEach(id=>$("#"+id).addEventListener("input",computeWellnessScore));
});

document.getElementById("monitoringForm").addEventListener("submit",async(e)=>{
  e.preventDefault();
  const payload={
    athleteName:$("#athleteName").value.trim(),
    team:$("#team").value,
    date:$("#date").value,
    sessionType:$("#sessionType").value,
    durationMin:Number($("#durationMin").value||0),
    rpe:Number($("#rpe").value||0),
    sessionLoad:Number($("#sessionLoad").value||0),
    sleepHours:Number($("#sleepHours").value||0),
    fatigue:Number($("#fatigue").value||0),
    soreness:Number($("#soreness").value||0),
    stress:Number($("#stress").value||0),
    mood:Number($("#mood").value||0),
    wellnessScore:Number($("#wellnessScore").value||0),
    painNotes:$("#painNotes").value.trim(),
    comments:$("#comments").value.trim()
  };
  try{
    const res=await fetch(WEB_APP_URL,{method:"POST",mode:"cors",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
    if(!res.ok) throw new Error("HTTP "+res.status);
    setStatus("Envoyé avec succès ✅",true);
  }catch(err){
    setStatus("Erreur d'envoi : "+err,false);
  }
});
