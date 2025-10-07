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

function createData(id, name, email, category, message) {
  return { id, name, email, category, message };
}

const rows = [
  createData(
    2021,
    "John Doe",
    "cautor3@gmail.com",
    "document request",
    "Need a copy of my TOR"
  ),
  createData(
    2001,
    "John Michael",
    "john123@gmail.com",
    "technical assistance",
    "Need help with my account"
  ),
  createData(
    2019,
    "Kyle Reyes",
    "kyle.reyes@gmail.com",
    "library inquiries",
    "Need to reserve a book"
  ),
  createData(
    2018,
    "Jane Smith",
    "jane.smith@gmail.com",
    "document request",
    "Need a copy of my transcript"
  ),
];

const RequestList = () => {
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
  }, []);

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>ID (#student id)</TableCell>
            <TableCell align="right">Name</TableCell>
            <TableCell align="right">Email</TableCell>
            <TableCell align="right">Category</TableCell>
            <TableCell align="right">Messages</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.id}
              </TableCell>
              <TableCell align="right">{row.name}</TableCell>
              <TableCell align="right">{row.email}</TableCell>
              <TableCell align="right">{row.category}</TableCell>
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
