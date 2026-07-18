import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Loader from "../../components/common/Loader";
import { useAuth } from "../../context/AuthContext";
import { ROLES } from "../../constants/roles";

export default function OAuthSuccess() {
  const { refreshUser, role } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    async function initialize() {
      await refreshUser();
    }

    initialize();
  }, []);

  useEffect(() => {
    if (!role) return;

    switch (role) {
      case ROLES.ADMIN:
        navigate("/admin/dashboard", { replace: true });
        break;

      case ROLES.FACULTY:
        navigate("/faculty/dashboard", { replace: true });
        break;

      default:
        navigate("/student/dashboard", { replace: true });
    }
  }, [role]);

  return (
    <Loader
      fullScreen
      text="Signing you in..."
    />
  );
}