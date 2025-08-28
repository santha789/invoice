'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_Customers from '@/app/(DashboardLayout)/components/tables/Table_Customers';

const BCrumb = [
  {
    to: '/customers/customer-management',
    title: 'Customers',
  },
  {
    title: 'Management',
  },
];

const BasicTable = () => (
  <PageContainer title="Customer Management" description="Manage your customers here">
    {/* breadcrumb */}
    <Breadcrumb title="Customer Management" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="Customer List">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box>
            <Table_Customers />
          </Box>
        </Grid>
      </Grid>
    </ParentCard>
  </PageContainer>
);

export default BasicTable;
