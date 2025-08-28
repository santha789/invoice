'use client';
import React, { useEffect, useState } from 'react';
import { Box, Button, TextField } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

type Payment = {
  id: string;
  invoice_id: string;
  full_name: string;
  amount: number;
  method: string;
  reference: string | null;
  status: string;
  created_at: string;
};

// ---- Export ke Excel ----
const exportExcel = (rows: Payment[]) => {
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Payments");
  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const data = new Blob([excelBuffer], { type: "application/octet-stream" });
  saveAs(data, "payments.xlsx");
};

// ---- Fungsi Print Payment ----
const handlePrint = (payment: Payment) => {
  const currencyFormatter = (amount: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(amount);

  const today = new Date();
  const printDate = today.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const printTime = today.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  let content = `
    <html>
      <head>
        <title>Payment Receipt</title>
        <style>
          @page {
            size: 80mm 120mm;
            margin: 0;
          }
          body {
            font-family: monospace;
            font-size: 10px;
            margin: 0;
            padding: 5px;
            width: 80mm;
            box-sizing: border-box;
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
          <h3>PAYMENT RECEIPT</h3>
          <p style="text-align:center; margin-top: -5px;">PT. STAR SOLUSI BERSAMA</p>
          <hr/>
          <p>Tanggal: ${printDate} ${printTime}</p>
          <p>Customer: ${payment.full_name}</p>
          <p>Metode: ${payment.method}</p>
          <p>Reference: ${payment.reference || "-"}</p>
          <p>Status: ${payment.status.toUpperCase()}</p>
          <hr/>
          <p><b>Total Bayar: ${currencyFormatter(payment.amount)}</b></p>
          <hr/>
          <p style="text-align:center;">Terima kasih</p>
        </div>
      </body>
    </html>
  `;

  const printWindow = window.open("", "_blank", "width=300,height=500");
  if (printWindow) {
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.print();
    printWindow.close();
  }
};

const Table_Payments = () => {
  const supabase = createClientComponentClient();
  const [rows, setRows] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const currencyFormatter = (value: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);

  // Fetch data
  const fetchPayments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('view_payments_all')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setRows(data as Payment[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  // Filter rows berdasarkan searchQuery
  const filteredRows = rows.filter((row) => {
    const q = searchQuery.toLowerCase();
    return (
      row.full_name?.toLowerCase().includes(q) ||
      row.reference?.toLowerCase().includes(q) ||
      row.method?.toLowerCase().includes(q) ||
      row.status?.toLowerCase().includes(q)
    );
  });

  // Kolom DataGrid
  const columns: GridColDef[] = [
    { field: 'full_name', headerName: 'Customer', flex: 1 },
    {
      field: 'amount',
      headerName: 'Amount',
      flex: 1,
      renderCell: (params) => currencyFormatter(Number(params.row.amount)),
    },
    { field: 'method', headerName: 'Method', flex: 1 },
    { field: 'reference', headerName: 'Reference', flex: 1 },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      renderCell: (params) => (
        <span
          style={{
            color:
              params.row.status === 'success'
                ? 'green'
                : params.row.status === 'failed'
                ? 'red'
                : 'orange',
            fontWeight: 'bold',
          }}
        >
          {params.row.status.toUpperCase()}
        </span>
      ),
    },
    { field: 'created_at', headerName: 'Created At', flex: 1 },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      renderCell: (params) => (
        <Button
          variant="outlined"
          size="small"
          onClick={() => handlePrint(params.row)}
        >
          Print
        </Button>
      ),
    },
  ];

  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
        <TextField
          size="small"
          variant="outlined"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={() => exportExcel(filteredRows)}
        >
          Export to Excel
        </Button>
      </Box>

      <DataGrid
        rows={filteredRows}
        columns={columns}
        loading={loading}
        getRowId={(row) => row.id}
        autoHeight
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default Table_Payments;
