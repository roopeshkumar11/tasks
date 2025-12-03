import axios from "axios";

async function generateContractText(data) {
const prompt = `
You are an AI legal assistant specializing in drafting formal contracts.
Generate a legally formatted and professional ${data.contractType} between the following parties:

Party A: ${data.partyA}
Party B: ${data.partyB}

Contract Details:
- Start Date: ${data.startDate || "N/A"}
- End Date: ${data.endDate || "N/A"}
- Payment Terms: ${data.paymentTerms || "N/A"}
- Scope/Description: ${data.scope || "N/A"}
- Additional Clauses: ${data.additionalNotes || "None"}

Requirements:
1. The contract should be divided into numbered sections and clauses.
2. Include a formal introduction, definitions, obligations, payment terms, liability, confidentiality, termination clauses, and governing law.
3. Add headings, subheadings, and proper paragraph spacing for readability.
4. Include a signature block at the end with placeholders for Party A and Party B.
5. Reference the parties and dates accurately throughout the document.
6. Ensure the tone is professional, clear, and legally plausible (without providing actual legal advice).

Output the full contract in well-structured text ready to be converted into a Microsoft Word (.docx) document.
`;
  const endpoint = `https://api-inference.huggingface.co/models/${MODEL}`;

  try {
   const response = await axios.post(
  endpoint,
  { inputs: prompt, parameters: { max_new_tokens: 1024, temperature: 0.2, do_sample: false } },
  {
    headers: {
      Authorization: `Bearer ${HF_API_KEY}`,
      "Content-Type": "application/json",
    },
    timeout: 180000, // increase timeout for longer generation
  }
);

    // Hugging Face inference API can return different shapes.
    // Try common places for generated text:
    if (!response || !response.data) throw new Error("No response from HF");

    // If model returns an array with generated_text
    if (Array.isArray(response.data) && response.data[0]?.generated_text) {
      return response.data[0].generated_text;
    }

    // If model returns an object with generated_text
    if (response.data.generated_text) return response.data.generated_text;

    // If model returns a string directly
    if (typeof response.data === "string") return response.data;

    // Fallback: stringify whole response
    return JSON.stringify(response.data);
  } catch (err) {
    console.error("LLM service error:", err.message || err);
    // Return a simple fallback so doc generation can be tested offline
    return `Contract between ${data.partyA} and ${data.partyB}\n\n1. TERM\nStart: ${data.startDate}\nEnd: ${data.endDate}\n\n2. PAYMENT\n${data.paymentTerms}\n\nSignatures:\n\n___________________\n${data.partyA}\n\n___________________\n${data.partyB}\n`;
  }
}

export default generateContractText;
