/**
 * Yoga.fitx Form Handler - Google Apps Script
 * Deploy as Web App: Execute as ME, Access ANYONE (even anonymous)
 */

function doPost(e) {
  try {
    // Parse JSON payload from form
    const payload = JSON.parse(e.postData.contents);
    
    // Sheet name and ID - UPDATE SHEET_ID with your Google Sheet ID
    const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE'; // e.g. '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms'
    const SHEET_NAME = 'Yoga Leads';
    
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    
    // Create sheet if doesn't exist
    if (!sheet) {
      const newSheet = SpreadsheetApp.openById(SHEET_ID).insertSheet(SHEET_NAME);
      newSheet.getRange(1, 1, 1, 7).setValues([['Timestamp', 'Name', 'Email', 'Age', 'Weight (kg)', 'Height (cm)', 'BMI', 'Problem']]);
      newSheet.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#d4af37');
    }
    
    // Append lead data
    const timestamp = new Date();
    const rowData = [
      timestamp,
      payload.name || '',
      payload.email || '',
      payload.age || '',
      payload.weight || '',
      payload.height || '',
      payload.bmi || '',
      payload.problem || ''
    ];
    
    sheet.appendRow(rowData);
    
    // Optional: Send email notification to admin
    // MailApp.sendEmail('your-email@gmail.com', 'New Yoga Lead', `New lead from ${payload.name}: ${payload.email}`);
    
    return ContentService
      .createTextOutput(JSON.stringify({status: 'success', message: 'Lead saved!'}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('Error:', error);
    return ContentService
      .createTextOutput(JSON.stringify({status: 'error', message: 'Failed to save lead'}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function - Run manually to verify setup
function testDoPost() {
  const testPayload = {
    name: 'Test User',
    email: 'test@example.com',
    age: '25',
    weight: '70',
    height: '170',
    bmi: '24.2 - Normal',
    problem: 'Weight loss'
  };
  
  const e = {
    postData: {
      contents: JSON.stringify(testPayload)
    }
  };
  
  console.log(doPost(e));
}

// Setup: Create new Google Sheet, copy SHEET_ID from URL, replace in code

