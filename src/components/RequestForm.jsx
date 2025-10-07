import {
  Box,
  MenuItem,
  Select,
  TextField,
  FormControl,
  InputLabel,
  Button,
} from "@mui/material";
import React from "react";
import { useNavigate } from "react-router";

const RequestForm = () => {
  const navigate = useNavigate();

  const [category, setCategory] = React.useState("");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleChange = (event) => {
    setCategory(event.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Request submitted!");
    const services = JSON.parse(localStorage.getItem("services")) || [];
    services.push({
      id: Date.now(),
      category,
      name,
      email,
      status: "pending",
      message,
    });
    localStorage.setItem("services", JSON.stringify(services));
    setCategory("");
    setName("");
    setEmail("");
    setMessage("");

    navigate("/requests");
  };

  return (
    <>
      <Box sx={{ m: 2, display: "flex", justifyContent: "center" }}>
        <Box sx={{ width: "50%", textAlign: "center" }}>
          <h1>Request Form</h1>
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <TextField
                id="outlined-basic"
                label="Full Name"
                variant="outlined"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <TextField
                id="outlined-basic"
                label="Email Address"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Category</InputLabel>
                <Select
                  sx={{ textAlign: "left" }}
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={category}
                  label="Category"
                  onChange={handleChange}
                >
                  <MenuItem value={"document request"}>
                    document request
                  </MenuItem>
                  <MenuItem value={"technical assistance"}>
                    technical assistance
                  </MenuItem>
                  <MenuItem value={"library inquiries"}>
                    library inquiries
                  </MenuItem>
                </Select>
              </FormControl>

              <TextField
                id="outlined-basic"
                label="Message"
                variant="outlined"
                multiline
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <Button variant="contained" color="primary" type="submit">
                Submit
              </Button>
            </Box>
          </form>
        </Box>
      </Box>
    </>
  );
};

export default RequestForm;
