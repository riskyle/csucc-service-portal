import { Box, MenuItem, Select, TextField } from "@mui/material";
import React from "react";

const RequestForm = () => {
  const [category, setCategory] = React.useState("");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleChange = (event) => {
    setCategory(event.target.value);
  };

  const handleSubmit = () =>{
    
  }

  return (
    <>
      <Box sx={{ m: 2, display: "flex", justifyContent: "center" }}>
        <Box sx={{ width: "50%", textAlign: "center" }}>
          <h1>Request Form</h1>
          <form>
            <TextField
              id="outlined-basic"
              label="Outlined"
              variant="outlined"
              placeholder="Full Name"
            />

            <TextField
              id="outlined-basic"
              label="Outlined"
              variant="outlined"
              placeholder="Email Address"
            />

            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={category}
              label="Category"
              onChange={handleChange}
            >
              <MenuItem value={10}>Ten</MenuItem>
              <MenuItem value={20}>Twenty</MenuItem>
              <MenuItem value={30}>Thirty</MenuItem>
            </Select>

            <TextField
              id="outlined-basic"
              label="Outlined"
              variant="outlined"
              multiline
              rows={4}
              placeholder="Your Message"
            />
            <button type="submit">Submit</button>
          </form>
        </Box>
      </Box>
    </>
  );
};

export default RequestForm;
