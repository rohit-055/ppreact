import jsPDF from "jspdf";
import QRCode from "qrcode";
import backgroundImage from "../assets/certificate-template-base64.js";
import punjabPoliceLogo from "../assets/punjab-police-logo-base64.js";
import signatureImage from "../assets/signature-base64.js";

export async function generateCertificate(
  username,
  score,
  totalQuestions,
  percentage,
  certificate_id 
) {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "pt",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // === Unique Certificate Number ===
  const certId =
    "PPD-CERT-" +
    new Date().toISOString().slice(0, 10).replace(/-/g, "") +
    "-" +
    Math.floor(1000 + Math.random() * 9000);

  // === QR Code Data ===
  const qrText = `Certificate ID: ${certId}\nName: ${username}\nScore: ${score}/${totalQuestions}\nPercentage: ${percentage}%`;
  const qrDataURL = await QRCode.toDataURL(qrText);

  // === Grade Logic ===
  let grade = "";
  let meaning = "";

  if (percentage >= 90) {
    grade = "A+";
    meaning = "Outstanding";
  } else if (percentage >= 80) {
    grade = "A";
    meaning = "Excellent";
  } else if (percentage >= 70) {
    grade = "B";
    meaning = "Good";
  } else if (percentage >= 60) {
    grade = "C";
    meaning = "Satisfactory";
  } else if (percentage >= 50) {
    grade = "D";
    meaning = "Needs Improvement";
  } else {
    grade = "F";
    meaning = "Failed";
  }

  // === Background ===
  doc.addImage(backgroundImage, "PNG", 0, 0, pageWidth, pageHeight);

  // === Certificate Number (Top-Right Corner) ===
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  // small margin from right
   doc.text(certificate_id, pageWidth - 25, 35, { align: "right" });

  // === Top Logo (Centered) ===
  doc.addImage(punjabPoliceLogo, "PNG", pageWidth / 2 - 55, 60, 110, 110);

  // === Main Title ===
  doc.setFont("times", "bold");
  doc.setFontSize(36);
  doc.text("CERTIFICATE OF ACHIEVEMENT", pageWidth / 2, 200, {
    align: "center",
  });

  doc.setFontSize(18);
  doc.text("PRESENTED BY", pageWidth / 2, 240, { align: "center" });

  doc.setFontSize(28);
  doc.text("PUNJAB POLICE", pageWidth / 2, 275, { align: "center" });

  // === Description ===
  doc.setFont("times", "italic");
  doc.setFontSize(18);
  doc.text(
    `This is to certify that ${username} has successfully completed the assessment.`,
    pageWidth / 2,
    330,
    { align: "center" }
  );

  doc.text(
    `Demonstrating dedication, hard work, and commitment to excellence.`,
    pageWidth / 2,
    355,
    { align: "center" }
  );

  // === Performance Table (Center) ===
  const boxX = pageWidth / 2 - 200;
  const boxY = 400;

  doc.setDrawColor(0);
  doc.rect(boxX, boxY, 400, 120);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Performance Summary", pageWidth / 2, boxY - 10, { align: "center" });

  doc.text("Metric", boxX + 60, boxY + 25);
  doc.text("Value", boxX + 260, boxY + 25);
  doc.line(boxX, boxY + 35, boxX + 400, boxY + 35);

  doc.setFont("helvetica", "normal");
  doc.text("Score", boxX + 60, boxY + 60);
  doc.text(`${score}/${totalQuestions}`, boxX + 260, boxY + 60);

  doc.text("Percentage", boxX + 60, boxY + 85);
  doc.text(`${percentage.toFixed(2)}%`, boxX + 260, boxY + 85);

  doc.text("Grade", boxX + 60, boxY + 110);
  doc.text(`${grade} (${meaning})`, boxX + 260, boxY + 110);

  // === Right-Side Grading Table (Aligned & Lowered to avoid overlap) ===
  const gradeX = pageWidth - 220; // aligned near right border
  const gradeY = 410; // lowered to sit below the performance summary

  doc.setDrawColor(0);
  doc.rect(gradeX, gradeY, 180, 140);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Grading Format", gradeX + 90, gradeY - 10, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);

  doc.text("Grade", gradeX + 10, gradeY + 15);
  doc.text("Range", gradeX + 60, gradeY + 15);
  doc.text("Meaning", gradeX + 115, gradeY + 15);
  doc.line(gradeX, gradeY + 22, gradeX + 180, gradeY + 22);

  const gradeTable = [
    ["A+", "90-100%", "Outstanding"],
    ["A", "80-89%", "Excellent"],
    ["B", "70-79%", "Good"],
    ["C", "60-69%", "Satisfactory"],
    ["D", "50-59%", "Needs Improvement"],
    ["F", "<50%", "Failed"],
  ];

  let yPos = gradeY + 38;
  doc.setFont("helvetica", "normal");
  gradeTable.forEach(([g, r, m]) => {
    doc.text(g, gradeX + 10, yPos);
    doc.text(r, gradeX + 60, yPos);
    doc.text(m, gradeX + 115, yPos);
    yPos += 17;
  });

  // === QR Code (Adjusted Bottom-Left inside white area) ===
  doc.addImage(qrDataURL, "PNG", 130, pageHeight - 160, 120, 120);

  // === Signature (Bottom-Right) ===
  doc.addImage(signatureImage, "PNG", pageWidth - 250, pageHeight - 190, 180, 80);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Authorized Signatory", pageWidth - 165, pageHeight - 95, {
    align: "center",
  });

  // === Footer ===
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("SPMU CELL", pageWidth / 2, pageHeight - 25, { align: "center" });

 const pdfBlob = doc.output("blob");
  return pdfBlob;
}

export default generateCertificate;
