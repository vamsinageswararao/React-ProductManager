import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Chip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

const ProductList = ({ products, onEdit, setOpenForm }) => (
  <Table>
    <TableHead>
      <TableRow>
        {tableHeaders.map((head) => (
          <TableCell key={head} sx={{ fontWeight: "bold" }}>
            {head}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
    <TableBody>
      {products.map((p) => (
        <TableRow key={p.id}>
          <TableCell>{p.name}</TableCell>
          <TableCell>₹{p.price}</TableCell>
          <TableCell>{p.category}</TableCell>
          <TableCell>{p.stock}</TableCell>
          <TableCell>
            <Chip
              label={p.isActive ? "Active" : "Inactive"}
              color={p.isActive ? "success" : "default"}
            />
          </TableCell>
          <TableCell>
            {p.tags?.map((tag) => (
              <Chip key={tag} label={tag} size="small" sx={{ mr: 0.5 }} />
            ))}
          </TableCell>
          <TableCell>{new Date(p.createdAt).toLocaleDateString()}</TableCell>
          <TableCell>
            <IconButton
              onClick={() => {
                onEdit(p);
                setOpenForm(true);
              }}
            >
              <EditIcon />
            </IconButton>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

const tableHeaders = [
  "Name",
  "Price",
  "Category",
  "Stock",
  "Status",
  "tags",
  "CreatedAt",
  "Actions",
];

export default ProductList;
