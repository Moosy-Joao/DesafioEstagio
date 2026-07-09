import { createBrowserRouter } from "react-router-dom";

import PessoasPage from "./features/pessoas/pages/PessoasPage";
import TotaisPage from "./features/totais/pages/TotaisPage";
import TransacoesPage from "./features/transacoes/pages/TransacoesPage";
import Layout from "./shared/components/Layout/Layout";
import NotFound from "./shared/components/NotFound/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <PessoasPage />,
      },
      {
        path: "pessoas",
        element: <PessoasPage />,
      },
      {
        path: "transacoes",
        element: <TransacoesPage />,
      },
      {
        path: "totais",
        element: <TotaisPage />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
