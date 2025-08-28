'use client';
import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Switch,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { IconDotsVertical } from '@tabler/icons-react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

// Type
type Package = {
  id: string;
  name: string;
  profile_inet: string;
  monthly_price: number;
  setup_price: number;
  active: boolean;
  created_at?: string;
};

const Table_Packages = () => {
  const supabase = createClientComponentClient();
  const [rows, setRows] = useState<Package[]>([]);
  const [loading, setLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedRow, setSelectedRow] = useState<Package | null>(null);

  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState<Partial<Package>>({});
  const currencyFormatter = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value);

// Fetch data
// Fetch data
const fetchPackages = async () => {
  setLoading(true);
  const { data, error } = await supabase
    .from('packages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error(error);
  } else {
    // pastikan harga jadi number
    const fixedData = data.map((pkg) => ({
      ...pkg,
      monthly_price: Number(pkg.monthly_price),
      setup_price: Number(pkg.setup_price),
    }));
    console.log("RAW DATA setelah casting:", fixedData);
    setRows(fixedData as Package[]);
  }
  setLoading(false);
};


  useEffect(() => {
    fetchPackages();
  }, []);

  // Menu actions
  const handleClickMenu = (event: React.MouseEvent<HTMLElement>, row: Package) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  // Form dialog
  const handleOpenDialog = (pkg?: Package) => {
    if (pkg) {
      setFormData(pkg);
    } else {
      setFormData({
        name: '',
        profile_inet: '',
        monthly_price: 0,
        setup_price: 0,
        active: true,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]:
        name === 'monthly_price' || name === 'setup_price'
          ? parseFloat(value)
          : value,
    });
  };

  const handleSubmit = async () => {
    try {
      if (formData.id) {
        // UPDATE
        const { error } = await supabase
          .from('packages')
          .update({
            name: formData.name,
            profile_inet: formData.profile_inet,
            monthly_price: formData.monthly_price,
            setup_price: formData.setup_price,
            active: formData.active,
          })
          .eq('id', formData.id);
        if (error) throw error;
      } else {
        // INSERT
        const { error } = await supabase.from('packages').insert([
          {
            name: formData.name,
            profile_inet: formData.profile_inet,
            monthly_price: formData.monthly_price,
            setup_price: formData.setup_price,
            active: formData.active ?? true,
          },
        ]);
        if (error) throw error;
      }
      fetchPackages();
      handleCloseDialog();
    } catch (err) {
      console.error(err);
      alert('Error: ' + (err as any).message);
    }
  };

  // Toggle status active langsung di tabel
  const handleToggleStatus = async (row: Package) => {
    const newStatus = !row.active;
    const { error } = await supabase
      .from('packages')
      .update({ active: newStatus })
      .eq('id', row.id);

    if (error) {
      console.error(error);
      alert('Gagal update status');
      return;
    }

    setRows((prev) =>
      prev.map((p) => (p.id === row.id ? { ...p, active: newStatus } : p))
    );
  };

  // Kolom DataGrid
const columns: GridColDef[] = [
  { field: 'name', headerName: 'Package', flex: 1 },
{
  field: 'monthly_price',
  headerName: 'Monthly Price',
  flex: 1,
  renderCell: (params) => currencyFormatter(Number(params.row.monthly_price)),
},
{
  field: 'setup_price',
  headerName: 'Setup Price',
  flex: 1,
  renderCell: (params) => currencyFormatter(Number(params.row.setup_price)),
},

    {
      field: 'active',
      headerName: 'Status',
      width: 150,
      renderCell: (params) => (
        <Switch
          checked={params.row.active}
          onChange={() => handleToggleStatus(params.row)}
          color="primary"
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 100,
      sortable: false,
      renderCell: (params) => (
        <IconButton onClick={(e) => handleClickMenu(e, params.row)}>
          <IconDotsVertical size={20} />
        </IconButton>
      ),
    },
  ];

  return (
    <Box>
      <Box mb={2} display="flex" justifyContent="flex-end">
        <Button variant="contained" onClick={() => handleOpenDialog()}>
          Add Package
        </Button>
      </Box>

      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        getRowId={(row) => row.id}
        autoHeight
        disableRowSelectionOnClick
      />

      {/* Menu (Edit) */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleCloseMenu}>
        <MenuItem
          onClick={() => {
            handleOpenDialog(selectedRow || undefined);
            handleCloseMenu();
          }}
        >
          Edit
        </MenuItem>
      </Menu>

      {/* Dialog form */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>{formData.id ? 'Edit Package' : 'Add Package'}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            margin="normal"
            label="Package Name"
            name="name"
            value={formData.name || ''}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Profile Inet"
            name="profile_inet"
            value={formData.profile_inet || ''}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Monthly Price"
            name="monthly_price"
            type="number"
            value={formData.monthly_price ?? 0}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Setup Price"
            name="setup_price"
            type="number"
            value={formData.setup_price ?? 0}
            onChange={handleChange}
          />

        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Table_Packages;
