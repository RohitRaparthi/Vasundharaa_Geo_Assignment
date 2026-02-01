import { useState } from "react";
import "./form.css";

export default function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    id: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const validate = () => {
    let temp = {};
    if (!formData.name.trim()) temp.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(formData.email))
      temp.email = "Invalid email";
    if (!formData.id.trim()) temp.id = "ID is required";
    if (!formData.password) temp.password = "Password is required";
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;

    setSubmittedData(formData);
    setFormData({ name: "", email: "", id: "", password: "" });
  };

  return (
    <section>
      <h2>User Form</h2>

      <form onSubmit={handleSubmit}>
        {["name", "email", "id"].map(field => (
          <div key={field}>
            <input
              placeholder={field}
              value={formData[field]}
              onChange={e =>
                setFormData({ ...formData, [field]: e.target.value })
              }
            />
            <span className="error">{errors[field]}</span>
          </div>
        ))}

        <div>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="password"
            value={formData.password}
            onChange={e =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
          <button
            type="button"
            className="show"
            onClick={() => setShowPassword(!showPassword)}
          >
            Show / Hide
          </button>
          <span className="error">{errors.password}</span>
        </div>

        <button type="submit">Submit</button>
      </form>

      {submittedData && (
        <pre>{JSON.stringify(submittedData, null, 2)}</pre>
      )}
    </section>
  );
}
