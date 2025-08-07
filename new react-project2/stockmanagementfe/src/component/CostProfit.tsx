import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import axios from "axios";
import { useEffect, useState } from "react";
import TablePagination from "@mui/material/TablePagination";
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#4a148c", // ใช้สีน้ำเงินเข้ม
    // backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
  "&.redText": {
    color: "red",
  },
  "&.greenText": {
    color: "green",
  },
  "&.blackText": {
    color: "black",
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: '#f3e5f5', // Custom color for odd rows
  },
  '&:nth-of-type(even)': {
    backgroundColor: theme.palette.common.white, // White color for even rows
  },
  // Hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));


interface stock {
  stock: any;
  name: string;
  inStock: number;
  sellPrice: number;
  totalBoughtQuantity: number;
  totalSellQuantity: number;
  totalCost: number;
  totalSell: number;
  totalProfit: number;
}

export default function CostProfit() {
  const [data, setData] = useState<stock[]>([]);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  useEffect(() => {
    axios
      .get("http://localhost:8000/stocks/")
      .then((res) => setData(res.data.data))
      .catch((err) => console.log(err));
  }, []);
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <Paper sx={{ maxWidth: "850px", margin: "auto", marginTop: "5%" }}>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>No</StyledTableCell>
              <StyledTableCell align="left">NAME</StyledTableCell>
              <StyledTableCell align="right"> QUANTITY BUY</StyledTableCell>
              <StyledTableCell align="right">TOTAL COST($)</StyledTableCell>
              <StyledTableCell align="right">QUANTITY SELL</StyledTableCell>
              <StyledTableCell align="right">TOTAL SELL($)</StyledTableCell>
              <StyledTableCell align="right">TOTAL PROFIT($)</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((d, i) => (
                <StyledTableRow key={i}>
                  <StyledTableCell component="th" scope="row">
                    {i + 1}
                  </StyledTableCell>
                  <StyledTableCell align="left">
                    {d.stock.products.name}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                    {d.stock.products.totalBoughtQuantity.toLocaleString()}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                   {d.stock.products.totalCost.toLocaleString()}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                    {d.stock.products.totalSellQuantity.toLocaleString()}
                  </StyledTableCell>
                  <StyledTableCell align="right">
                   {d.stock.products.totalSell.toLocaleString()}
                  </StyledTableCell>
                  <StyledTableCell
                    align="right"
                    className={
                      d.stock.products.totalProfit > 0
                        ? "greenText"
                        : d.stock.products.totalProfit === 0
                        ? "blackText"
                        : "redText"
                    }
                  >
                     {d.stock.products.totalProfit.toLocaleString()}
                  </StyledTableCell>
                </StyledTableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
