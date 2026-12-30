(() => {
 "use strict";
 document.querySelectorAll(".extra-form").forEach(form => {
   const key = "dnd-made-easy-" + form.dataset.save;
   const fields = Array.from(form.querySelectorAll("input[name], textarea[name]"));
   const status = form.parentElement.querySelector(".extra-status");
   const canvas = form.querySelector("canvas");
   let drawing = "";
   let undo = [];
   function report(text) { if (status) status.textContent = text; }

   function save() {
     const data = {fields: {}, drawing};
     fields.forEach(f => { data.fields[f.name] = f.value; });
     try {
       localStorage.setItem(key, JSON.stringify(data));
       report("Saved in this browser.");
     } catch (_) {
       report("This browser couldn't save everything. Print this page to keep your work.");
     }
   }

   let ctx = null;
   function paint(url) {
     if (!ctx) return;
     ctx.clearRect(0, 0, canvas.width, canvas.height);
     if (!url) return;
     const img = new Image();
     img.onload = () => {
       ctx.clearRect(0, 0, canvas.width, canvas.height);
       ctx.drawImage(img, 0, 0);
     };
     img.src = url;
   }

   try {
     const data = JSON.parse(localStorage.getItem(key) || "{}");
     fields.forEach(f => {
       if (data.fields && typeof data.fields[f.name] === "string") f.value = data.fields[f.name];
     });
     if (typeof data.drawing === "string") drawing = data.drawing;
   } catch (_) {
     report("This browser can't load saved work. You can still fill in and print this page.");
   }

   form.addEventListener("input", e => {
     if (e.target.matches("input[name], textarea[name]")) save();
   });
   form.addEventListener("submit", e => e.preventDefault());

   if (canvas) {
     ctx = canvas.getContext("2d");
     paint(drawing);
     let active = false;
     let last = null;
     const color = document.getElementById("draw-color");
     function point(e) {
       const r = canvas.getBoundingClientRect();
       return {x:(e.clientX-r.left)*canvas.width/r.width, y:(e.clientY-r.top)*canvas.height/r.height};
     }
     function remember() {
       undo.push(drawing);
       if (undo.length > 20) undo.shift();
     }
     function line(a,b) {
       ctx.strokeStyle=color.value;
       ctx.fillStyle=color.value;
       ctx.lineWidth=4;
       ctx.lineCap="round";
       ctx.beginPath();
       ctx.arc(a.x,a.y,2,0,Math.PI*2);
       ctx.fill();
       ctx.beginPath();
       ctx.moveTo(a.x,a.y);
       ctx.lineTo(b.x,b.y);
       ctx.stroke();
     }
     canvas.addEventListener("pointerdown", e => {
       e.preventDefault();
       active=true;
       canvas.setPointerCapture(e.pointerId);
       remember();
       last=point(e);
       line(last,last);
     });
     canvas.addEventListener("pointermove", e => {
       if (!active) return;
       const p=point(e);
       line(last,p);
       last=p;
     });
     function finish() {
       if (!active) return;
       active=false;
       drawing=canvas.toDataURL("image/png");
       save();
     }
     canvas.addEventListener("pointerup",finish);
     canvas.addEventListener("pointercancel",finish);
     canvas.addEventListener("lostpointercapture",finish);
     document.getElementById("draw-undo").addEventListener("click",()=>{
       if (!undo.length) return;
       drawing=undo.pop();
       paint(drawing);
       save();
     });
     document.getElementById("draw-clear").addEventListener("click",()=>{
       remember();
       drawing="";
       paint("");
       save();
     });
   }

   form.parentElement.querySelector("[data-clear]").addEventListener("click",()=>{
     if (!window.confirm("Clear everything on this page?")) return;
     fields.forEach(f=>{f.value="";});
     drawing="";
     undo=[];
     paint("");
     try {
       localStorage.removeItem(key);
       report("Page cleared.");
     } catch (_) {
       report("Page cleared, but its saved copy couldn't be removed.");
     }
   });
 });

 document.querySelectorAll("[data-check]").forEach(box=>{
   const key="dnd-made-easy-"+box.dataset.check;
   try { box.checked=localStorage.getItem(key)==="yes"; } catch (_) {}
   box.addEventListener("change",()=>{
     try { localStorage.setItem(key,box.checked?"yes":"no"); } catch (_) {}
   });
 });

 const quiz=document.getElementById("final-quiz");
 if(quiz){
   quiz.addEventListener("submit",e=>{
     e.preventDefault();
     const sets=Array.from(quiz.querySelectorAll("fieldset"));
     let score=0, answered=0;
     sets.forEach(set=>{
       const chosen=set.querySelector("input:checked");
       const feedback=set.querySelector(".feedback");
       if(chosen) answered++;
       const correct=chosen && chosen.value===set.dataset.answer;
       if(correct) score++;
       feedback.hidden=false;
       feedback.textContent=(correct?"Correct! ":chosen?"Not quite. ":"Not answered. ")+set.dataset.why;
     });
     const result=document.getElementById("final-score");
     result.textContent="You got "+score+" out of "+sets.length+" correct."+
       (answered<sets.length?" You skipped "+(sets.length-answered)+".":"")+
       (score===sets.length?" Wonderful work, expert adventurer!":" Review the explanations and try again whenever you like.");
     result.focus();
   });
   quiz.addEventListener("reset",()=>{
     quiz.querySelectorAll(".feedback").forEach(f=>{f.hidden=true;f.textContent="";});
     document.getElementById("final-score").textContent="";
   });
 }
})();
