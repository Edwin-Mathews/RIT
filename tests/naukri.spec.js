import { test } from '@playwright/test'
import LoginPage from "../pages/naukri.js"
test("Naukri Login", async ({ page }) => {

  let login = new LoginPage(page);

  await login.urlLaunch();
  await login.login("edwinmathews28@gmail.com", "8239")
});