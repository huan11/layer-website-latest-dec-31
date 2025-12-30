import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CasesPage from "./pages/CasesPage";
import CaseDetailPage from "./pages/CaseDetailPage";
import NewCasePage from "./pages/NewCasePage";
import DocumentsPage from "./pages/DocumentsPage";
import ToolsPage from "./pages/ToolsPage";
import ArchivePage from "./pages/ArchivePage";
import NotFound from "./pages/NotFound";
import CozeChat from "./components/CozeChat";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {/* 豆包 AI 聊天助手 - 请替换为你的 bot_id 和 token */}
      <CozeChat
        botId="7584110420060192804"
        token="cztei_la2HVdFFeX2DieDudnTCaVwfapmbVVaCqgVLrGDBCG1qB4vD5mVnbVaNFA5qSQ9tr"
        title="律师助理"
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/cases/new" element={<NewCasePage />} />
          <Route path="/cases/:id" element={<CaseDetailPage />} />
          <Route path="/cases/:id/edit" element={<NewCasePage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
