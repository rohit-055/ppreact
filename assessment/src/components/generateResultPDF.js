// generateResultPDF.js
import jsPDF from 'jspdf';

export const generateResultPDF = (username, questions, score, totalQuestions, percentage) => {
  const doc = new jsPDF();
  let yPosition = 20;

  // Title
  doc.setFontSize(20);
  doc.setTextColor(40, 53, 147);
  doc.text('Test Results Summary', 105, yPosition, { align: 'center' });
  yPosition += 15;

  // User info
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text(`Candidate: ${username}`, 20, yPosition);
  yPosition += 8;
  doc.text(`Score: ${score}/${totalQuestions} (${percentage.toFixed(2)}%)`, 20, yPosition);
  yPosition += 8;
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, yPosition);
  yPosition += 15;

  // Summary
  const attempted = questions.filter(q => q.isAttempted).length;
  const correct = questions.filter(q => q.isCorrect).length;
  const wrong = attempted - correct;
  const notAttempted = totalQuestions - attempted;

  doc.setFontSize(14);
  doc.setTextColor(40, 53, 147);
  doc.text('Summary:', 20, yPosition);
  yPosition += 10;

  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(`✓ Attempted: ${attempted}`, 30, yPosition);
  yPosition += 6;
  doc.text(`✓ Correct: ${correct}`, 30, yPosition);
  yPosition += 6;
  doc.text(`✗ Wrong: ${wrong}`, 30, yPosition);
  yPosition += 6;
  doc.text(`○ Not Attempted: ${notAttempted}`, 30, yPosition);
  yPosition += 15;

  // Questions breakdown
  doc.setFontSize(14);
  doc.setTextColor(40, 53, 147);
  doc.text('Question Details:', 20, yPosition);
  yPosition += 10;

  questions.forEach((q, index) => {
  if (yPosition > 270) {
    doc.addPage();
    yPosition = 20;
  }

  doc.setFontSize(10);
  
  // Question number and status
  let status = '';
  let statusColor = [0, 0, 0];
  
  if (!q.isAttempted) {
    status = 'Not Attempted';
    statusColor = [128, 128, 128];
  } else if (q.isCorrect) {
    status = 'Correct';
    statusColor = [0, 128, 0];
  } else {
    status = 'Wrong';
    statusColor = [255, 0, 0];
  }

  doc.setTextColor(...statusColor);
  doc.text(`Q${index + 1}: ${status}`, 25, yPosition);
  yPosition += 5;

  // Question text
  doc.setTextColor(0, 0, 0);
  const questionLines = doc.splitTextToSize(q.question, 160);
  doc.text(questionLines, 30, yPosition);
  yPosition += (questionLines.length * 5) + 3;

  // User's answer - with validation
  if (q.isAttempted && q.userAnswer !== null && q.userAnswer >= 0 && q.userAnswer < 4) {
    doc.setTextColor(255, 0, 0);
    doc.text(`Your Answer: ${String.fromCharCode(65 + q.userAnswer)}. ${q.options[q.userAnswer]}`, 30, yPosition);
    yPosition += 5;
  } else if (q.isAttempted) {
    doc.setTextColor(255, 0, 0);
    doc.text(`Your Answer: Not properly saved`, 30, yPosition);
    yPosition += 5;
  }

  // Correct answer - with validation
  if (q.correctAnswer !== null && q.correctAnswer >= 0 && q.correctAnswer < 4) {
    if (!q.isCorrect && q.isAttempted) {
      doc.setTextColor(0, 128, 0);
      doc.text(`Correct Answer: ${String.fromCharCode(65 + q.correctAnswer)}. ${q.options[q.correctAnswer]}`, 30, yPosition);
      yPosition += 5;
    }
  } else {
    doc.setTextColor(0, 128, 0);
    doc.text(`Correct Answer: Not available`, 30, yPosition);
    yPosition += 5;
  }

  yPosition += 8;
});
  // // Save PDF
  // doc.save(`Test_Results_${username}_${new Date().toISOString().split('T')[0]}.pdf`);
   const pdfBlob = doc.output("blob");
  return pdfBlob;
};
export default generateResultPDF;