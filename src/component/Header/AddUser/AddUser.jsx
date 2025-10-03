import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function AddUser({ onAddUser }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    username: "",
    website: "",
    companyName: "",
    companyCatchPhrase: "",
    addressCity: "",
    addressStreet: "",
    addressZipCode: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddUser(form);
    setForm({
      name: "",
      email: "",
      phone: "",
      username: "",
      website: "",
      companyName: "",
      companyCatchPhrase: "",
      addressCity: "",
      addressStreet: "",
      addressZipCode: ""
    });
  };

  return (
    <Form onSubmit={handleSubmit} className="mt-4">
      <Form.Group className="mb-3">
        <Form.Label>Full Name</Form.Label>
        <Form.Control
          type="text"
          name="name"
          placeholder="Enter Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Phone</Form.Label>
        <Form.Control
          type="text"
          name="phone"
          placeholder="Enter Phone"
          value={form.phone}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Username</Form.Label>
        <Form.Control
          type="text"
          name="username"
          placeholder="Enter Username"
          value={form.username}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Website</Form.Label>
        <Form.Control
          type="text"
          name="website"
          placeholder="Enter Website"
          value={form.website}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Company Name</Form.Label>
        <Form.Control
          type="text"
          name="companyName"
          placeholder="Enter Company Name"
          value={form.companyName}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Company Catchphrase</Form.Label>
        <Form.Control
          type="text"
          name="companyCatchPhrase"
          placeholder="Enter Company Catchphrase"
          value={form.companyCatchPhrase}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Address City</Form.Label>
        <Form.Control
          type="text"
          name="addressCity"
          placeholder="Enter City"
          value={form.addressCity}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Address Street</Form.Label>
        <Form.Control
          type="text"
          name="addressStreet"
          placeholder="Enter Street"
          value={form.addressStreet}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Address Zip Code</Form.Label>
        <Form.Control
          type="text"
          name="addressZipCode"
          placeholder="Enter Zip Code"
          value={form.addressZipCode}
          onChange={handleChange}
        />
      </Form.Group>

      <Button variant="primary" type="submit">
        Add User
      </Button>
    </Form>
  );
}

export default AddUser;
