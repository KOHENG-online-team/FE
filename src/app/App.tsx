import { RouterProvider } from "react-router-dom";
// index.ts로 import하면 lazy 로딩할 모임 화면 코드까지 메인 번들에 포함돼 파일을 직접 import
import { AppliedMeetupsProvider } from "../features/meetup/AppliedMeetupsContext";
import { AuthProvider } from "../shared/context/AuthContext";
import { router } from "./router";

function App() {
  return (
    <AuthProvider>
      <AppliedMeetupsProvider>
        <RouterProvider router={router} />
      </AppliedMeetupsProvider>
    </AuthProvider>
  );
}

export default App;
