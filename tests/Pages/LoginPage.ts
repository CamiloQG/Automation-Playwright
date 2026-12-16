import {type Locator, type Page} from '@playwright/test';

//Creacion de la clase loginPage, que contiene los elementos de la pagina de login y sus metodos
export class LoginPage {
//Declaro una propiedad de la clase para cada elemento de la pagina de login, y el constructor que recibe un objeto Page y asigna los elementos a las propiedades de la clase
  readonly page: Page;
  readonly textBoxUserName: Locator;
  readonly textBoxPassword: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

//El constructor de la clase recibe un objeto Page y asigna los elementos a las propiedades de la clase
  constructor(page: Page) {
    this.page = page;
    //Le pido a la pestaña que busque los elementos de la pagina de login y los asigna a las propiedades de la clase
    this.textBoxUserName = page.locator('[data-test="username"]');
    this.textBoxPassword = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');  
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async open() {
    await this.page.goto('');
  }
  

  //Hago el log in y utilizo la data almacenada en el archivo data.ts para hacer el log in con el usuario y contraseña correctos
  async login(username: string, password: string) {
    await this.textBoxUserName.fill(username);
    await this.textBoxPassword.fill(password);
    await this.loginButton.click();
  }
}
