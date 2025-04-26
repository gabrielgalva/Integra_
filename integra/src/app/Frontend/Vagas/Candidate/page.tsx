import Candidatar from "@/components/frontend/Candidatura/candidate";
import Header from "@/components/header/header";

export default function Candidaturas() {
  return (
    <div>
      <Header showAvatar={true} />
      <Candidatar />
    </div>
  );
}
