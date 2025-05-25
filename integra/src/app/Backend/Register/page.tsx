import RegisterBack from "@/components/backend/register-back";
import Header from "@/components/header/header";

export default function Register() {
  return (
    <div>
      <Header />
      <RegisterBack redirectPath={""} />;
    </div>
  );
}
