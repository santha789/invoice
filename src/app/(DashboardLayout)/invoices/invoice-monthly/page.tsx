'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_InvoiceMonthly from '@/app/(DashboardLayout)/components/tables/Table_InvoiceMonthly';

const BCrumb = [
  {
    to: '/invoices/invoice-monthly',
    title: 'Invoices',
  },
  {
    title: 'Monthly',
  },
];

const BasicTable = () => (
  <PageContainer title="Monthly" description="Manage your monthly invoices here">
    {/* breadcrumb */}
    <Breadcrumb title="Monthly" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="Monthly Invoices List">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box>
            <Table_InvoiceMonthly />
          </Box>
        </Grid>
      </Grid>
    </ParentCard>
  </PageContainer>
);

export default BasicTable;
