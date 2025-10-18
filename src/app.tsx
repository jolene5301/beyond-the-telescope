import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "@/components/navbar";
import Index from "./pages/index";
import { CategoryDetail } from "./pages/categorydetail";
import { SubcategoryDetail } from "./pages/subcategorydetail";
import { ObjectDetail } from "./pages/objectdetial";
import NotFound from "./pages/notfound";
import About from "@/pages/about";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen bg-gradient-to-b from-[#0a0713] to-[#0b0f1a] text-zinc-200">
            <Navbar />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route
                path="/category/:mainCategory/:section"
                element={<CategoryDetail />}
              />
              <Route
                path="/category/:section/:subcategory"
                element={<SubcategoryDetail />}
              />
              <Route path="/object/:objectId" element={<ObjectDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
