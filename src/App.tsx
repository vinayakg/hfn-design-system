import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Install from './app/pages/Install';
import Home from './app/pages/Home';
import Heading from './app/pages/Heading';
import Layout from './app/components/layout/Base';
import Button from './app/pages/core/Button';
import { SidebarLayout } from './app/components/layout/SidebarLayout';
import Text from './app/pages/Text';
// import { ThemeProvider } from './context/ThemeContext';

export default function Page() {
  return (
    // <ThemeProvider>
    <SidebarLayout>
      <Layout>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/install" element={<Install />} />
            <Route path="/heading" element={<Heading />} />
            <Route path="/text" element={<Text />} />
            <Route path="/core/button" element={<Button />} />
          </Routes>
        </BrowserRouter>
      </Layout>
    </SidebarLayout>
    // </ThemeProvider>
  );
}
