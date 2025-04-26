import Candidatar from "@/components/database/Candidatura/candidate";
import Header from "@/components/header/header";

export default function Candidaturas() {
  return (
    <div>
      <Header showAvatar={true} />
      <Candidatar />
    </div>
  );
}
