const picker = document.getElementById("picker");
const trigger = document.getElementById("picker-trigger");
const popup = document.getElementById("picker-popup");
const dateText = document.getElementById("selected-date");
const timeText = document.getElementById("selected-time");
const monthSelect = document.getElementById("month-select");
const yearSelect = document.getElementById("year-select");
const daysContainer = document.getElementById("calendar-days");
const hourSelect = document.getElementById("hour-select");
const minuteSelect = document.getElementById("minute-select");
const periodButtons = [...document.querySelectorAll("[data-period]")];

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
let selected = new Date(2026, 7, 4, 18, 0);
let viewMonth = new Date(selected.getFullYear(), selected.getMonth(), 1);

function pad(value){return String(value).padStart(2,"0");}
function formatDate(date){return date.toLocaleDateString("en-US",{month:"short",day:"2-digit",year:"numeric"});}
function formatTime(date){let h=date.getHours()%12||12;return `${pad(h)} : ${pad(date.getMinutes())} ${date.getHours()>=12?"PM":"AM"}`;}

function buildSelects(){
  MONTHS.forEach((month,index)=>monthSelect.add(new Option(month,index)));
  for(let year=2020;year<=2035;year++)yearSelect.add(new Option(year,year));
  for(let h=1;h<=12;h++)hourSelect.add(new Option(pad(h),h));
  for(let m=0;m<60;m++)minuteSelect.add(new Option(pad(m),m));
}
function syncHeader(){
  monthSelect.value=viewMonth.getMonth();
  yearSelect.value=viewMonth.getFullYear();
  let hour=selected.getHours()%12||12;
  hourSelect.value=hour;
  minuteSelect.value=selected.getMinutes();
  let period=selected.getHours()>=12?"PM":"AM";
  periodButtons.forEach(button=>button.classList.toggle("chosen",button.dataset.period===period));
}
function renderCalendar(){
  daysContainer.replaceChildren();
  const year=viewMonth.getFullYear(), month=viewMonth.getMonth();
  const firstDay=new Date(year,month,1).getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const prevMonthDays=new Date(year,month,0).getDate();
  const today=new Date();
  for(let i=0;i<42;i++){
    let day, date, muted=false;
    if(i<firstDay){day=prevMonthDays-firstDay+i+1;date=new Date(year,month-1,day);muted=true;}
    else if(i>=firstDay+daysInMonth){day=i-(firstDay+daysInMonth)+1;date=new Date(year,month+1,day);muted=true;}
    else{day=i-firstDay+1;date=new Date(year,month,day);}
    const button=document.createElement("button");
    button.type="button";button.textContent=day;
    if(muted)button.classList.add("muted");
    if(date.toDateString()===today.toDateString())button.classList.add("today");
    if(date.toDateString()===selected.toDateString())button.classList.add("selected");
    button.setAttribute("aria-label",date.toLocaleDateString("en-US",{dateStyle:"full"}));
    button.addEventListener("click",()=>{
      selected.setFullYear(date.getFullYear(),date.getMonth(),date.getDate());
      viewMonth=new Date(date.getFullYear(),date.getMonth(),1);
      renderCalendar();syncHeader();
    });
    daysContainer.append(button);
  }
  syncHeader();
}
function updateSummary(){
  dateText.textContent=formatDate(selected);
  timeText.textContent=formatTime(selected);
}
function updateTime(){
  let hour=Number(hourSelect.value)%12;
  if(periodButtons.find(b=>b.classList.contains("chosen"))?.dataset.period==="PM")hour+=12;
  selected.setHours(hour,Number(minuteSelect.value),0,0);
  updateSummary();renderCalendar();
}
function openPicker(open){
  popup.hidden=!open;
  picker.classList.toggle("open",open);
  trigger.setAttribute("aria-expanded",String(open));
}
trigger.addEventListener("click",()=>openPicker(popup.hidden));
document.getElementById("prev-month").addEventListener("click",()=>{viewMonth.setMonth(viewMonth.getMonth()-1);renderCalendar();});
document.getElementById("next-month").addEventListener("click",()=>{viewMonth.setMonth(viewMonth.getMonth()+1);renderCalendar();});
monthSelect.addEventListener("change",()=>{viewMonth.setMonth(Number(monthSelect.value));renderCalendar();});
yearSelect.addEventListener("change",()=>{viewMonth.setFullYear(Number(yearSelect.value));renderCalendar();});
hourSelect.addEventListener("change",updateTime);
minuteSelect.addEventListener("change",updateTime);
periodButtons.forEach(button=>button.addEventListener("click",()=>{
  periodButtons.forEach(b=>b.classList.toggle("chosen",b===button));updateTime();
}));
document.getElementById("today-btn").addEventListener("click",()=>{
  const now=new Date();selected.setFullYear(now.getFullYear(),now.getMonth(),now.getDate());
  viewMonth=new Date(now.getFullYear(),now.getMonth(),1);renderCalendar();updateSummary();
});
document.getElementById("now-btn").addEventListener("click",()=>{
  selected=new Date();viewMonth=new Date(selected.getFullYear(),selected.getMonth(),1);
  renderCalendar();updateSummary();
});
document.getElementById("done-btn").addEventListener("click",()=>{updateSummary();openPicker(false);});
document.addEventListener("click",event=>{if(!picker.contains(event.target))openPicker(false);});
document.addEventListener("keydown",event=>{if(event.key==="Escape")openPicker(false);});

buildSelects();
renderCalendar();
updateSummary();

// Keep the native browser picker in sync when it is used.
document.getElementById("basic-datetime").addEventListener("change",event=>{
  if(!event.target.value)return;
  const value=new Date(event.target.value);
  if(!Number.isNaN(value.getTime())){
    selected=value;viewMonth=new Date(value.getFullYear(),value.getMonth(),1);
    renderCalendar();updateSummary();
  }
});
