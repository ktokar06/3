export class BasePage {
  constructor(driver, pkg) {
    this.driver = driver;
    this.pkg = pkg;
  }

  byId(id) {
    return this.driver.$(`id=${this.pkg}:id/${id}`);
  }
}