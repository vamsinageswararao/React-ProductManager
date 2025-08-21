import {
  Button,
  Container,
  Grid,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import debounce from "lodash.debounce";
import ProductList from "./ProdcutList";
import PaginationControls from "./PaginationControls";
import ProductForm from "./ProductForm";
import SearchAppBar from "./SearchAppBar";
import ProductCard from "./ProductCard";

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [openForm, setOpenForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 6;

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => {
        console.log("No data from server");
      });
  }, []);

  const handleSearch = useMemo(
    () => debounce((val) => setSearch(val), 500),
    []
  );

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSave = (product) => {
    if (product.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...product } : p))
      );
    } else {
      setProducts((prev) => [
        ...prev,
        {
          ...product,
          id: prev.length + 1,
          createdAt: new Date().toISOString(),
        },
      ]);
    }
    setOpenForm(false);
    setEditProduct(null);
  };

  return (
    <>
      <SearchAppBar onSearch={handleSearch} />
      <Container sx={styles.mainContainer}>
        <ToggleButtonGroup
          value={view}
          exclusive
          onChange={(e, next) => next && setView(next)}
          sx={{ mb: 2 }}
          size="small"
        >
          <ToggleButton value="list">List View</ToggleButton>
          <ToggleButton value="grid">Grid View</ToggleButton>
        </ToggleButtonGroup>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setOpenForm(true);
            setEditProduct(false);
          }}
          sx={{ ml: 2, float: { md: "right" } }}
        >
          Add Product
        </Button>

        {view === "list" ? (
          <ProductList
            products={paginated}
            onEdit={setEditProduct}
            setOpenForm={setOpenForm}
          />
        ) : (
          <Grid container spacing={2} justifyContent={"center"}>
            {paginated.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p.id}>
                <ProductCard
                  product={p}
                  onEdit={setEditProduct}
                  setOpenForm={setOpenForm}
                />
              </Grid>
            ))}
          </Grid>
        )}

        <PaginationControls
          total={filtered.length}
          page={page}
          onChange={(e, val) => setPage(val)}
          pageSize={PAGE_SIZE}
        />

        <ProductForm
          open={openForm || !!editProduct}
          onClose={() => {
            setOpenForm(false);
            setEditProduct(null);
          }}
          onSave={handleSave}
          product={editProduct}
        />
      </Container>
    </>
  );
};

const styles = {
  mainContainer: {
    padding: "16px",
    background: "blanchedalmond",
    borderRadius: "8px",
    width: { xs: "fit-content", md: "auto" },
  },
};

export default ProductManager;
