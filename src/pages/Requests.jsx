import { Box, Button } from "@mui/material";
import RequestList from "../components/RequestList";

const Requests = () => {
  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          color="primary"
          sx={{ m: 2 }}
          href="/request-form"
        >
          Create New Request
        </Button>
      </Box>
      <RequestList />
    </Box>
  );
};

export default Requests;
