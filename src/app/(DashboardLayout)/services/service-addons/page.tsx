'use client'

import { Box, Grid } from '@mui/material';

import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ParentCard from '@/app/(DashboardLayout)/components/shared/ParentCard';
import Table_Addons from '@/app/(DashboardLayout)/components/tables/Table_Addons';

const BCrumb = [
  {
    to: '/customers/services-addons',
    title: 'Services',
  },
  {
    title: 'Addons',
  },
];

const BasicTable = () => (
  <PageContainer title="Services Addons" description="Manage your services addons here">
    {/* breadcrumb */}
    <Breadcrumb title="Services Addons" items={BCrumb} />
    {/* end breadcrumb */}
    <ParentCard title="Addons List">
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Box>
            <Table_Addons />
          </Box>
        </Grid>
      </Grid>
    </ParentCard>
  </PageContainer>
);

export default BasicTable;
