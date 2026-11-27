const questions = [
 {key:"full_name",label:{hi:"पूरा नाम",en:"Full name"},q:{hi:"आपका पूरा नाम क्या है?",en:"What is your full name?"},prompt:{hi:"कृपया अपना पूरा नाम बताइए।",en:"Please tell me your full name."},placeholder:{hi:"जैसे: राहुल शर्मा",en:"Example: Rahul Sharma"}},
 {key:"date_of_birth",label:{hi:"जन्म तिथि",en:"Date of birth"},q:{hi:"आपकी जन्म तिथि क्या है?",en:"What is your date of birth?"},prompt:{hi:"अपनी जन्म तिथि दिन, महीना और साल के साथ बताइए।",en:"Tell me your date of birth, including day, month and year."},placeholder:{hi:"जैसे: 15 अगस्त 2005",en:"Example: 15 August 2005"}},
 {key:"mobile",label:{hi:"मोबाइल नंबर",en:"Mobile number"},q:{hi:"आपका मोबाइल नंबर क्या है?",en:"What is your mobile number?"},prompt:{hi:"अपना दस अंकों का मोबाइल नंबर बताइए।",en:"Please tell me your 10-digit mobile number."},placeholder:{hi:"जैसे: 9876543210",en:"Example: 9876543210"}},
 {key:"state",label:{hi:"राज्य",en:"State"},q:{hi:"आप किस राज्य में रहते हैं?",en:"Which state do you live in?"},prompt:{hi:"अपने राज्य का नाम बताइए।",en:"Please tell me your state."},placeholder:{hi:"जैसे: मध्य प्रदेश",en:"Example: Madhya Pradesh"}},
 {key:"district",label:{hi:"जिला",en:"District"},q:{hi:"आपका जिला कौन सा है?",en:"Which district do you live in?"},prompt:{hi:"अपने जिले का नाम बताइए।",en:"Please tell me your district."},placeholder:{hi:"जैसे: भोपाल",en:"Example: Bhopal"}},
 {key:"annual_income",label:{hi:"परिवार की सालाना आय",en:"Annual family income"},q:{hi:"आपके परिवार की सालाना आय कितनी है?",en:"What is your family's annual income?"},prompt:{hi:"अपने परिवार की लगभग सालाना आय रुपये में बताइए।",en:"Tell me your approximate annual family income in rupees."},placeholder:{hi:"जैसे: 120000 रुपये",en:"Example: 120000 rupees"}},
 {key:"institution",label:{hi:"स्कूल या कॉलेज",en:"School or college"},q:{hi:"आपके स्कूल या कॉलेज का नाम क्या है?",en:"What is the name of your school or college?"},prompt:{hi:"अपने स्कूल या कॉलेज का नाम बताइए।",en:"Please tell me the name of your school or college."},placeholder:{hi:"जैसे: शासकीय महाविद्यालय भोपाल",en:"Example: Government College Bhopal"}},
 {key:"course",label:{hi:"कोर्स या कक्षा",en:"Course or class"},q:{hi:"आप कौन सा कोर्स या कक्षा पढ़ रहे हैं?",en:"Which course or class are you studying?"},prompt:{hi:"अपने कोर्स या कक्षा का नाम बताइए।",en:"Please tell me your course or class."},placeholder:{hi:"जैसे: बीटेक कंप्यूटर साइंस, दूसरा वर्ष",en:"Example: BTech Computer Science, second year"}}
];
const copy = {
 hi:{form:"छात्रवृत्ति आवेदन",desc:"एक नमूना छात्रवृत्ति फॉर्म।",step:"चरण",assistant:"FillAuto सहायक",answer:"आपका जवाब",mic:"बोलने के लिए माइक दबाएँ",micHelp:"आपका जवाब अपने आप टेक्स्ट में बदलेगा। जरूरत हो तो आप टाइप भी कर सकते हैं।",ready:"तैयार",listening:"सुन रहा है",stop:"रोकें",back:"पीछे",next:"आगे बढ़ें →",review:"अपने जवाब जाँचें",reviewDesc:"आवेदन बनाने से पहले सभी जानकारी जाँच लें।",confirm:"मैंने सभी जानकारी जाँच ली है और इसकी पुष्टि करता/करती हूँ।",edit:"जवाब बदलें",generate:"डेमो आवेदन बनाएँ →",required:"कृपया इस सवाल का जवाब दें।",mobile:"कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।",unsupported:"इस ब्राउज़र में voice input उपलब्ध नहीं है। Chrome या Edge में खोलें, या जवाब टाइप करें।",micDenied:"माइक्रोफ़ोन की अनुमति नहीं मिली। Browser settings में अनुमति दें या जवाब टाइप करें।",saved:"डेमो आवेदन बन गया। यह किसी सरकारी पोर्टल पर जमा नहीं हुआ है।",summary:"आपके जवाब इस प्रकार हैं। कृपया ध्यान से सुनें।"},
 en:{form:"Scholarship application",desc:"A sample scholarship application form.",step:"STEP",assistant:"FillAuto assistant",answer:"Your answer",mic:"Tap the microphone to speak",micHelp:"Your speech will be converted into text. You can also type your answer.",ready:"READY",listening:"LISTENING",stop:"Stop",back:"Back",next:"Continue →",review:"Review your answers",reviewDesc:"Check all information before generating the demo application.",confirm:"I have reviewed these details and confirm they are correct.",edit:"Edit answers",generate:"Generate demo application →",required:"Please answer this question.",mobile:"Please enter a valid 10-digit mobile number.",unsupported:"Voice input is not available in this browser. Try Chrome or Edge, or type your answer.",micDenied:"Microphone permission was not granted. Allow access in browser settings or type your answer.",saved:"Demo application created. It has not been submitted to any government portal.",summary:"Here are your answers. Please listen carefully."}
};
let language="hi", index=0, answers={}, recognition=null, isListening=false;
const $=id=>document.getElementById(id);
function speechLocale(){return language==="hi"?"hi-IN":"en-IN";}
function speak(text){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=speechLocale();u.rate=.88;window.speechSynthesis.speak(u);}
function stopRecognition(){if(recognition&&isListening){try{recognition.stop()}catch(e){}}}
function renderSteps(){
 $("steps").innerHTML=questions.map((q,i)=>`<li class="${i===index?'active':i<index?'done':''}"><span class="step-number">${i<index?'✓':i+1}</span>${q.label[language]}</li>`).join("");
}
function render(){
 const q=questions[index], t=copy[language];
 $("form-name").textContent=t.form;$("form-desc").textContent=t.desc;
 $("step-count").textContent=`${t.step} ${index+1} OF ${questions.length}`;
 $("counter").textContent=`${index+1}/${questions.length}`;
 $("question-title").textContent=q.q[language];
 $("question-subtitle").textContent=language==="hi"?"":(q.q.hi);
 $("assistant-name").textContent=t.assistant;$("assistant-prompt").textContent=q.prompt[language];
 $("answer").placeholder=q.placeholder[language];$("answer").value=answers[q.key]||"";
 $("back").textContent=t.back;$("back").disabled=index===0;
 $("next").textContent=index===questions.length-1?(language==="hi"?"जवाब जाँचें →":"Review answers →"):t.next;
 $("mic-title").textContent=t.mic;$("mic-help").textContent=t.micHelp;$("voice-status").textContent=t.ready;
 $("answer").previousElementSibling.textContent=t.answer;
 renderSteps();
}
function setLanguage(next){
 stopRecognition();language=next;
 $("hindi-btn").classList.toggle("active",language==="hi");
 $("english-btn").classList.toggle("active",language==="en");
 render();
}
function initRecognition(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){$("compat-note").textContent=copy[language].unsupported;$("mic-btn").disabled=true;return null;}
 const r=new SR();r.continuous=false;r.interimResults=true;r.maxAlternatives=1;
 r.onstart=()=>{isListening=true;$("mic-btn").classList.add("listening");$("mic-title").textContent=language==="hi"?"सुन रहा है…":"Listening…";$("voice-status").textContent=copy[language].listening;};
 r.onresult=e=>{let finalText="", interim="";for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)finalText+=e.results[i][0].transcript;else interim+=e.results[i][0].transcript;}if(finalText){$("answer").value=($("answer").value+" "+finalText).trim();answers[questions[index].key]=$("answer").value;}else if(interim){$("answer").placeholder=interim;}};
 r.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed")$("error").textContent=copy[language].micDenied;else if(e.error!=="no-speech"&&e.error!=="aborted")$("error").textContent=e.error;};
 r.onend=()=>{isListening=false;$("mic-btn").classList.remove("listening");$("mic-title").textContent=copy[language].mic;$("voice-status").textContent=copy[language].ready;};
 return r;
}
function toggleMic(){
 if(!recognition)recognition=initRecognition();
 if(!recognition)return;
 if(isListening){recognition.stop();return;}
 $("error").textContent="";recognition.lang=speechLocale();
 try{recognition.start();}catch(e){$("error").textContent="Could not start microphone. Try again.";}
}
function validate(value,q){
 if(!value.trim())return copy[language].required;
 if(q.key==="mobile"&&!/^\+?\d[\d\s-]{8,14}$/.test(value.trim()))return copy[language].mobile;
 return "";
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showReview(){
 $("question-card").classList.add("hidden");$("review-card").classList.remove("hidden");
 $("review-title").textContent=copy[language].review;$("review-description").textContent=copy[language].reviewDesc;
 $("confirm-label").textContent=copy[language].confirm;$("edit").textContent=copy[language].edit;$("generate").textContent=copy[language].generate;
 $("review-items").innerHTML=questions.map(q=>`<div class="review-item"><small>${q.label[language]}</small><strong>${escapeHtml(answers[q.key]||"")}</strong></div>`).join("");
 $("confirm").checked=false;$("generate").disabled=true;$("result").classList.add("hidden");
 speak(copy[language].summary+" "+questions.map(q=>q.label[language]+": "+answers[q.key]).join(". "));
 $("review-card").scrollIntoView({behavior:"smooth",block:"start"});
}
$("hindi-btn").addEventListener("click",()=>setLanguage("hi"));
$("english-btn").addEventListener("click",()=>setLanguage("en"));
$("mic-btn").addEventListener("click",toggleMic);
$("read-question").addEventListener("click",()=>speak(questions[index].prompt[language]));
$("answer").addEventListener("input",e=>answers[questions[index].key]=e.target.value);
$("next").addEventListener("click",()=>{
 stopRecognition();const q=questions[index],v=$("answer").value.trim(),err=validate(v,q);
 if(err){$("error").textContent=err;return;}answers[q.key]=v;
 if(index<questions.length-1){index++;render();speak(questions[index].prompt[language]);}else showReview();
});
$("back").addEventListener("click",()=>{answers[questions[index].key]=$("answer").value;index=Math.max(0,index-1);render();});
$("edit").addEventListener("click",()=>{$("review-card").classList.add("hidden");$("question-card").classList.remove("hidden");index=0;render();});
$("confirm").addEventListener("change",e=>$("generate").disabled=!e.target.checked);
$("read-summary").addEventListener("click",()=>speak(copy[language].summary+" "+questions.map(q=>q.label[language]+": "+answers[q.key]).join(". ")));
$("generate").addEventListener("click",async()=>{
 const payload={language:speechLocale(),...answers,confirmed:true};$("generate").disabled=true;
 try{
  const response=await fetch("/api/applications",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  const result=await response.json();if(!response.ok)throw new Error(result.detail||"Unable to create demo application.");
  $("result").classList.remove("hidden");$("result").innerHTML=`<strong>✓ ${copy[language].saved}</strong><br><button class="btn secondary" id="print" type="button" style="margin-top:10px">Print / Save as PDF</button>`;
  $("print").addEventListener("click",()=>window.print());speak(copy[language].saved);
 }catch(e){$("result").classList.remove("hidden");$("result").textContent=e.message;}
 finally{$("generate").disabled=!$("confirm").checked;}
});
render();
