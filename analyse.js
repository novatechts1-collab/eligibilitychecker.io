document.addEventListener("DOMContentLoaded", function(){
  
     selectedDept = localStorage.getItem("selectedDept");
   
 const rawolevel = localStorage.getItem("olevelData");

 olevel = JSON.parse(rawolevel);
 oleveldata = olevel.entries
 console.log(oleveldata);
console.log(selectedDept);
  const school = localStorage.getItem('inst') || 'Not available';
  const schooolspan = document.querySelector('#school');
  schooolspan.textContent = school;
  const methodspan = document.querySelector('#method');
  const methodexplain = document.querySelector("#methodexplain");
  var schoolid = localStorage.getItem("selectedValue");
  var putme = [
    "ui", "unilag", "yabatech"
  ];
  if(putme.includes(schoolid)){
  
  methodspan.textContent = "Post-UTME Screening Method";
  methodexplain.textContent = "a school-based entrance exam called Post-UTME will be held by the institution. Then the score will directly be added to the aggregates of your O'Level Results and your UTME Score to create the final aggregate which will be used to rank you against other students and qualify you for your preferred course."
 }
 else if(!putme.includes(schoolid)){
methodspan.textContent = "Online Screening Method";
  methodexplain.textContent = "the aggregates of your O'Level Results and your UTME Score will be added together to create the final aggregate which will be used to rank you against other students and qualify you for your preferred course."
 }
  /* UNILAG O'Level Aggregate sum */
if(schoolid = "unilag"){


 const rqolevel = [
  "mathematics",
  "english language",
  "physics",
  "chemistry",
  "further mathematics"
 ]



 const studentSubjects = oleveldata.map(item => item.subject.toLowerCase());
 const hasAllolevel = rqolevel.every(subj => oleveldata.includes(subj));

 if(hasAllolevel){
 console.log("All five subjects are chosen");
 document.querySelector(".eligibiltyolevelcombo").textContent = "Eligible"
 }
 else{
  console.log("Incorrect Subject Combo");
   document.querySelector(".eligibiltyolevelcombo").innerHTML = "Ineligible"
 }

}

})