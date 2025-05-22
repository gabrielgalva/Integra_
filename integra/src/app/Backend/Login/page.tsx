import LoginBack from "@/components/backend/login-back";
import Header from "@/components/header/header";

export default function Login() {
  return (
    <div>
      <Header />
      <LoginBack redirectPath={""} />
    </div>
  );
}
