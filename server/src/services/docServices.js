import { Document, Packer, Paragraph, TextRun } from "docx";
import generateContractText from "./llmService.js";

 async function generateContract(formData) {
  const contractText = await generateContractText(formData);

  
  const paragraphs = contractText.split(/\r?\n/).map((line) => {
    const trimmed = line.trim();

    if (!trimmed) return new Paragraph(""); // blank line

    // small heuristic: bold headings that end with ":" or are all caps
    if (/:$/.test(trimmed) || (/^[A-Z0-9\s]+$/.test(trimmed) && trimmed.length < 60)) {
      return new Paragraph({
        children: [new TextRun({ text: trimmed, bold: true })],
      });
    }

    return new Paragraph(trimmed);
  });

  const doc = new Document({
    sections: [
      {
        children: paragraphs,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  return buffer;
}

export default generateContract;
