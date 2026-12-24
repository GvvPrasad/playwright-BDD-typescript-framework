import { Locator } from "@playwright/test";

export class webelements {
  
    async enterValue(locator: Locator, value: string | number): Promise<void> {
    await locator.fill(String(value));
  }

  async selectRadioButton(locator: Locator): Promise<void> {
    await locator.click();
  }

  async selectCheckBox(locator: Locator): Promise<void> {
    await locator.click();
  }

  async dropDownHandle(
    locator: Locator,
    optiontype: string,
    value: string | number,
  ): Promise<void> {
    if (optiontype === "index") {
      await locator.selectOption({ index: Number(value) });
    } else if (optiontype === "label") {
      await locator.selectOption({ label: String(value) });
    } else {
      await locator.selectOption({ value: String(value) });
    }
  }
}
