'use client';
import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import {
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import * as XLSX from "xlsx";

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
  invoice_type: string;
  period_start: string | null;
  period_end: string | null;
  created_at: string | null;
  paid_at: string | null;
  items: InvoiceItem[];
};



export default function TableInvoiceManagement() {
  const supabase = createClientComponentClient();
  const [rows, setRows] = useState<InvoiceBulanan[]>([]);
  const [loading, setLoading] = useState(false);

  // Dialog Items
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedItems, setSelectedItems] = useState<InvoiceItem[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceBulanan | null>(null);

  // Dialog Pay
  const [openPayDialog, setOpenPayDialog] = useState(false);
  const [payReference, setPayReference] = useState("");
  const [payAmount, setPayAmount] = useState(0);

  const currencyFormatter = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);

  // Fetch invoices
  const fetchInvoices = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('view_invoices_all')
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

  // Payment handler
  const handleOpenPay = (invoice: InvoiceBulanan) => {
    setSelectedInvoice(invoice);
    setPayAmount(invoice.total);
    const uniqueRef = `PAY-${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
    setPayReference(uniqueRef);
    setOpenPayDialog(true);
  };

  const handleConfirmPay = async () => {
    if (!selectedInvoice) return;

    const { error } = await supabase.from("payments").insert([
      {
        invoice_id: selectedInvoice.invoice_id,
        amount: payAmount,
        method: "manual",
        reference: payReference,
        status: "success",
      },
    ]);

    if (error) {
      console.error("Payment error", error);
    } else {
      fetchInvoices();
      setOpenPayDialog(false);
    }
  };

  

const handlePrint = (invoice: InvoiceBulanan | null) => {
  if (!invoice) return;

  const today = new Date();
  const printDate = today.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const printTime = today.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  let content = `
    <html>
      <head>
        <title>Invoice</title>
        <style>
          @page {
            size: 80mm 100mm;
            margin: 0;
          }
          body {
            font-family: monospace;
            font-size: 10px;
            padding: 5px;
            margin: 0;
            width: 80mm;
          }
          h3 {
            text-align: center;
            font-size: 12px;
            margin-bottom: 5px;
          }
          p {
            margin: 2px 0;
          }
          hr {
            border-top: 1px dashed black;
            margin: 5px 0;
          }
        </style>
      </head>
      <body>
        <div>
          <h3 style="text-align:center;">INVOICE</h3>
          <p style="text-align:center; margin-top: -5px;">PT. STAR SOLUSI BERSAMA</p>
          <hr/>
          <p>Tanggal: ${printDate} ${printTime}</p>
          <p>Customer: ${invoice.customer_name}</p>
          <p>Status: ${invoice.status}</p>
          <p>Period End: ${invoice.period_end || "-"}</p>
          <p>Total: ${currencyFormatter(invoice.total)}</p>
          <hr/>
          ${invoice.items.map(i => `<p>${i.description} x${i.qty} - ${currencyFormatter(i.total)}</p>`).join("")}
          <hr/>
          <p>Terima kasih</p>
        </div>
      </body>
    </html>
  `;
  const printWindow = window.open("", "_blank", "width=300,height=400");
  if (printWindow) {
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.print();
    printWindow.close();
  }
};

  // Export to Excel
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(rows.map(r => ({
      InvoiceID: r.invoice_id,
      Customer: r.customer_name,
      Total: r.total,
      Status: r.status,
      Type: r.invoice_type,
      PeriodStart: r.period_start,
      PeriodEnd: r.period_end,
      CreatedAt: r.created_at,
      PaidAt: r.paid_at
    })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Invoices");
    XLSX.writeFile(workbook, "invoices.xlsx");
  };

  // Columns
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
      field: 'invoice_type',
      headerName: 'Type',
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
  field: 'actions',
  headerName: 'Actions',
  flex: 1,
  renderCell: (params) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
      setAnchorEl(event.currentTarget);
    };
    const handleMenuClose = () => {
      setAnchorEl(null);
    };

    return (
      <>
        <IconButton size="small" onClick={handleMenuOpen}>
          <MoreVertIcon />
        </IconButton>
        <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
          <MenuItem
            onClick={() => {
              setSelectedInvoice(params.row);
              setSelectedItems(params.row.items || []);
              setOpenDialog(true);
              handleMenuClose();
            }}
          >
            View
          </MenuItem>
          {params.row.status === "pending" && (
            <MenuItem
              onClick={() => {
                handleOpenPay(params.row);
                handleMenuClose();
              }}
            >
              Pay
            </MenuItem>
          )}
          <MenuItem
            onClick={() => {
              handlePrint(params.row);
              handleMenuClose();
            }}
          >
            Print
          </MenuItem>
        </Menu>
      </>
    );
  },
},

  ];

  return (
    <Box>
      <Box mb={2} display="flex" gap={2}>
        <Button variant="contained" onClick={fetchInvoices}>
          Refresh
        </Button>
        <Button variant="outlined" onClick={exportToExcel}>
          Export Excel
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

      {/* Dialog Items */}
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

      {/* Dialog Pay */}
      <Dialog open={openPayDialog} onClose={() => setOpenPayDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Manual Payment - {selectedInvoice?.customer_name}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Reference"
            value={payReference}
            margin="normal"
            InputProps={{ readOnly: true }}
          />
          <TextField
            fullWidth
            label="Amount"
            type="number"
            value={payAmount}
            onChange={(e) => setPayAmount(Number(e.target.value))}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPayDialog(false)}>Cancel</Button>
          <Button onClick={handleConfirmPay} variant="contained" color="success">
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
