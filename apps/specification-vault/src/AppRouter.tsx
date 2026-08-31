import { useLocation } from "react-router-dom";
import { SpecificationApp } from "./App";
import { TestCaseApp } from "./testcase-vault/App";

export function AppRouter() {
  const { pathname } = useLocation();
  const isTestCaseRoute = pathname === "/testcase" || pathname.startsWith("/testcase/");
  return isTestCaseRoute ? <TestCaseApp /> : <SpecificationApp />;
}
