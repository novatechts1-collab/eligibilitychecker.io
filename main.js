function isHistoryNavigation() {
  try {
    const navEntries = performance.getEntriesByType('navigation');

    if (navEntries.length > 0) {
      return navEntries[0].type === 'back_forward';
    }
  } catch (e) {
    return performance.navigation.TYPE_BACK_FORWARD === performance.navigation.type;
  }

  return false;
}

function checkschool() {
  var terms = document.getElementById('terms');

  if (!terms || !terms.checked) {
    alert('✅ Please agree to the terms and conditions before continuing.');
    return;
  }

  var selects = [
    document.getElementById('university'),
    document.getElementById('polytechnic'),
    document.getElementById('college-edu'),
    document.getElementById('iei')
  ].filter(Boolean);

  var selectedOptions = selects.filter(function (select) {
    return select.value !== '';
  });

  if (selectedOptions.length === 0) {
    alert('Please select one institution before continuing.');
    return;
  }

  if (selectedOptions.length > 1) {
    alert('Please select only one institution before continuing.');
    return;
  }

  var destinations = {
    unilag: 'Unilag/unilag.html',
    ui: 'ui.html',
    abu: 'abu.html',
    yabatech: 'yabatech.html',
    fedpoly_ilaro: 'fedpoly_ilaro.html',
    aoce: 'aoce.html',
    fce_akoka: 'fce_akoka.html',
    niit: 'niit.html',
    aptech: 'aptech.html'
  };

  var selectedSelect = selectedOptions[0];
  var selectedValue = selectedSelect.value;
  var readableinst = selectedSelect.options[selectedSelect.selectedIndex]
    ? selectedSelect.options[selectedSelect.selectedIndex].textContent
    : selectedSelect.value;
  var destinationPage = destinations[selectedValue];

  if (!destinationPage) {
    alert('❌ No page found for this selection.');
    return;
  }

  localStorage.setItem('selectedInstitution', selectedValue);
  sessionStorage.setItem('preserveInstitutionOnReturn', 'true');
  localStorage.setItem('inst', readableinst);
  localStorage.setItem("selectedValue", selectedValue)
  window.location.href = destinationPage;
}

function enforceSingleSelection(changedSelect) {
  var selects = [
    document.getElementById('university'),
    document.getElementById('polytechnic'),
    document.getElementById('college-edu'),
    document.getElementById('iei')
  ];

  selects.forEach(function (select) {
    if (select !== changedSelect) {
      select.value = '';
    }
  });
}

window.addEventListener('DOMContentLoaded', function () {
  var selects = [
    document.getElementById('university'),
    document.getElementById('polytechnic'),
    document.getElementById('college-edu'),
    document.getElementById('iei')
  ];

  selects.forEach(function (select) {
    select.addEventListener('change', function () {
      if (select.value !== '') {
        enforceSingleSelection(select);
        document.getElementById('continuebtn').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      document.getElementById('continuebtn').click();
    }
  });

  initializeInstitutionPage();
});

function shouldPreserveInstitutionState() {
  return sessionStorage.getItem('preserveInstitutionOnReturn') === 'true' || isHistoryNavigation();
}

function initializeInstitutionPage() {
  const terms = document.getElementById('terms');
  const allSelects = [
    document.getElementById('university'),
    document.getElementById('polytechnic'),
    document.getElementById('college-edu'),
    document.getElementById('iei')
  ].filter(Boolean);

  if (!terms || allSelects.length === 0) {
    return;
  }

  if (shouldPreserveInstitutionState()) {
    const savedInstitution = localStorage.getItem('selectedInstitution');

    if (savedInstitution) {
      allSelects.forEach(function (select) {
        if (Array.from(select.options).some(function (opt) {
          return opt.value === savedInstitution;
        })) {
          select.value = savedInstitution;
        }
      });
      terms.checked = true;
    }

    sessionStorage.removeItem('preserveInstitutionOnReturn');
  } else {
    allSelects.forEach(function (select) {
      select.value = '';
    });
    terms.checked = false;
  }
}

window.addEventListener('pageshow', function () {
  initializeInstitutionPage();
});
