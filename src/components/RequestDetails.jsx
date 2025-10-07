import { useParams } from "react-router";
import React from "react";
import {
  Container,
  Paper,
  Typography,
  Box,
  Chip,
  Divider,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";

const RequestDetails = () => {
  let params = useParams();
  const [details, setDetails] = React.useState(null);
  const [newStatus, setNewStatus] = React.useState("");

  React.useEffect(() => {
    getDetails();
  }, []);

  const getDetails = () => {
    const storedServices = JSON.parse(localStorage.getItem("services")) || [];
    setDetails(
      storedServices.find((service) => service.id.toString() === params.id)
    );
  };

  const handleStatusChange = (event) => {
    setNewStatus(event.target.value);
  };

  const updateStatus = () => {
    const storedServices = JSON.parse(localStorage.getItem("services")) || [];
    const updatedServices = storedServices.map((service) => {
      if (service.id.toString() === params.id) {
        return { ...service, status: newStatus };
      }
      return service;
    });
    localStorage.setItem("services", JSON.stringify(updatedServices));
    setDetails((prevDetails) => ({ ...prevDetails, status: newStatus }));
    setNewStatus("");
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "warning";
      case "completed":
        return "success";
      case "rejected":
        return "error";
      default:
        return "default";
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Typography variant="h4" component="h1" fontWeight="bold">
            Request Details
          </Typography>
          <Chip label={`ID: ${params.id}`} variant="outlined" color="primary" />
        </Box>

        <Divider sx={{ mb: 3 }} />

        {details ? (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Status
                  </Typography>
                  <Chip
                    label={details.status}
                    color={getStatusColor(details.status)}
                    variant="filled"
                  />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Category
                  </Typography>
                  <Typography variant="body1">{details.category}</Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Name
                  </Typography>
                  <Typography variant="body1">{details.name}</Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Email
                  </Typography>
                  <Typography variant="body1">{details.email}</Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Message
                  </Typography>
                  <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                    {details.message}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Update Status
                  </Typography>
                  <Box display="flex" gap={2} alignItems="center">
                    <FormControl sx={{ minWidth: 200 }}>
                      <InputLabel>New Status</InputLabel>
                      <Select
                        value={newStatus}
                        onChange={handleStatusChange}
                        label="New Status"
                      >
                        <MenuItem value="pending">Pending</MenuItem>
                        <MenuItem value="completed">Completed</MenuItem>
                        <MenuItem value="rejected">Rejected</MenuItem>
                      </Select>
                    </FormControl>
                    <Button
                      variant="contained"
                      onClick={updateStatus}
                      disabled={!newStatus}
                    >
                      Update Status
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        ) : (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            py={4}
          >
            <CircularProgress />
            <Typography variant="body1" sx={{ ml: 2 }}>
              Loading request details...
            </Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default RequestDetails;
