import React from 'react';
import Layout from '../layout';

const AdminLayout = ({ children }) => {
 return (
 <Layout>
 <div>{children}</div>
 </Layout>
 );
};

export default AdminLayout;