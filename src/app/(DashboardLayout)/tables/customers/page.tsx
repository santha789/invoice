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
    title: 'Customers Management',
  },
];

const BasicTable = () => (
  <PageContainer title="Customers Management" description="this is Customers Management">
    {/* breadcrumb */}
    <Breadcrumb title="Customers Management" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="Customers Management">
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
