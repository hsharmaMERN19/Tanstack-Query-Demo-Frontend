import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import store, { persistor } from '@/store/store';
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { LoaderProvider } from "@/contexts/LoaderContext";
import { QueryLoaderWrapper } from "@/components/common/QueryLoaderWrapper";
import { ThemeProvider } from "next-themes";
import { Layout } from "./components/layout/Layout";
import Admins from "./pages/Admins";
import AdminDetail from "./pages/AdminDetail";
import NotFound from "./pages/NotFound";
import AccessDenied from "./pages/AccessDenied";
import Login from "./pages/Login";
import { Chatbot } from "./components/Chatbot";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import Dashboard from "./pages/Dashboard";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false,
            staleTime: 60000
        }
    },
});

const App = () => (
    <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
            <QueryClientProvider client={queryClient}>
                <ReactQueryDevtools initialIsOpen={false} />
                <LoaderProvider>
                    <QueryLoaderWrapper>
                        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
                            <TooltipProvider>
                                <Toaster />
                                <Sonner />
                                <BrowserRouter>
                                    <ErrorBoundary>
                                        <Routes>
                                            <Route path="/" element={<Login />} />
                                            <Route element={<Layout />}>
                                                <Route path="/dashboard" element={<Dashboard />} />
                                                <Route
                                                    path="/admins"
                                                    element={<Admins />}
                                                />
                                                <Route
                                                    path="/admins/:userId"
                                                    element={<AdminDetail />}
                                                />
                                                <Route path="/access-denied" element={<AccessDenied />} />
                                                {/* 404 catch-all route */}
                                                <Route path="*" element={<NotFound />} />
                                            </Route>
                                        </Routes>
                                        <Chatbot />
                                    </ErrorBoundary>
                                </BrowserRouter>
                            </TooltipProvider>
                        </ThemeProvider>
                    </QueryLoaderWrapper>
                </LoaderProvider>
            </QueryClientProvider>
        </PersistGate>
    </Provider>
);

export default App;
