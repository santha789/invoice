'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_SetBill from '@/app/(DashboardLayout)/components/tables/Table_SetBill';

const BCrumb = [
  {
    to: '/invoices/setting-billings',
    title: 'Invoices',
  },
  {
    title: 'Setting Billings',
  },
];

const BasicTable = () => (
  <PageContainer title="Setting Billings" description="Manage your Setting Billings here">
    {/* breadcrumb */}
    <Breadcrumb title="Setting Billings" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="Setting List">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box>
            <Table_SetBill />
          </Box>
        </Grid>
      </Grid>
    </ParentCard>
  </PageContainer>
);

export default BasicTable;
