'use client';
import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

// Type
type InvoiceItem = {
  item_id: string;
  description: string;
  price: number;
  qty: number;
  total: number;
};

type InvoiceBulanan = {
  invoice_id: string;
  customer_id: string;
  customer_name: string;
  subscription_id: string;
  subscription_start: string | null;
  subscription_end: string | null;
  total: number;
  status: string;
  period_start: string | null;
  period_end: string | null;
  due_date: string | null;
  created_at: string | null;
  paid_at: string | null;
  items: InvoiceItem[];
};

export default function TableInvoicesBulanan() {
  const supabase = createClientComponentClient();
  const [rows, setRows] = useState<InvoiceBulanan[]>([]);
  const [loading, setLoading] = useState(false);

  // Dialog untuk detail items
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedItems, setSelectedItems] = useState<InvoiceItem[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceBulanan | null>(null);

  const currencyFormatter = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);

  // Fetch invoices bulanan
  const fetchInvoices = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('view_invoices_bulanan')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error(error);
    } else {
      // ✅ filter hanya pending
      const pendingOnly = (data as InvoiceBulanan[]).filter(
        (inv) => inv.status === "pending"
      );
      setRows(pendingOnly);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  // Kolom DataGrid utama
  const columns: GridColDef[] = [
    { field: 'customer_name', headerName: 'Customer', flex: 1 },
    {
      field: 'total',
      headerName: 'Total',
      flex: 1,
      renderCell: (params) => currencyFormatter(params.row.total),
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
    },
    {
      field: 'period_start',
      headerName: 'Period Start',
      flex: 1,
    },
    {
      field: 'period_end',
      headerName: 'Period End',
      flex: 1,
    },
    {
      field: 'due_date',
      headerName: 'Due Date',
      flex: 1,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      renderCell: (params) => (
        <Button
          variant="outlined"
          onClick={() => {
            setSelectedInvoice(params.row);
            setSelectedItems(params.row.items || []);
            setOpenDialog(true);
          }}
        >
          View Items
        </Button>
      ),
    },
  ];

  return (
    <Box>
      <Box mb={2}>
        <Button variant="contained" onClick={fetchInvoices}>
          Refresh
        </Button>
      </Box>

      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        getRowId={(row) => row.invoice_id}
        autoHeight
        disableRowSelectionOnClick
      />

      {/* Dialog untuk menampilkan invoice items */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Invoice Items - {selectedInvoice?.customer_name} (Total: {currencyFormatter(selectedInvoice?.total || 0)})
        </DialogTitle>
        <DialogContent>
          {selectedItems.length ? (
            <Box>
              {selectedItems.map((item) => (
                <Box
                  key={item.item_id}
                  display="flex"
                  justifyContent="space-between"
                  mb={1}
                  p={1}
                  border="1px solid #ddd"
                  borderRadius={1}
                >
                  <span>{item.description} (x{item.qty})</span>
                  <span>{currencyFormatter(item.total)}</span>
                </Box>
              ))}
            </Box>
          ) : (
            <Box>No items found</Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
