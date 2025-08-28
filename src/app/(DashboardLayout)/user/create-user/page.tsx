'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_User from '@/app/(DashboardLayout)/components/tables/Table_User';

const BCrumb = [
  {
    to: '/user/create-user',
    title: 'Users',
  },
  {
    title: 'Create User',
  },
];

const BasicTable = () => (
  <PageContainer title="Create User" description="Manage your Create User here">
    {/* breadcrumb */}
    <Breadcrumb title="Create User" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="User List">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box>
            <Table_User />
          </Box>
        </Grid>
      </Grid>
    </ParentCard>
  </PageContainer>
);

export default BasicTable;
