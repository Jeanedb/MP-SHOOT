// FormSubmit forwards reports without putting Gmail credentials in the game.
const ALPHA_REPORT_EMAIL309='jeanedbourque@gmail.com';
const ALPHA_REPORT_ENDPOINT309='https://formsubmit.co/ajax/'+ALPHA_REPORT_EMAIL309;
let alphaReportSending309=false;
async function alphaSendReport309(){
 const notes=document.getElementById('alphaFeedbackNotes308'),status=document.getElementById('alphaFeedbackStatus308');
 const button=document.getElementById('alphaSend309'),download=document.getElementById('alphaDownload308');
 if(alphaReportSending309)return;
 if(!notes.value.trim()){
  status.textContent='Please describe what happened before sending.';notes.focus();return;
 }
 if(!navigator.onLine){
  status.textContent='You appear to be offline. Your notes are still here. Download the report to send later.';return;
 }
 alphaReportSending309=true;button.disabled=true;button.textContent='SENDING…';
 status.textContent='Sending your report. Please keep this page open.';
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
 try{
  const details=alphaDiagnostics308(),type=document.getElementById('alphaFeedbackType308').value;
  const payload={_subject:'MP SHOOT Alpha V309 / '+type+(details.floor?' / Floor '+details.floor:''),
   name:'MP SHOOT playtester',message:notes.value.trim(),
   game_details:JSON.stringify(details,null,2),_template:'table'};
  const response=await fetch(ALPHA_REPORT_ENDPOINT309,{
   method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
   body:JSON.stringify(payload),credentials:'omit',signal:controller.signal
  });
  if(!response.ok)throw Error('Service returned '+response.status);
  const data=await response.json();
  if(data.success!==true&&data.success!=='true'){
   if(/activat|confirm|verif/i.test(String(data.message))){
    status.textContent='The email service needs the organizer to confirm its activation email. Your notes are still here. Download the report as a backup.';
    return;
   }
   throw Error('Service did not accept the report');
  }
  status.textContent='Report accepted for email forwarding to '+ALPHA_REPORT_EMAIL309+'. Thank you. Your notes remain here if you want to download a copy.';
 }catch(_){
  status.textContent='Could not confirm that the report was sent. Your notes are still here. Try again or download the report and email it to '+ALPHA_REPORT_EMAIL309+'.';
 }finally{
  clearTimeout(timeout);alphaReportSending309=false;button.disabled=false;button.textContent='SEND REPORT';download.disabled=false;
 }
}
const alphaEmailPanel309=document.querySelector('#alphaFeedbackScreen308 .alphaPanel308');
alphaEmailPanel309.querySelector('p').textContent='Send feedback to '+ALPHA_REPORT_EMAIL309+'. The report includes your notes, floor, position, objective, browser and game version.';
alphaEmailPanel309.querySelector('.alphaNote308').textContent='Send Report forwards this information through FormSubmit and needs internet. Download Report saves a local copy you can email later.';
const alphaSendButton309=document.createElement('button');
alphaSendButton309.type='button';alphaSendButton309.id='alphaSend309';alphaSendButton309.className='retroButton primary';alphaSendButton309.textContent='SEND REPORT';
alphaSendButton309.onclick=alphaSendReport309;
const alphaDownloadButton309=document.getElementById('alphaDownload308');
alphaDownloadButton309.classList.remove('primary');alphaDownloadButton309.before(alphaSendButton309);
// The download stays available while a network request is pending.
alphaDownloadButton309.onclick=()=>{
 alphaFeedback308();
 document.getElementById('alphaFeedbackStatus308').textContent='Report prepared for download. You can email the file to '+ALPHA_REPORT_EMAIL309+'.';
};
