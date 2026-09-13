document.addEventListener('DOMContentLoaded', function () {
  const utmetablediv = document.querySelector('.utmetable');
  const utme = localStorage.getItem('utmetotal') || 'Not available';
  const utmespan = document.querySelector('#utmescore');

  utmespan.textContent = utme;

  const sitting = localStorage.getItem('numsit') || 'Not available';
  const sitspan = document.querySelector('#sittings');

  sitspan.textContent = sitting;

  const subject = localStorage.getItem('numsub') || 'Not available';
  const subspan = document.querySelector('#subjects');

  subspan.textContent = subject;

  const course = localStorage.getItem('readableCourseName') || 'Not available';
  const coursespan = document.querySelector('#course');

  if (coursespan) {
    coursespan.textContent = course;
  }

  const exam = localStorage.getItem('exam') || 'Not available';
  const examspan = document.querySelector('#exam');

  if (examspan) {
    examspan.textContent = exam;
  }

  const institution = localStorage.getItem('inst') || 'Not available';
  const institutionspan = document.querySelector('#institution');

  if (institutionspan) {
    institutionspan.textContent = institution;
  }

  const rawDataString = localStorage.getItem('utmeData');

  if (!rawDataString) {
    console.error('No UTME data found! Please go back and fill the form.');
    return;
  }

  let savedDataArray;

  try {
    savedDataArray = JSON.parse(rawDataString);
  } catch (error) {
    console.error('Unable to parse saved UTME data:', error);
    return;
  }

  let tableRowsHTML = '';

  savedDataArray.forEach(function (item) {
    tableRowsHTML += `
      <tr class="row">
        <td class="col1"><strong>${item.subject}</strong></td>
        <td class="col2">${item.score}</td>
      </tr>
    `;
  });

  const resultsContainer = document.querySelector('.utmetable');

  resultsContainer.innerHTML =
    ' <table>' +
    '<th class="col1">Subject</th>' +
    '<th class="col2">Score</th>' +
    tableRowsHTML +
    '</table>';

  console.log(tableRowsHTML, exam, course, utme);









  const rawDataString1 = localStorage.getItem('olevelData');

  if (!rawDataString1) {
    console.error('No O-Level data found! Please go back and fill the form.');
    return;
  }
  let savedDataArray1;

  try {
    savedDataArray1 = JSON.parse(rawDataString1);
  } catch (error) {
    console.error('Unable to parse saved O-Level data:', error);
    return;
  }

  let tableRowsHTML1 = '';
if (Array.isArray(savedDataArray1.entries))  {
  savedDataArray1.entries.forEach(function (item) {
    tableRowsHTML1 += `
      <tr class="row">
        <td class="col1"><strong>${item.subject}</strong></td>
        <td class="col2">${item.grade}</td>
      </tr>
    `;
  });

  const resultsContainer1 = document.querySelector('.oleveltable');

  resultsContainer1.innerHTML =
    ' <table>' +
    '<th class="col1">Subject</th>' +
    '<th class="col2">Score</th>' +
    tableRowsHTML1 +
    '</table>';

  console.log(tableRowsHTML1);
}
});
function analyse(){
  window.location.href = "analyse.html";
}