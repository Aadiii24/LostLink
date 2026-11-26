import { useState } from "react";
import axios from "axios";

function ReportItem() {
  const [preview, setPreview] = useState(null);
  const [imageName, setImageName] = useState("");

  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    description: "",
    location: "",
    dateLost: "",
    contact: "",
    status: "Lost",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setImageName(file.name);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(
        "https://lostlink-backend-7yfh.onrender.com/api/items",
        formData
      );

      alert(response.data.message);

      setFormData({
        itemName: "",
        category: "",
        description: "",
        location: "",
        dateLost: "",
        contact: "",
        status: "Lost",
      });

      setPreview(null);
      setImageName("");
    } catch (error) {
      console.error("Submission error:", error);
      alert("Failed to submit item report. Please try again.");
    }
  };

  return (
    <div className="report-container">
      <div className="report-card">
        <h1>Report an Item</h1>
        <p className="report-subtitle">
          Help someone reconnect with their belongings.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Report Type</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="Lost">I Lost an Item</option>
              <option value="Found">I Found an Item</option>
            </select>
          </div>

          <div className="form-group">
            <label>Item Name</label>
            <input
              type="text"
              name="itemName"
              placeholder="e.g. Black wallet, AirPods"
              value={formData.itemName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              <option value="Electronics">Electronics</option>
              <option value="Wallet & Accessories">Wallet & Accessories</option>
              <option value="Documents">Documents</option>
              <option value="Bags">Bags</option>
              <option value="Clothing">Clothing</option>
              <option value="Books & Stationery">Books & Stationery</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              rows="4"
              placeholder="Describe the item, colour, features, etc."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              placeholder="Where was the item lost or found?"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="dateLost"
              value={formData.dateLost}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Contact Information</label>
            <input
              type="text"
              name="contact"
              placeholder="Phone number or email"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Upload Item Image</label>
            <label className="upload-box">
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />

              {preview ? (
                <img
                  src={preview}
                  alt="Uploaded item"
                  className="image-preview"
                />
              ) : (
                <>
                  <span className="upload-icon">📷</span>
                  <p>Click to upload an image</p>
                  <span className="upload-hint">PNG, JPG or JPEG</span>
                </>
              )}
            </label>

            {imageName && (
              <p className="file-name">Selected: {imageName}</p>
            )}
          </div>

          <button type="submit" className="report-submit">
            Submit Report
          </button>
        </form>
      </div>
    </div>
  );
}

export default ReportItem;