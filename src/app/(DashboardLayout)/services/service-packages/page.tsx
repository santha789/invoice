'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_Packages from '@/app/(DashboardLayout)/components/tables/Table_Packages';

const BCrumb = [
  {
    to: '/customers/services-packages',
    title: 'Services',
  },
  {
    title: 'Packages',
  },
];

const BasicTable = () => (
  <PageContainer title="Services Packages" description="Manage your services packages here">
    {/* breadcrumb */}
    <Breadcrumb title="Services Packages" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="Packages List">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box>
            <Table_Packages />
          </Box>
        </Grid>
      </Grid>
    </ParentCard>
  </PageContainer>
);

export default BasicTable;
