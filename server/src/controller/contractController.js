import generateContract from "../services/docServices.js";

 const generateContractController = async (req, res) => {
  try {
    const docBuffer = await generateContract(req.body);

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );
    res.setHeader("Content-Disposition", "attachment; filename=contract.docx");

    res.send(docBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Contract generation failed" });
  }
};

export default generateContractController;
