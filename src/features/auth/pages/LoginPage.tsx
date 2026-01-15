import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { loginUser, clearError } from "@/store/slices/auth.slice";
import { LoginForm } from "../components/LoginForm";
import { ROUTES } from "@/config";
import type { LoginRequest } from "@/api";

interface LocationState {
  from?: { pathname: string };
}

/**
 * Login page with authentication form
 */
function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  const [formError, setFormError] = useState<string | null>(null);

  const from =
    (location.state as LocationState)?.from?.pathname || ROUTES.DASHBOARD;

  const handleSubmit = async (data: LoginRequest) => {
    setFormError(null);
    dispatch(clearError());

    try {
      const result = await dispatch(loginUser(data)).unwrap();
      if (result) {
        navigate(from, { replace: true });
      }
    } catch (err) {
      setFormError(err as string);
    }
  };

  return (
    <LoginForm
      onSubmit={handleSubmit}
      isLoading={isLoading}
      error={formError || error}
    />
  );
}

export default LoginPage;
