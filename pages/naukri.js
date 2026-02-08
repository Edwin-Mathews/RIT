class Login_Page{

    constructor(page){

        this.page=page

        this.userNameInput = page.locator("input[placeholder='Enter your active Email ID / Username']")
        this.passwordInput = page.locator("//input[@placeholder='Enter your password']")
        this.loginBtn = page.locator("//button[@class='btn-primary loginButton']")
    }

    async urlLaunch(){
        await this.page.goto("https://www.naukri.com/")
    }

    async login(username,password){
        await this.userNameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.loginBtn.click()
    }
}
module.exports=Login_Page