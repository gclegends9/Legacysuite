/**
 * Google Apps Script لربط نموذج Legacy Suite بـ Google Sheets
 * 
 * تعليمات الإعداد:
 * 1. افتح script.google.com
 * 2. أنشئ مشروع جديد
 * 3. انسخ هذا الكود في المحرر
 * 4. أنشئ Google Sheet جديد وانسخ رابطه
 * 5. استبدل SPREADSHEET_ID برقم الجدول من الرابط
 * 6. احفظ المشروع ونشره كـ Web App
 * 7. انسخ رابط Web App واستبدل به GOOGLE_SCRIPT_URL في App.jsx
 */

// استبدل هذا برقم Google Sheet الخاص بك
const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';

function doPost(e) {
  try {
    // فتح الجدول
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
    
    // تحليل البيانات المرسلة
    const data = JSON.parse(e.postData.contents);
    
    // إضافة عناوين الأعمدة إذا كان الجدول فارغاً
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'التاريخ والوقت',
        'الاسم الأول',
        'الاسم الأخير', 
        'الID',
        'البريد الإلكتروني',
        'الرتبة الحالية',
        'اسم مستخدم التيليجرام',
        'اسم مستخدم تيليجرام الكوتش',
        'عدد الغرف',
        'عدد ليالي الإقامة',
        'موافقة الدفع'
      ]);
    }
    
    // إضافة البيانات الجديدة
    sheet.appendRow([
      new Date(data.timestamp),
      data.firstName,
      data.lastName,
      data.id,
      data.email,
      data.rank,
      data.telegramUsername,
      data.coachTelegramUsername,
      data.roomCount,
      data.nightCount,
      data.paymentAgreement ? 'نعم' : 'لا'
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput('Legacy Suite Registration API is working!')
    .setMimeType(ContentService.MimeType.TEXT);
}

