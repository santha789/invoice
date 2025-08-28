'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_Subscriptions from '@/app/(DashboardLayout)/components/tables/Table_Subscriptions';

const BCrumb = [
  {
    to: '/customers/subscriptions',
    title: 'Customers',
  },
  {
    title: 'Subscriptions',
  },
];

const BasicTable = () => (
  <PageContainer title="Subscriptions" description="Manage your subscriptions here">
    {/* breadcrumb */}
    <Breadcrumb title="Subscriptions" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="Subscriptions List">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box>
            <Table_Subscriptions />
          </Box>
        </Grid>
      </Grid>
    </ParentCard>
  </PageContainer>
);

export default BasicTable;
