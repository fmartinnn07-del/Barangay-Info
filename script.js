// ===== DATA =====
let officials = [
  {position:"Kapitan"},
  {position:"SK Chairperson"},
  {position:"Kagawad 1"},
  {position:"Kagawad 2"},
  {position:"Kagawad 3"}
];
let blotterData = [];
let pendingRequests = [];
let approvedRequests = [];
let announcements = [];
let suggestions = [];

// ===== DOM ELEMENTS =====
const navLinks = document.getElementById("nav-links");
const content = document.getElementById("content");
const dateDisplay = document.getElementById("date");
const userIcon = document.getElementById("user-icon");

// ===== DATETIME =====
function updateDateTime(){
  const now=new Date();
  const options={ weekday:'long', year:'numeric', month:'long', day:'numeric'};
  dateDisplay.innerText=`${now.toLocaleDateString(undefined,options)} ${now.toLocaleTimeString()}`;
}
updateDateTime(); setInterval(updateDateTime,1000);

// ===== NAV ITEMS =====
const navItems = {
  residente:["Dashboard","Officials","Services","About","Suggestion"],
  admin:["Suggestions","Services Requests","Approved Requests","Blotter","Announcements","Report","Settings"]
};
let adminLoggedIn=false;
let currentUser="residente";

// ===== RENDER NAV =====
function renderNav(user){
  navLinks.innerHTML="";
  let items=navItems[user];
  if(user==="admin" && !adminLoggedIn) items=["Suggestions"];
  items.forEach(item=>{
    const li=document.createElement("li");
    li.innerText=item;
    li.addEventListener("click",()=>loadContent(item,user));
    navLinks.appendChild(li);
  });
}

// ===== LOAD CONTENT =====
function loadContent(item,user){
  content.innerHTML="";
  // Resident Dashboard
  if(item==="Dashboard" && user==="residente"){
    const statsDiv=document.createElement("div"); statsDiv.style.display="flex"; statsDiv.style.gap="20px"; statsDiv.style.flexWrap="wrap";
    const mini1=document.createElement("div"); mini1.classList.add("mini-card"); mini1.innerHTML=`<h4>Pending Requests</h4><p>${pendingRequests.length}</p>`;
    const mini2=document.createElement("div"); mini2.classList.add("mini-card"); mini2.innerHTML=`<h4>Approved Requests</h4><p>${approvedRequests.length}</p>`;
    const mini3=document.createElement("div"); mini3.classList.add("mini-card"); mini3.innerHTML=`<h4>Blotters</h4><p>${blotterData.length}</p>`;
    statsDiv.append(mini1,mini2,mini3);
    content.appendChild(statsDiv);

    const sugDiv=document.createElement("div"); sugDiv.innerHTML="<h4>Suggestions & Admin Replies</h4>";
    suggestions.forEach(s=>{
      const sDiv=document.createElement("div"); sDiv.classList.add("suggestion"); sDiv.innerHTML=`<strong>${s.userName}:</strong> ${s.text}`;
      if(s.reply) sDiv.innerHTML+=`<div class="reply"><strong>Admin:</strong> ${s.reply}</div>`;
      sugDiv.appendChild(sDiv);
    });
    content.appendChild(sugDiv);

    const annBox=document.createElement("div"); annBox.classList.add("announcement-box"); annBox.innerHTML="<h3>Announcements</h3>";
    announcements.forEach(a=>{
      const div=document.createElement("div"); div.classList.add("announcement");
      div.innerHTML=`<strong>${a.title}</strong> - ${a.eventDate}<br>${a.content}`;
      annBox.appendChild(div);
    });
    content.appendChild(annBox);
  }

  // Officials
  if(item==="Officials"){
    const pyramid=document.createElement("div"); pyramid.classList.add("pyramid");
    officials.forEach(o=>{
      const row=document.createElement("div"); row.classList.add("pyramid-row");
      const card=document.createElement("div"); card.classList.add("official-card"); card.innerText=o.position;
      row.appendChild(card); pyramid.appendChild(row);
    });
    content.appendChild(pyramid);
  }

  // Services
  if(item==="Services" && user==="residente"){ renderServiceForm(); }
  if(item==="Suggestion" && user==="residente"){ renderSuggestionForm(); }
  if(item==="About"){content.innerHTML="<p>This Barangay Information System helps residents submit requests and admin manage data.</p>";}

  // Admin
  if(user==="admin"){
    if(!adminLoggedIn){ renderAdminLogin(); return; }
    switch(item){
      case "Suggestions": renderAdminSuggestions(); break;
      case "Services Requests": renderAdminRequests(); break;
      case "Approved Requests": renderApprovedRequests(); break;
      case "Blotter": renderBlotter(); break;
      case "Announcements": renderAnnouncements(); break;
      case "Report": content.innerHTML="<p>Reports section placeholder</p>"; break;
      case "Settings": content.innerHTML="<p>Settings placeholder</p>"; break;
    }
  }
}

// ===== SWITCH USER =====
userIcon.addEventListener("click",()=>{
  currentUser=(currentUser==="residente")?"admin":"residente";
  adminLoggedIn=false;
  renderNav(currentUser);
  loadContent(currentUser==="residente"?"Dashboard":"Suggestions",currentUser);
});

// ===== INITIAL LOAD =====
renderNav(currentUser);
loadContent("Dashboard",currentUser);
