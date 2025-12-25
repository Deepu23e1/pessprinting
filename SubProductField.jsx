import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Grid,
  TextField,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import { LoadingButton } from "@mui/lab";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { postData, getData } from "./Service/fetchnodeadminservices";
import { userStyle } from "./CategoryCss";

export default function SubProductField() {
  const classes = userStyle();

  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [label, setLabel] = useState("");
  const [type, setType] = useState("text");
  const [required, setRequired] = useState(false);
  const [loading, setLoading] = useState(false);

  // ---------- Load Products ----------
  const fetchProducts = async () => {
    const result = await getData("products/show");
    setProducts(result.data || []);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ---------- Save Field ----------
  const handleSubmit = async () => {
    if (!productId || !label) {
      Swal.fire("Error", "Product & Label required", "error");
      return;
    }

    setLoading(true);

    const fieldKey = label
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "_")
      .replace(/[^\w_]/g, "");

    const body = {
      productId,
      label,
      fieldKey,
      type,
      required,
    };

    const result = await postData("productfield/addfield", body);

    setLoading(false);

    if (result?.data) {
      Swal.fire("Success", "Field added successfully", "success");
      setLabel("");
      setType("text");
      setRequired(false);
    } else {
      Swal.fire("Error", result?.message || "Failed", "error");
    }
  };

  return (
    <div className={classes.root}>
      <div className={classes.box}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <div className={classes.headingStyle}>
              PRODUCT FIELD (LABEL) REGISTER
            </div>
          </Grid>

          {/* Product Dropdown */}
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel>Select Product</InputLabel>
              <Select
                value={productId}
                label="Select Product"
                onChange={(e) => setProductId(e.target.value)}
              >
                {products.map((p) => (
                  <MenuItem key={p._id} value={p._id}>
                    {p.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Label */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Field Label (e.g. Bride Name)"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
          </Grid>

          {/* Type */}
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel>Field Type</InputLabel>
              <Select
                value={type}
                label="Field Type"
                onChange={(e) => setType(e.target.value)}
              >
                <MenuItem value="text">Text</MenuItem>
                <MenuItem value="number">Number</MenuItem>
                <MenuItem value="date">Date</MenuItem>
                <MenuItem value="image">Image</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* Required */}
          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={required}
                  onChange={(e) => setRequired(e.target.checked)}
                />
              }
              label="Required Field"
            />
          </Grid>

          {/* Save */}
          <Grid item xs={6}>
            <LoadingButton
              loading={loading}
              startIcon={<SaveIcon />}
              variant="contained"
              onClick={handleSubmit}
            >
              Save Field
            </LoadingButton>
          </Grid>

          <Grid item xs={6}>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => {
                setLabel("");
                setRequired(false);
              }}
            >
              Reset
            </Button>
          </Grid>
        </Grid>
      </div>
    </div>
  );
}
