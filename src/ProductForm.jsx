import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

const ProductForm = ({ open, onClose, onSave, product }) => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    isActive: true,
    tags: [],
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) setForm(product);
    else {
      setForm({
        name: "",
        price: "",
        category: "",
        stock: "",
        description: "",
        isActive: true,
        tags: [],
      });
    }
  }, [product]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTagChange = (e) => {
    setForm({ ...form, tags: e.target.value.split(",").map((t) => t.trim()) });
  };

  const validate = () => {
    let errs = {};
    if (!form.name) errs.name = "Name is required";
    if (!form.price) errs.price = "Price is required";
    if (!form.category) errs.category = "Category is required";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onSave(form);
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{product ? "Edit Product" : "Add Product"}</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          margin="dense"
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={!!errors.name}
          helperText={errors.name}
        />
        <TextField
          fullWidth
          margin="dense"
          label="Price"
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          error={!!errors.price}
          helperText={errors.price}
        />
        <TextField
          fullWidth
          margin="dense"
          label="Category"
          name="category"
          value={form.category}
          onChange={handleChange}
          error={!!errors.category}
          helperText={errors.category}
        />
        <TextField
          fullWidth
          margin="dense"
          label="Stock"
          name="stock"
          type="number"
          value={form.stock}
          onChange={handleChange}
        />
        <TextField
          fullWidth
          margin="dense"
          label="Tags (comma separated)"
          name="tags"
          value={form.tags.join(", ")}
          onChange={handleTagChange}
        />
        <TextField
          fullWidth
          margin="dense"
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
        />
      </DialogContent>
      <DialogActions sx={{ mb: 2, mr: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductForm;
