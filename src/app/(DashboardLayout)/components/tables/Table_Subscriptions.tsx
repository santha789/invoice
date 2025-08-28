"use client";
import { useEffect, useState } from "react";
import {
  DataGrid,
  GridColDef
} from "@mui/x-data-grid";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import Checkbox from "@mui/material/Checkbox";
import ListItemText from "@mui/material/ListItemText";
import Autocomplete from '@mui/material/Autocomplete';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

type Row = {
  id: string;
  customer_id: string;
  customer_name: string;
  package_id: string;
  package_name: string;
  package_monthly_price: number;
  addons: {
    id: string;
    name: string;
    monthly_price: number;
    setup_price: number;
    active: boolean;
  }[];
  subscription_active: boolean;
};

const currencyFormatter = (value: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);

type Customer = { id: string; full_name: string };
type Package = { id: string; name: string; monthly_price: number };
type Addon = { id: string; name: string; monthly_price: number };

export default function TableSubscriptions() {
  const supabase = createClientComponentClient();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);

  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState<{
    subscription_id?: string;
    customer_id?: string;
    package_id?: string;
    addon_ids?: string[];
  }>({});

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [packages, setPackages] = useState<Package[]>([]);
  const [addons, setAddons] = useState<Addon[]>([]);

  // -------------------- Fetch data --------------------
  const fetchData = async () => {
    setLoading(true);

    const { data: subsData } = await supabase.from("view_subscriptions_full").select("*");
    const { data: custData } = await supabase.from("customers").select("*");
    const { data: pkgData } = await supabase.from("packages").select("*");
    const { data: addonData } = await supabase.from("addons").select("*");

    if (!subsData || !custData || !pkgData || !addonData) {
      setLoading(false);
      return;
    }

    const grouped: Record<string, Row> = {};
    (subsData as any[]).forEach((item) => {
      if (!grouped[item.subscription_id]) {
        grouped[item.subscription_id] = {
          id: item.subscription_id,
          customer_id: item.customer_id,
          customer_name: item.customer_name,
          package_id: item.package_id,
          package_name: item.package_name,
          package_monthly_price: item.package_monthly_price,
          subscription_active: item.subscription_active,
          addons: [],
        };
      }
      if (item.addon_id) {
        grouped[item.subscription_id].addons.push({
          id: item.addon_id,
          name: item.addon_name || "",
          monthly_price: item.addon_monthly_price || 0,
          setup_price: item.addon_setup_price || 0,
          active: item.addon_active || false,
        });
      }
    });

    setRows(Object.values(grouped));
    setCustomers(custData);
    setPackages(pkgData);
    setAddons(addonData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // -------------------- Toggle Active --------------------
  const toggleActive = async (id: string, current: boolean) => {
    await supabase.from("subscriptions").update({ active: !current }).eq("id", id);
    fetchData();
  };

  // -------------------- Submit Add/Edit --------------------
  const handleSubmit = async () => {
    if (!formData.customer_id || !formData.package_id) {
      alert("Customer & Package harus diisi");
      return;
    }

    if (formData.subscription_id) {
      // UPDATE subscription
      await supabase.from("subscriptions").update({ package_id: formData.package_id }).eq("id", formData.subscription_id);
    }

    // INSERT new subscription (or update addons via RPC)
    await supabase.rpc("add_subscription_with_addons", {
      p_customer_id: formData.customer_id,
      p_package_id: formData.package_id,
      p_addon_ids: formData.addon_ids || []
    });

    setOpenDialog(false);
    setFormData({});
    fetchData();
  };

  // -------------------- Columns --------------------
const currencyFormatter = (value: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);

// Kolom DataGrid
const columns: GridColDef[] = [
  { field: 'customer_name', headerName: 'Customer', flex: 1 },
  { field: 'package_name', headerName: 'Package', flex: 1 },
  {
    field: 'package_monthly_price',
    headerName: 'Monthly Price',
    flex: 1,
    renderCell: (params) => currencyFormatter(Number(params.row.package_monthly_price)),
  },
  {
    field: 'addons',
    headerName: 'Addons',
    flex: 2,
    renderCell: (params) =>
      params.row.addons.length
        ? params.row.addons
            .map((a: any) => `${a.name} (${currencyFormatter(Number(a.monthly_price))})`)
            .join(', ')
        : '-',
  },
  {
    field: 'subscription_active',
    headerName: 'Status',
    flex: 1,
    renderCell: (params) => (
      <Button
        variant="contained"
        color={params.row.subscription_active ? "success" : "secondary"}
        onClick={() => toggleActive(params.row.id, params.row.subscription_active)}
      >
        {params.row.subscription_active ? "Active" : "Inactive"}
      </Button>
    ),
  },
  {
    field: 'actions',
    headerName: 'Actions',
    flex: 1,
    renderCell: (params) => (
      <Button
        variant="outlined"
        onClick={() => {
          // isi formData dengan customer/package/addon yang dipilih
          setFormData({
            subscription_id: params.row.id,
            customer_id: params.row.customer_id,
            package_id: params.row.package_id,
            addon_ids: params.row.addons.map((a: any) => a.id),
          });
          setOpenDialog(true);
        }}
      >
        Edit
      </Button>
    ),
  },
];


  return (
    <div style={{ height: 600, width: "100%" }}>
      <Button variant="contained" onClick={() => { setFormData({}); setOpenDialog(true); }} style={{ marginBottom: 12 }}>
        Add Subscription
      </Button>

      <DataGrid rows={rows} columns={columns} loading={loading} getRowId={(row) => row.id} autoHeight />

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{formData.subscription_id ? "Edit Subscription" : "Add Subscription"}</DialogTitle>
        <DialogContent>
            <FormControl fullWidth margin="normal">
              {formData.subscription_id ? (
                <TextField
                  label="Customer"
                  value={customers.find(c => c.id === formData.customer_id)?.full_name || ""}
                  InputProps={{
                    readOnly: true,
                  }}
                />
              ) : (
                <Autocomplete
                  options={customers}
                  getOptionLabel={(option) => option.full_name}
                  value={customers.find(c => c.id === formData.customer_id) || null}
                  onChange={(event, newValue) => setFormData({ ...formData, customer_id: newValue?.id })}
                  renderInput={(params) => <TextField {...params} label="Customer" />}
                />
              )}
            </FormControl>



          <FormControl fullWidth margin="normal">
            <InputLabel>Package</InputLabel>
            <Select
              value={formData.package_id || ""}
              onChange={(e) => setFormData({ ...formData, package_id: e.target.value })}
            >
              {packages.map((p) => <MenuItem key={p.id} value={p.id}>{p.name} (Rp {p.monthly_price})</MenuItem>)}
            </Select>
          </FormControl>

          <FormControl fullWidth margin="normal">
            <InputLabel>Addons</InputLabel>
            <Select
              multiple
              value={formData.addon_ids || []}
              onChange={(e) => setFormData({ ...formData, addon_ids: e.target.value as string[] })}
              renderValue={(selected) => (selected as string[]).map(id => addons.find(a => a.id === id)?.name).join(", ")}
            >
              {addons.map((a) => (
                <MenuItem key={a.id} value={a.id}>
                  <Checkbox checked={formData.addon_ids?.includes(a.id) || false} />
                  <ListItemText primary={`${a.name} (Rp ${a.monthly_price})`} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>Save</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
