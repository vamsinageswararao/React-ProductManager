import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  IconButton,
  Stack,
  CardActionArea,
  Box,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

const ProductCard = ({ product, onEdit, setOpenForm }) => (
  <Card
    sx={{
      width: 300,
      height: 420,
      display: "flex",
      flexDirection: "column",
    }}
  >
    <CardActionArea
      sx={{
        flexGrow: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
      }}
    >
      <CardMedia
        component="img"
        image="/images/headphones.jpg"
        alt={product.name}
        sx={{
          height: 160,
          objectFit: "cover",
        }}
      />
      <CardContent
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
      >
        <Typography variant="h6" noWrap>
          {product.name}
        </Typography>
        <Typography variant="body2">₹{product.price}</Typography>
        <Typography variant="body2">{product.category}</Typography>
        <Typography variant="body2">Stock: {product.stock}</Typography>

        <Chip
          label={product.isActive ? "Active" : "Inactive"}
          color={product.isActive ? "success" : "default"}
          size="small"
          sx={{ mt: 1 }}
        />

        <Stack direction="row" spacing={1} mt={1} flexWrap="wrap">
          {product.tags?.map((tag) => (
            <Chip key={tag} label={tag} size="small" />
          ))}
        </Stack>

        <Typography variant="caption" display="block" sx={{ mt: "auto" }}>
          CreatedAt : {new Date(product.createdAt).toLocaleDateString()}
        </Typography>
      </CardContent>
    </CardActionArea>

    <Box sx={{ p: 1, textAlign: "right" }}>
      <IconButton
        onClick={() => {
          onEdit(product);
          setOpenForm(true);
        }}
      >
        <EditIcon />
      </IconButton>
    </Box>
  </Card>
);

export default ProductCard;
