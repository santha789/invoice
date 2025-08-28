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
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

// Type untuk customers
type Customer = {
  id: string;
  full_name: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  active: boolean;
  created_at?: string;
};

const Table_Customers = () => {
  const supabase = createClientComponentClient();
  const [rows, setRows] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedRow, setSelectedRow] = useState<Customer | null>(null);

  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState<Partial<Customer>>({});

  // Fetch data
  const fetchCustomers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) console.error(error);
    else setRows(data as Customer[]);
    setLoading(false);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // CRUD Handlers
  const handleClickMenu = (event: React.MouseEvent<HTMLElement>, row: Customer) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleOpenDialog = (customer?: Customer) => {
    if (customer) {
      setFormData(customer);
    } else {
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        address: '',
        active: true,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      if (formData.id) {
        // UPDATE
        const { error } = await supabase
          .from('customers')
          .update({
            full_name: formData.full_name,
            phone: formData.phone,
            email: formData.email,
            address: formData.address,
            active: formData.active,
          })
          .eq('id', formData.id);
        if (error) throw error;
      } else {
        // INSERT
        const { error } = await supabase.from('customers').insert([
          {
            full_name: formData.full_name,
            phone: formData.phone,
            email: formData.email,
            address: formData.address,
            active: formData.active ?? false,
          },
        ]);
        if (error) throw error;
      }
      fetchCustomers();
      handleCloseDialog();
    } catch (err) {
      console.error(err);
      alert('Error: ' + (err as any).message);
    }
  };

  // Toggle status active langsung di tabel
  const handleToggleStatus = async (row: Customer) => {
    const newStatus = !row.active;
    const { error } = await supabase
      .from('customers')
      .update({ active: newStatus })
      .eq('id', row.id);

    if (error) {
      console.error(error);
      alert('Gagal update status');
      return;
    }

    setRows((prev) =>
      prev.map((c) => (c.id === row.id ? { ...c, active: newStatus } : c))
    );
  };

  // Export ke Excel
  const handleExport = () => {
    const exportData = rows.map(({ full_name, phone, email, address }) => ({
      full_name,
      phone,
      email,
      address,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Customers');

    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const dataBlob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(dataBlob, 'customers.xlsx');
  };

  // Import dari Excel
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data: any[] = XLSX.utils.sheet_to_json(ws);

      // Insert ke database
      for (const row of data) {
        await supabase.from('customers').insert([
          {
            full_name: row.full_name,
            phone: row.phone,
            email: row.email,
            address: row.address,
            active: true,
          },
        ]);
      }
      fetchCustomers();
    };
    reader.readAsBinaryString(file);
  };

  // Kolom DataGrid
  const columns: GridColDef[] = [
    { field: 'full_name', headerName: 'Name', flex: 1 },
    { field: 'email', headerName: 'Email', flex: 1 },
    { field: 'phone', headerName: 'Phone', flex: 1 },
    { field: 'address', headerName: 'Address', flex: 1 },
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
      sortable: false,
      width: 100,
      renderCell: (params) => (
        <IconButton onClick={(e) => handleClickMenu(e, params.row)}>
          <IconDotsVertical size={20} />
        </IconButton>
      ),
    },
  ];

  return (
    <Box>
      <Box mb={2} display="flex" justifyContent="space-between">
        <Box display="flex" gap={1}>
          <Button variant="outlined" onClick={handleExport}>
            Export
          </Button>
          <Button variant="outlined" component="label">
            Import
            <input
              type="file"
              hidden
              accept=".xlsx, .xls"
              onChange={handleImport}
            />
          </Button>
        </Box>
        <Button variant="contained" onClick={() => handleOpenDialog()}>
          Add Customer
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

      {/* Menu actions (hanya edit, tanpa delete) */}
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
        <DialogTitle>
          {formData.id ? 'Edit Customer' : 'Add Customer'}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            margin="normal"
            label="Full Name"
            name="full_name"
            value={formData.full_name || ''}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Email"
            name="email"
            value={formData.email || ''}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Phone"
            name="phone"
            value={formData.phone || ''}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Address"
            name="address"
            value={formData.address || ''}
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

export default Table_Customers;
