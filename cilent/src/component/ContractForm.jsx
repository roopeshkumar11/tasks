import { useState } from "react";
import axios from "axios";

export default function ContractForm() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
   const res = await axios.post("http://localhost:5000/api/generate-contract", form, { responseType: "blob" });


      const blob = new Blob([res.data], {
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      });

      setDownloadUrl(URL.createObjectURL(blob));
    } catch {
      alert("Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white w-full max-w-lg rounded-lg shadow-md p-8 border">
        
        <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">
          Contract Generator
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            name="partyA"
            placeholder="Party A Name"
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-blue-500 outline-none"
          />

          <input
            name="partyB"
            placeholder="Party B Name"
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-blue-500 outline-none"
          />

          <select
            name="contractType"
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white focus:ring-1 focus:ring-blue-500 outline-none"
          >
            <option value="">Select Contract Type</option>
            <option value="Service Agreement">Service Agreement</option>
            <option value="NDA">NDA</option>
            <option value="Rental Agreement">Rental Agreement</option>
          </select>

          <div className="flex gap-4">
            <input
              type="date"
              name="startDate"
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-blue-500 outline-none"
            />

            <input
              type="date"
              name="endDate"
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>

          <textarea
            name="paymentTerms"
            placeholder="Payment Terms"
            onChange={handleChange}
            required
            className="w-full h-24 border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-blue-500 outline-none"
          />

          <textarea
            name="additionalNotes"
            placeholder="Additional Notes"
            onChange={handleChange}
            className="w-full h-24 border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-blue-500 outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition disabled:bg-blue-400"
          >
            {loading ? "Generating..." : "Generate Contract"}
          </button>
        </form>

        {downloadUrl && (
          <a
            href={downloadUrl}
            download="contract.docx"
            className="block text-center mt-4 text-blue-600 underline"
          >
            Download Contract
          </a>
        )}
      </div>
    </div>
  );
}
