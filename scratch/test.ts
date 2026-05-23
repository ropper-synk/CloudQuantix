import { generateInternLetterPDF } from '../lib/pdfGenerator';
import fs from 'fs';

async function main() {
  try {
    const student = {
      id: "1",
      name: "Test Student",
      email: "test@example.com",
      branch: "Computer Science",
      passoutYear: 2026,
    };
    
    console.log("Generating completion letter...");
    const pdfBuffer = await generateInternLetterPDF(
      student as any,
      'completion'
    );
    
    fs.writeFileSync('test_completion.pdf', pdfBuffer);
    console.log("Success!");
  } catch (err) {
    console.error("Error generated:");
    console.error(err);
  }
}

main();
