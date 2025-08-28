'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_InvoiceManagement from '@/app/(DashboardLayout)/components/tables/Table_InvoiceManagement';

const BCrumb = [
  {
    to: '/invoices/invoice-management',
    title: 'Invoices',
  },
  {
    title: 'Management',
  },
];

const BasicTable = () => (
  <PageContainer title="Management" description="Manage your Management invoices here">
    {/* breadcrumb */}
    <Breadcrumb title="Management invoices" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="Management invoices List">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box>
            <Table_InvoiceManagement />
          </Box>
        </Grid>
      </Grid>
    </ParentCard>
  </PageContainer>
);

export default BasicTable;
