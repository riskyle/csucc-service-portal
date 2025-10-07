import { Box } from "@mui/material";

const About = () => {
  return (
    <>
      <Box sx={{ p: 2 }}>
        <h1>CSUCC Service Portal</h1>
        <p>
          Welcome to the CSUCC Service Portal. How can we assist you today?
          <ul>
            <li>Request a document</li>
            <li>Get technical assistance</li>
            <li>Inquire about library services</li>
          </ul>
        </p>
      </Box>
    </>
  );
};

export default About;
