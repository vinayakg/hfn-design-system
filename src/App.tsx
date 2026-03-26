import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Install from './app/pages/Install';
import Home from './app/pages/Home';
import Heading from './app/pages/Heading';
import Layout from './app/components/layout/Base';
import Button from './app/pages/core/Button';
import { SidebarLayout } from './app/components/layout/SidebarLayout';
import Text from './app/pages/Text';
import Icons from './app/pages/Icon';
import Shadows from './app/pages/Shadows';
import Spacing from './app/pages/Spacing';
import Semantic from './app/pages/color/Semantic';
import Tokens from './app/pages/Tokens';
import Release from './app/pages/Release';
import Layouts from './app/pages/Layouts';
import CoreComponents from './app/pages/CoreComponents';
import Blocks from './app/pages/Blocks';
import Elements from './app/pages/Elements';
import GettingStarted from './app/pages/GettingStarted';
import Vscode from './app/pages/Vscode';
import Help from './app/pages/Help';
import Inspirations from './app/pages/Inspirations';
import TemplateOnePage from './app/pages/inspiration/TemplateOnePage';
import TemplateTwoPage from './app/pages/inspiration/TemplateTwoPage';
import TemplateThreePage from './app/pages/inspiration/TemplateThreePage';
import TemplateFivePage from './app/pages/inspiration/TemplateFivePage';
import TemplateFour from './app/pages/inspiration/TemplateFourPage';
import QuickStart from './app/pages/QuickStart';
import MobilePreview from './app/pages/MobilePreview';
import { Logo } from './app/pages/Logo';
// import { ThemeProvider } from './context/ThemeContext';

// Layout wrapper for routes that need sidebar
function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarLayout>
      <Layout>{children}</Layout>
    </SidebarLayout>
  );
}

export default function Page() {
  return (
    // <ThemeProvider>
    <Routes>
      {/* Template routes without app layout */}
      <Route path="/inspiration/template-one" element={<TemplateOnePage />} />
      <Route path="/inspiration/template-two" element={<TemplateTwoPage />} />
      <Route
        path="/inspiration/template-three"
        element={<TemplateThreePage />}
      />
      <Route path="/inspiration/template-five" element={<TemplateFivePage />} />
      <Route path="/inspiration/template-four" element={<TemplateFour />} />
      {/* All other routes with app layout */}
      <Route
        path="/*"
        element={
          <AppLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/installation" element={<Install />} />
              <Route path="/heading" element={<Heading />} />
              <Route path="/text" element={<Text />} />
              <Route path="/icons" element={<Icons />} />
              <Route path="/shadows" element={<Shadows />} />
              <Route path="/spacing" element={<Spacing />} />
              <Route path="/color/semantic" element={<Semantic />} />
              <Route path="/core/button" element={<Button />} />
              <Route path="/tokens" element={<Tokens />} />
              <Route path="/releases" element={<Release />} />
              <Route path="/layouts" element={<Layouts />} />
              <Route path="/components" element={<CoreComponents />} />
              <Route path="/blocks" element={<Blocks />} />
              <Route path="/elements" element={<Elements />} />
              <Route path="/quick-start" element={<QuickStart />} />
              <Route path="/vscode-extension" element={<Vscode />} />
              <Route path="/help" element={<Help />} />
              <Route path="/inspiration" element={<Inspirations />} />
              <Route path="/getting-started" element={<GettingStarted />} />
              <Route path="/mobile-preview" element={<MobilePreview />} />
              <Route path="/logo" element={<Logo />} />
            </Routes>
          </AppLayout>
        }
      />
    </Routes>
    // </ThemeProvider>
  );
}
