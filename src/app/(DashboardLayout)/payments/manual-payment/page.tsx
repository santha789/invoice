'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_PaymentManual from '@/app/(DashboardLayout)/components/tables/Table_PaymentManual';

const BCrumb = [
  {
    to: '/payments/manual-payment',
    title: 'Payments',
  },
  {
    title: 'Manual',
  },
];

const BasicTable = () => (
  <PageContainer title="Manual Payments" description="Manage your Manual Payments here">
    {/* breadcrumb */}
    <Breadcrumb title="Manual Payments" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="invoices List">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box>
            <Table_PaymentManual />
          </Box>
        </Grid>
      </Grid>
    </ParentCard>
  </PageContainer>
);

export default BasicTable;
