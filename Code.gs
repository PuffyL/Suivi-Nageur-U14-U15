/**
 * Google Apps Script backend for Suivi Nageur
 */
const CONFIG={SHEET_NAME:'Données'};

function getSheet_(){
  const ss=SpreadsheetApp.getActive();
  let sh=ss.getSheetByName(CONFIG.SHEET_NAME);
  if(!sh){
    sh=ss.insertSheet(CONFIG.SHEET_NAME);
    sh.appendRow(['Timestamp','Nom','Équipe','Date','Type séance','Durée (min)',
      'RPE','Charge','Sommeil (h)','Fatigue','Courbatures','Stress',
      'Humeur','Score bien-être (%)','Douleurs','Commentaires']);
  }
  return sh;
}
function doPost(e){
  try{
    const data=JSON.parse(e.postData.contents);
    const sh=getSheet_();
    const ts=new Date();
    const row=[ts,data.athleteName||'',data.team||'',data.date||'',data.sessionType||'',
      Number(data.durationMin||0),Number(data.rpe||0),Number(data.sessionLoad||0),
      Number(data.sleepHours||0),Number(data.fatigue||0),Number(data.soreness||0),
      Number(data.stress||0),Number(data.mood||0),Number(data.wellnessScore||0),
      data.painNotes||'',data.comments||''];
    sh.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  }catch(err){
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}
function doGet(){return ContentService.createTextOutput(JSON.stringify({status:'ok'})).setMimeType(ContentService.MimeType.JSON);}
