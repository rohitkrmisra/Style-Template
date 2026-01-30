// Section templates with full HTML content
const sectionTemplates = {
  classification: {
    name: 'Classification',
    html: `
      <div class="report-section" data-section="classification">
        <div class="HeadingBar" data-section-header="classification">
          <div class="row">
            <div class="col-12 col-md-8">
              <span>Classification</span>
            </div>
            <div class="col-12 col-md-4 text-right">
             
            </div>
          </div>
        </div>
        <div class="section-body" data-section-body="classification">
          <div class="row">
            <div class="col-sm-6">
              <table class="table table-responsive questions-table">
                <thead>
                  <tr>
                    <th data-col="1">Report Tag</th>
                    <th data-col="2">Count</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td data-col="1">Yes</td><td data-col="2">5</td></tr>
                  <tr><td data-col="1">No</td><td data-col="2">2</td></tr>
                  <tr><td data-col="1">N/A</td><td data-col="2">1</td></tr>
                </tbody>
              </table>
            </div>
            <div class="col-sm-6">
              <div class="text-right">
                <img src="../../../../../assets/images/EditReport/EReportImg4.png" class="img-fluid" alt="Chart">
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },
  history: {
    name: 'History',
    html: `
      <div class="report-section" data-section="history">
        <div class="HeadingBar" data-section-header="history">
          <div class="row align-items-center">
            <div class="col-12 col-md-8">
              <span>History</span>
            </div>
            <div class="col-12 col-md-4 text-right">
          
            </div>
          </div>
        </div>
        <div class="section-body" data-section-body="history">
          <img src="../../../../../assets/images/EditReport/EReportImg1.png" class="img-fluid" alt="History">
        </div>
      </div>
    `
  },
  description: {
    name: 'Description',
    html: `
      <div class="report-section" data-section="description">
        <div class="HeadingBar" data-section-header="description">
          <div class="row">
            <div class="col-12 col-md-8">
              <span>Description</span>
            </div>
            <div class="col-12 col-md-4 text-right">
              
            </div>
          </div>
        </div>
        <div class="section-body" data-section-body="description">
          <span>This is the description content.</span>
        </div>
      </div>
    `
  },
  fireSafety: {
    name: 'Fire Safety',
    html: `
      <div class="report-section" data-section="fireSafety">
        <div class="HeadingBar" data-section-header="fireSafety">
          <div class="row align-items-center">
            <div class="col-12">
              <span>Fire Safety</span>
            </div>
          </div>
        </div>
        <div class="section-body" data-section-body="fireSafety">
          <table class="table table-responsive questions-table">
            <thead>
              <tr>
                <th data-col="1">Q#</th>
                <th data-col="2">Question Text</th>
                <th data-col="3">Score</th>
                <th data-col="4">Response</th>
                <th data-col="5">Previous
                 
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-col="1">1.</td>
                <td data-col="2">All fire extinguishers in the correct location</td>
                <td data-col="3">(1/1)</td>
                <td data-col="4" class="YesColor">YES</td>
                <td data-col="5">
                  <div class="PreviousDate text-center">
                    <span>19.AUG</span>
                    <span class="YesColor">YES</span>
                  </div>
                  <div class="PreviousDate text-center">
                    <span>04.AUG</span>
                    <span class="YesColor">YES</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td data-col="1">2.</td>
                <td data-col="2">All fire extinguishers free from obstruction</td>
                <td data-col="3">(0/1)</td>
                <td data-col="4" class="NoColor">NO</td>
                <td data-col="5">
                  <div class="PreviousDate text-center">
                    <span>19.AUG</span>
                    <span class="NoColor">NO</span>
                  </div>
                  <div class="PreviousDate text-center">
                    <span>04.AUG</span>
                    <span class="NoColor">NO</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td data-col="1">3.</td>
                <td data-col="2">All fire exits clear from obstruction</td>
                <td data-col="3"></td>
                <td data-col="4" class="NaColor">N/A</td>
                <td data-col="5">
                  <div class="PreviousDate text-center">
                    <span>19.AUG</span>
                    <span class="NaColor">N/A</span>
                  </div>
                  <div class="PreviousDate text-center">
                    <span>04.AUG</span>
                    <span class="NoColor">NO</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },
  declaration: {
    name: 'Declaration',
    html: `
      <div class="report-section" data-section="declaration">
        <div class="HeadingBar" data-section-header="declaration">
          <div class="row">
            <div class="col-12 col-md-8">
              <span>Declaration</span>
            </div>
            <div class="col-12 col-md-4 text-right">
             
            </div>
          </div>
        </div>
        <div class="section-body" data-section-body="declaration">
          <div class="Signature">
            <div class="Sign">John Doe</div>
            <div class="SText1 text-center">John Doe</div>
            <div class="SText1 text-center">(Manager)</div>
          </div>
        </div>
      </div>
    `
  }
};

// Default styles for sections
const defaultStyles = {
  fontFamily: 'Arial, sans-serif',
  fontSize: 14,
  titleTextColor: '#ffffff',
  titleBgColor: '#5cc6a3',
  bodyTextColor: '#000000',
  bodyBgColor: '#ffffff',
  tableHeadingText: '#000000',
  tableHeadingBg: '#f8f9fa',
  tableRowText: '#000000',
  tableOddRowBg: '#ffffff',
  tableEvenRowBg: '#f8f9fa'
};

// Load and render sections on page load
window.addEventListener('DOMContentLoaded', function () {
  loadAndRenderSections();
  applyGlobalHeaderStyles();
  applyTableHeadings();
});

function applyTableHeadings() {
  const headings = JSON.parse(localStorage.getItem('tableHeadings') || '{}');
  
  // Apply to Fire Safety section
  if (headings.fireSafety) {
    const fireSafetyTable = document.querySelector('[data-section="fireSafety"] table thead tr');
    if (fireSafetyTable) {
      const ths = fireSafetyTable.querySelectorAll('th');
      if (headings.fireSafety.col1 && ths[0]) ths[0].textContent = headings.fireSafety.col1;
      if (headings.fireSafety.col2 && ths[1]) ths[1].textContent = headings.fireSafety.col2;
      if (headings.fireSafety.col3 && ths[2]) ths[2].textContent = headings.fireSafety.col3;
      if (headings.fireSafety.col4 && ths[3]) ths[3].textContent = headings.fireSafety.col4;
      if (headings.fireSafety.col5 && ths[4]) ths[4].textContent = headings.fireSafety.col5;
    }
  }
  
  // Apply to Classification section
  if (headings.classification) {
    const classificationTable = document.querySelector('[data-section="classification"] table thead tr');
    if (classificationTable) {
      const ths = classificationTable.querySelectorAll('th');
      if (headings.classification.col1 && ths[0]) ths[0].textContent = headings.classification.col1;
      if (headings.classification.col2 && ths[1]) ths[1].textContent = headings.classification.col2;
    }
  }
}

function applyGlobalHeaderStyles() {
  const savedStyles = localStorage.getItem('globalHeaderStyles');
  if (!savedStyles) return;

  const styles = JSON.parse(savedStyles);

  // Apply Client Name (RText1) styles
  const clientNameElements = document.querySelectorAll('.RText1');
  clientNameElements.forEach(el => {
    if (styles.clientNameFont) el.style.fontFamily = styles.clientNameFont;
    if (styles.clientNameSize) el.style.fontSize = styles.clientNameSize + 'px';
    if (styles.clientNameColor) el.style.color = styles.clientNameColor;
  });

  // Apply Audit Type (RText2) styles
  const auditTypeElements = document.querySelectorAll('.RText2');
  auditTypeElements.forEach(el => {
    if (styles.auditTypeFont) el.style.fontFamily = styles.auditTypeFont;
    if (styles.auditTypeSize) el.style.fontSize = styles.auditTypeSize + 'px';
    if (styles.auditTypeColor) el.style.color = styles.auditTypeColor;
  });

  // Apply Location & Date (RText3) styles
  const locationDateElements = document.querySelectorAll('.RText3');
  locationDateElements.forEach(el => {
    if (styles.locationDateFont) el.style.fontFamily = styles.locationDateFont;
    if (styles.locationDateSize) el.style.fontSize = styles.locationDateSize + 'px';
    if (styles.locationDateColor) el.style.color = styles.locationDateColor;
  });

  // Apply Percentage (RText4) styles
  const percentageElements = document.querySelectorAll('.RText4');
  percentageElements.forEach(el => {
    if (styles.percentageFont) el.style.fontFamily = styles.percentageFont;
    if (styles.percentageSize) el.style.fontSize = styles.percentageSize + 'px';
    if (styles.percentageColor) el.style.color = styles.percentageColor;
  });

  // Apply Score (RText5) styles
  const scoreElements = document.querySelectorAll('.RText5');
  scoreElements.forEach(el => {
    if (styles.scoreFont) el.style.fontFamily = styles.scoreFont;
    if (styles.scoreSize) el.style.fontSize = styles.scoreSize + 'px';
    if (styles.scoreColor) el.style.color = styles.scoreColor;
  });
}

function loadAndRenderSections() {
  const container = document.getElementById('sectionsContainer');
  const saved = localStorage.getItem('reportSections');
  
  if (!saved) {
    container.innerHTML = `
      <div class="no-sections-message">
        <i class="fas fa-exclamation-circle"></i>
        <h3>No Sections Configured</h3>
        <p>Please go back to the Section Manager to configure your report sections.</p>
        <button class="btn btn-primary mt-3" onclick="goBack()" style="background-color: #5cc6a3; border-color: #5cc6a3;">
          <i class="fas fa-arrow-left"></i> Go to Section Manager
        </button>
      </div>
    `;
    return;
  }

  const sections = JSON.parse(saved);
  const enabledSections = sections.filter(s => s.enabled);

  if (enabledSections.length === 0) {
    container.innerHTML = `
      <div class="no-sections-message">
        <i class="fas fa-info-circle"></i>
        <h3>No Sections Selected</h3>
        <p>Please enable at least one section in the Section Manager.</p>
        <button class="btn btn-primary mt-3" onclick="goBack()" style="background-color: #5cc6a3; border-color: #5cc6a3;">
          <i class="fas fa-arrow-left"></i> Go to Section Manager
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  enabledSections.forEach(section => {
    const template = sectionTemplates[section.id];
    if (template) {
      container.innerHTML += template.html;
    }
  });

  // Apply saved styles to each section
  enabledSections.forEach(section => {
    applySavedStylesToSection(section.id);
    applyCustomSectionTitle(section.id);
  });
}

function applySavedStylesToSection(sectionId) {
  const savedStyles = localStorage.getItem(`sectionStyles_${sectionId}`);
  const styles = savedStyles ? JSON.parse(savedStyles) : defaultStyles;

  const header = document.querySelector(`[data-section-header="${sectionId}"]`);
  const body = document.querySelector(`[data-section-body="${sectionId}"]`);
  const section = document.querySelector(`[data-section="${sectionId}"]`);

  if (!header || !body || !section) return;

  const fontFamily = styles.fontFamily || defaultStyles.fontFamily;
  const fontSize = (styles.fontSize || defaultStyles.fontSize) + 'px';
  const titleTextColor = styles.titleTextColor || defaultStyles.titleTextColor;
  const titleBgColor = styles.titleBgColor || defaultStyles.titleBgColor;
  const bodyTextColor = styles.bodyTextColor || defaultStyles.bodyTextColor;
  const bodyBgColor = styles.bodyBgColor || defaultStyles.bodyBgColor;
  const tableHeadingText = styles.tableHeadingText || defaultStyles.tableHeadingText;
  const tableHeadingBg = styles.tableHeadingBg || defaultStyles.tableHeadingBg;
  const tableRowText = styles.tableRowText || defaultStyles.tableRowText;
  const tableOddRowBg = styles.tableOddRowBg || defaultStyles.tableOddRowBg;
  const tableEvenRowBg = styles.tableEvenRowBg || defaultStyles.tableEvenRowBg;

  // Apply header styles
  header.style.fontFamily = fontFamily;
  header.style.fontSize = fontSize;
  header.style.color = titleTextColor;
  header.style.backgroundColor = titleBgColor;

  // Apply styles to header text elements
  const headerSpans = header.querySelectorAll('span');
  headerSpans.forEach(span => {
    span.style.color = titleTextColor;
    span.style.fontFamily = fontFamily;
  });

  const headerIcons = header.querySelectorAll('i, a');
  headerIcons.forEach(icon => {
    icon.style.color = titleTextColor;
  });

  // Apply body styles
  body.style.fontFamily = fontFamily;
  body.style.fontSize = fontSize;
  body.style.color = bodyTextColor;
  body.style.backgroundColor = bodyBgColor;

  // Apply to all text elements in body (excluding table elements)
  const textElements = body.querySelectorAll('p, span:not(td span):not(th span), div:not(td div):not(th div)');
  textElements.forEach(el => {
    el.style.fontFamily = fontFamily;
    // Don't override specific colors like YesColor, NoColor, NaColor
    if (!el.classList.contains('YesColor') && 
        !el.classList.contains('NoColor') && 
        !el.classList.contains('NaColor')) {
      el.style.color = bodyTextColor;
    }
  });

  // Apply table styles
  const tables = body.querySelectorAll('table');
  tables.forEach(table => {
    // Check if this is Fire Safety or Classification section with column-specific styles
    const hasColumnStyles = ((sectionId === 'fireSafety' || sectionId === 'classification') && (
      styles.col1HeadingColor !== undefined || 
      styles.col1HeadingBg !== undefined ||
      styles.col1DataColor !== undefined ||
      styles.col1Font !== undefined
    ));
    
    // Style table headers
    const ths = table.querySelectorAll('th');
    ths.forEach((th, index) => {
      if (hasColumnStyles && th.hasAttribute('data-col')) {
        const colNum = th.getAttribute('data-col');
        const colHeadingColor = styles[`col${colNum}HeadingColor`];
        const colHeadingBg = styles[`col${colNum}HeadingBg`];
        const colFont = styles[`col${colNum}Font`];
        
        if (colHeadingColor) th.style.setProperty('color', colHeadingColor, 'important');
        if (colHeadingBg) th.style.setProperty('background-color', colHeadingBg, 'important');
        if (colFont && colFont !== '') th.style.setProperty('font-family', colFont, 'important');
      } else {
        th.style.setProperty('color', tableHeadingText, 'important');
        th.style.setProperty('background-color', tableHeadingBg, 'important');
        th.style.setProperty('font-family', fontFamily, 'important');
      }
    });

    // Style table rows
    const tbody = table.querySelector('tbody');
    if (tbody) {
      const rows = tbody.querySelectorAll('tr');
      rows.forEach((row, index) => {
        const tds = row.querySelectorAll('td');
        tds.forEach(td => {
          if (hasColumnStyles && td.hasAttribute('data-col')) {
            const colNum = td.getAttribute('data-col');
            const colDataColor = styles[`col${colNum}DataColor`];
            const colFont = styles[`col${colNum}Font`];
            
            // Don't override special color classes
            if (!td.classList.contains('YesColor') && 
                !td.classList.contains('NoColor') && 
                !td.classList.contains('NaColor')) {
              if (colDataColor) td.style.color = colDataColor;
            }
            if (colFont && colFont !== '') td.style.fontFamily = colFont;
          } else {
            // Don't override special color classes
            if (!td.classList.contains('YesColor') && 
                !td.classList.contains('NoColor') && 
                !td.classList.contains('NaColor')) {
              td.style.color = tableRowText;
            }
            td.style.fontFamily = fontFamily;
          }
          
          // Alternate row backgrounds
          if (index % 2 === 0) {
            td.style.backgroundColor = tableOddRowBg;
          } else {
            td.style.backgroundColor = tableEvenRowBg;
          }
        });
      });
    }
  });
}

function goBack() {
  window.location.href = 'section-manager.html';
}

// Apply custom section title if exists
function applyCustomSectionTitle(sectionId) {
  const savedTitle = localStorage.getItem(`sectionTitle_${sectionId}`);
  if (savedTitle) {
    const header = document.querySelector(`[data-section-header="${sectionId}"]`);
    if (header) {
      // Find the main title span in the header
      const titleSpan = header.querySelector('span');
      if (titleSpan) {
        titleSpan.textContent = savedTitle;
      }
    }
  }
}
