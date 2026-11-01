import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./page/Index";
import Services from "@/page/Services";
import RendezVous from "@/page/RendezVous";
import Veille from "@/page/Veille";
import Taxi from "@/page/Taxi";
import Contact from "@/page/Contact";
import LiliaFondation from "@/page/LiliaFondation";
import NotFound from "@/page/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/Services" element={<Services />} />
          <Route path="/Rendez-vous" element={<RendezVous />} />
          <Route path="/Veille" element={<Veille />} />
          <Route path="/Taxi" element={<Taxi />} />
          <Route path="/Lilia-fondation" element={<LiliaFondation />} />
          <Route path="/Contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;