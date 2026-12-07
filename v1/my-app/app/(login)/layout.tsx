import React from 'react';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>Painel do Administrador</header>
        <main>{children}</main>
      </body>
    </html>
  );
}