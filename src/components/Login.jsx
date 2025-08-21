import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(false);

  const emailValid = /\S+@\S+\.\S+/.test(email);
  const passwordValid = /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);

  const isFormValid = emailValid && passwordValid && accepted;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) navigate("/success");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>

      <label>Email</label>
      <input
        data-cy="input-email"
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {!emailValid && email && (
        <p data-cy="error-email">Geçerli bir email giriniz</p>
      )}

      <label>Password</label>
      <input
        data-cy="input-password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {!passwordValid && password && (
        <p data-cy="error-password">
          Şifre en az 8 karakter, büyük harf ve rakam içermeli
        </p>
      )}

      <label>
        <input
          type="checkbox"
          data-cy="input-accept"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
        />{" "}
        Şartları kabul ediyorum
      </label>

      <button type="submit" data-cy="form-submit" disabled={!isFormValid}>
        Login
      </button>
    </form>
  );
}
