var isConfirmed = false;
var selectedDept = null;

function isHistoryNavigation() {
  const navEntries = performance.getEntriesByType('navigation');

  if (navEntries.length > 0) {
    return navEntries[0].type === 'back_forward';
  }

  return performance.navigation && performance.navigation.type === performance.navigation.TYPE_BACK_FORWARD;
}

function shouldPreserveCourseState() {
  return sessionStorage.getItem('preserveCourseOnReturn') === 'true' || isHistoryNavigation();
}

function confirmcourse() {
  var courseSelect = document.getElementById('course-select');
  var selectedCourse = courseSelect.value;
  var readableCourseName = courseSelect.options[courseSelect.selectedIndex].text;

  if (selectedCourse === '') {
    alert('Please select a course before continuing.');
    return;
  }

  var coursesByDepartment = {
    architecture: {
      dept: 'Environmental Sciences',
      courses: ['Architecture', 'Urban and Regional Planning', 'Estate Management']
    },
    medicine: {
      dept: 'Clinical Sciences',
      courses: ['Medicine', 'Nursing', 'Medical Laboratory Science']
    },
    engineering: {
      dept: 'Engineering',
      courses: ['Computer Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering']
    },
    law: {
      dept: 'Law',
      courses: ['Law']
    },
    business_administration: {
      dept: 'Social Sciences',
      courses: ['Business Administration', 'Economics', 'Political Science']
    }
  };

  var selectedDept = coursesByDepartment[selectedCourse];

  if (selectedDept) {
    isConfirmed = true;
    localStorage.setItem('selectedCourse', selectedCourse);
    localStorage.setItem('readableCourseName', readableCourseName);
    localStorage.setItem('selectedDept', selectedDept.dept);
    localStorage.setItem('selectedDeptCourses', JSON.stringify(selectedDept.courses));

    const changeElement = document.getElementById('change');

    if (changeElement) {
      changeElement.style.display = 'block';
      changeElement.innerHTML =
        '✅ Great choice! You have selected <span class="highlight-course">' +
        readableCourseName +
        '</span>. This course falls under the <span class="highlight-dept">' +
        selectedDept.dept +
        '</span> department. The courses in this department include: ' +
        selectedDept.courses.join(', ') +
        '.';
    }

    scrollToBottom();
  }
}

function scrollToBottom() {
  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: 'smooth'
  });
}

function unilagolevel() {
  var SelectedCourse = document.getElementById('course-select').value;

  if (SelectedCourse && isConfirmed) {
    sessionStorage.setItem('preserveCourseOnReturn', 'true');
    window.location.href = 'unilag-olevel.html';
  } else {
    alert('Please confirm your selected course before continuing.');
  }
}

function loadCourseData() {
  if (!shouldPreserveCourseState()) {
    localStorage.removeItem('selectedCourse');
    localStorage.removeItem('readableCourseName');
    isConfirmed = false;
    return;
  }

  const savedCourse = localStorage.getItem('selectedCourse');
  const savedCourseName = localStorage.getItem('readableCourseName');

  if (savedCourse) {
    document.getElementById('course-select').value = savedCourse;
    isConfirmed = true;

    const changeElement = document.getElementById('change');

    if (changeElement && savedCourseName) {
      const savedDeptName = localStorage.getItem('selectedDept') || 'Department';
      const savedDeptCourses = JSON.parse(localStorage.getItem('selectedDeptCourses') || '[]');

      changeElement.style.display = 'block';
      changeElement.innerHTML =
        'You have selected <span class="highlight-course">' +
        savedCourseName +
        '</span>. This course falls under the <span class="highlight-dept">' +
        savedDeptName +
        '</span> department.' +
        (savedDeptCourses.length > 0 ? ' The courses in this department include: ' + savedDeptCourses.join(', ') + '.' : '');
      scrollToBottom();
    }
  }

  sessionStorage.removeItem('preserveCourseOnReturn');
}

window.addEventListener('pageshow', function () {
  if (!shouldPreserveCourseState()) {
    isConfirmed = false;

    const courseSelect = document.getElementById('course-select');

    if (courseSelect) {
      courseSelect.value = '';
    }

    const changeElement = document.getElementById('change');

    if (changeElement) {
      changeElement.style.display = 'none';
    }

    localStorage.removeItem('selectedCourse');
    localStorage.removeItem('readableCourseName');
    localStorage.removeItem('selectedDept');
    localStorage.removeItem('selectedDeptCourses');
  } else {
    loadCourseData();
  }
});

