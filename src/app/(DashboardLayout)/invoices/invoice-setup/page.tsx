'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_InvoiceSetup from '@/app/(DashboardLayout)/components/tables/Table_InvoiceSetup';

const BCrumb = [
  {
    to: '/invoices/invoice-setup',
    title: 'Invoices',
  },
  {
    title: 'Setup',
  },
];

const BasicTable = () => (
  <PageContainer title="Invoice Setup" description="Manage your Invoice setup here">
    {/* breadcrumb */}
    <Breadcrumb title="Setup" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="Invoices Setup List">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box>
            <Table_InvoiceSetup />
          </Box>
        </Grid>
      </Grid>
    </ParentCard>
  </PageContainer>
);

export default BasicTable;
