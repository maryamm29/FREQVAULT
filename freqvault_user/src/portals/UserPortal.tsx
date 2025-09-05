import { Routes, Route } from "react-router-dom";
import UserSignup from "../pages/user/UserSignup";
import UserLogin from "../pages/user/UserLogin";
import UserAuth from "../pages/user/UserAuth";
import UserKeyGen from "../pages/user/UserKeyGen";
import UserFiles from "../pages/user/UserFiles";
import NotFound from "../pages/NotFound";

const UserPortal = () => {
  return (
    <Routes>
      <Route path="/" element={<UserLogin />} />
      <Route path="/signup" element={<UserSignup />} />
      <Route path="/login" element={<UserLogin />} />
      <Route path="/auth" element={<UserAuth />} />
      <Route path="/keygen" element={<UserKeyGen />} />
      <Route path="/files" element={<UserFiles />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default UserPortal;