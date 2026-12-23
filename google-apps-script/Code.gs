const CONFIG = {
  SCHOOL_NAME: "Your International School",
  SCHOOL_EMAIL: "admissions@yourschool.edu.sa",
  SCHOOL_PHONE: "+966 11 000 0000"
};

// 1. SERVE PUBLISHED NEWS TO GITHUB FRONTEND
function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("News");
  if (!sheet) return jsonResponse([]);

  const rows = sheet.getDataRange().getValues();
  rows.shift(); // remove header row

  const publishedNews = rows
    .filter(row => String(row[4]).toLowerCase() === "published")
    .map(row => ({
      date: row[0] instanceof Date
        ? Utilities.formatDate(row[0], Session.getScriptTimeZone(), "dd MMM yyyy")
        : row[0],
      title: row[1],
      summary: row[2],
      image: row[3]
    }))
    .reverse()
    .slice(0, 6);

  return jsonResponse(publishedNews);
}

// 2. HANDLE INQUIRY FORMS + EMAILS
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Honeypot anti-spam check
    if (data.website && data.website.trim() !== "") {
      return jsonResponse({ status: "success" });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Inquiries");
    sheet.appendRow([
      new Date(),
      data.inquiryType || "General Inquiry",
      data.name,
      data.email,
      data.phone,
      data.grade || "N/A",
      data.message
    ]);

    // Email to Admissions (Reply-To set to parent)
    GmailApp.sendEmail(
      CONFIG.SCHOOL_EMAIL,
      `[Website Inquiry] ${data.inquiryType} - ${data.name}`,
      `New inquiry from the school website:\n\n` +
      `Name: ${data.name}\n` +
      `Email: ${data.email}\n` +
      `Phone: ${data.phone}\n` +
      `Grade Level: ${data.grade || "Not specified"}\n` +
      `Type: ${data.inquiryType}\n\n` +
      `Message:\n${data.message}`,
      { replyTo: data.email, name: `${CONFIG.SCHOOL_NAME} Website` }
    );

    // Auto-reply confirmation to Parent
    GmailApp.sendEmail(
      data.email,
      `We received your inquiry - ${CONFIG.SCHOOL_NAME}`,
      `Dear ${data.name},\n\n` +
      `Thank you for contacting ${CONFIG.SCHOOL_NAME}. Our admissions team has received your message and will reply within 1–2 business days.\n\n` +
      `For urgent inquiries, please call us at ${CONFIG.SCHOOL_PHONE}.\n\n` +
      `Warm regards,\nAdmissions Office\n${CONFIG.SCHOOL_NAME}`,
      { replyTo: CONFIG.SCHOOL_EMAIL, name: `${CONFIG.SCHOOL_NAME} Admissions` }
    );

    return jsonResponse({ status: "success" });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  }
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
