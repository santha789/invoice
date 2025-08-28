'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_PaymentManual from '@/app/(DashboardLayout)/components/tables/Table_PaymentManual';

const BCrumb = [
  {
    to: '/payments/histori-payment',
    title: 'Payments',
  },
  {
    title: 'History',
  },
];

const BasicTable = () => (
  <PageContainer title="History Payments" description="Manage your History Payments here">
    {/* breadcrumb */}
    <Breadcrumb title="History Payments" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="History List">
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
