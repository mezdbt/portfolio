import React from 'react';

const Layout = ({ children }) => {
 return (
 <html lang="en">
 <head>
 <title>Your Portfolio</title>
 <link rel="stylesheet" href="/styles/globals.css" />
 </head>
 <body>
 {children}
 </body>
 </html>
 );
};

export default Layout;