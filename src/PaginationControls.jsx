import React from "react";
import { Pagination, Stack } from "@mui/material";

const PaginationControls = ({ total, page, onChange, pageSize }) => {
  const count = Math.ceil(total / pageSize);
  return (
    <Stack alignItems="center" sx={{ mt: 2 }}>
      <Pagination
        count={count}
        page={page}
        onChange={onChange}
        color="primary"
      />
    </Stack>
  );
};

export default PaginationControls;
