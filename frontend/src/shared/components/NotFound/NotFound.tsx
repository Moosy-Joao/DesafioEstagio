import { Link } from "react-router-dom";

import { EmptyState } from "../EmptyState/EmptyState";
import { InboxIcon } from "../icons";

export default function NotFound() {
  return (
    <EmptyState
      icon={<InboxIcon size={28} />}
      title="Página não encontrada"
      description="O endereço acessado não existe."
      action={<Link to="/pessoas">Voltar para o início</Link>}
    />
  );
}
