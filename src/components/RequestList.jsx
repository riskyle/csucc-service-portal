import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button } from "@mui/material";
import { Link } from "react-router";

const RequestList = () => {
  const [services, setServices] = React.useState([]);

  const getServicesLS = () => {
    const storedServices = JSON.parse(localStorage.getItem("services")) || [];
    setServices(storedServices);
  };

  const getData = async () => {
    try {
      const response = await fetch(
        "https://mockfast.io/backend/apitemplate/get/E13D5DRDPG"
      );
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  React.useEffect(() => {
    getData();
    getServicesLS();
  }, []);

  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.role !== "admin") {
    window.location.href = "/";
  }

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell align="right">ID</TableCell>
            <TableCell align="right">Name</TableCell>
            <TableCell align="right">Email</TableCell>
            <TableCell align="right">Category</TableCell>
            <TableCell align="right">Messages</TableCell>
            <TableCell align="right">Status</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {services.map((row) => (
            <TableRow
              key={row.name}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell align="right">{row.id}</TableCell>
              <TableCell align="right">{row.name}</TableCell>
              <TableCell align="right">{row.email}</TableCell>
              <TableCell align="right">{row.category}</TableCell>
              <TableCell align="right">{row.status}</TableCell>
              <TableCell align="right">{row.message}</TableCell>
              <TableCell align="right">
                <Link to={`/request-details/${row.id}`}>
                  <Button variant="contained" color="primary">
                    View
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default RequestList;
