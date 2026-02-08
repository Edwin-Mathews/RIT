const {chromium} = require('@playwright/test')
class Base_Page{
    constructor(page){
        this.page=page
    }

    //1 browser launch
    async browserLaunch(){
        this.browser=await chromium({headless : false})
        this.context=await this.browser.neContext()
        this.newPage=await this.context.newPage()
        return this.newPage
    }
    
    //2 url launch
    async urlLaunch(url){
        await this.page.goto(url)
    }

    //3 title
    async pageTitle(){
        const title = await this.page.title()
        console.log(title) 
    } 

    //4 url
    async pageUrl(){
        const current = await this.page.url()
        console.log(current)
    }

    //5 click
    async btnClick(locator){
        await this.page.locator(locator).click()
    }

    //6 fill
    async txtFill(locator,value){
        await this.page.locator(locator).fill(value)
    }

    //7 close
    async browserClose(){
        await this.page.close()
    }

    //8 is visible
    async isVisible(locator){
        const visible = await this.page.locator(locator).isVisible()
        console.log(visible)
    }

    //9 is enable
    async isEnable(locator){
        const enable = await this.page.locator(locator).isEnabled()
        console.log(enable)
    }

    //10 double click
    async doubleclick(locator){
        await this.page.locator(locator).dblClick()
    }

    //11 hover
    async hover(locator){
        await this.page.locator(locator).hover()
    }

    //12 mouse move
    async mouseMove(a,b){
        await this.page.mouse.move(a,b)
    }

    //13 mouse down
    async mouseDown(){
        await this.page.mouse.down()
    }

    //14 mouse up
    async mouseUp(){
        await this.page.mouse.up()
    }

    //15 mouse click
    async mouseClick(c,d){
        await this.page.mouse.click(c,d)
    }

    //16 mouse scroll
    async mouseScroll(e,f){
        await this.page.mouse.wheel(e,f)
    }

    //17 keyboard key up
    async keyUp(key){
        await this.page.keyboard.up(key)
    }

    //18 keyboard key down
    async keyDown(key){
        await this.page.keyboard.down(key)
    }

    //19 keyboard key press
    async keyPress(key){
        await this.page.keyboard.press(key)
    }

    //20 keyboard type text
    async keyboardTypeText(text){
        await this.page.keyboard.type(text)
    }

    //21 keyboard type
    async type(selector,text){
        await this.page.type(selector,text)
    }

    //22 keyboard fill
    async fill(selector,text){
        await this.page.fill(selector,text)
    }

    //21 keyboard press
    async press(selector,key){
        await this.page.press(selector,key)
    }

    //22 right click
    async rightClick(locator){
        await this.page.locator(locator).click({ button: 'right' })
    }

    //23 check
    async check(locator){
        await this.page.locator(locator).check();
    }

    //24 un check
    async unCheck(locator){
        await this.page.locator(locator).uncheck();
    }

    //25 select option
    async selectOption(locator, value){
        await this.page.locator(locator).selectOption(value);
    }

    //26 is hidden
    async hiddenvalue (locator){
        const hiddenname = await this.page.locator (locator).isHidden()
        console.log(hiddenname)
    }

    //27 is disabled
    async disabled(locator){
        const isdisable = await this.page.locator(locator).isDisabled()
        console.log(isdisable)
    }

    //28 is editable
    async edit (locator){
        const iseditable = await this.page.locator (locator).isEditable()
        console.log(iseditable)
    }

    //29 push
    async name (value){
        const push = await this.page.push(value)
        console.log(push)
    }

    //30 get by test id
    async getByTestId(testId) {
        await this.page.getByTestId(testId)
    }

    //31 get by test id first
    async getByTestIdFirst(testId){
        await this.page.getByTestId(testId).first()
    }

    //32 get by test id last
    async getByTestIdLast(testId){
        await this.page.getByTestId(testId).last()
    }

    //33 get by role
    async getByRole(role){
        await this.page.getByRole(role)
    }

    //34 get by text
    async getByText(text){
        await this.page.getByText(text)
    }

    //35 get by label
    async getByLabel(label){
        await this.page.getByLabel(label)
    }

    //36 get by placeholder
    async getByPlaceholder(placeholder){
        await this.page.getByPlaceholder(placeholder)
    }

    //37 forward
    async forward(){
        await this.page.goForward()
    }

    //38 inner text
    async intext(text){
        const innertxt= await this.page.innerText(text)
        console.log(innertxt);
    }

    //39 wait for selector
    async selector(locator, selector){
        await this.page.locator(locator).waitForSelector(selector)
    }

    //40 wait for load state
    async load(locator, selector){
        await this.page.locator(locator).waitForLoadState(selector)
    }
}

exports.module=Base_Page()