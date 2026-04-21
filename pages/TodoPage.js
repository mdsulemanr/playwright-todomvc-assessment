const { expect } = require('@playwright/test');

class TodoPage {
  constructor(page) {
    this.page = page;

    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoCount = page.getByTestId('todo-count');
    this.todoItems = page.getByTestId('todo-item');
  }

  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc/#/');
    await this.page.evaluate(() => localStorage.clear());
    await this.page.reload();

    await expect(this.page).toHaveURL('https://demo.playwright.dev/todomvc/#/');
    await expect(this.newTodoInput).toBeVisible();
  }

  todoItem(itemText) {
    return this.page.getByTestId('todo-item').filter({ hasText: itemText });
  }

  todoToggle(itemText) {
    return this.todoItem(itemText).getByLabel('Toggle Todo');
  }

  filterLink(name) {
    return this.page.getByRole('link', { name });
  }

  async addTodo(itemText) {
    await this.newTodoInput.fill(itemText);
    await this.newTodoInput.press('Enter');

    await expect(this.newTodoInput).toHaveValue('');
    await expect(this.todoItem(itemText)).toBeVisible();
  }

  async toggleTodo(itemText) {
    await this.todoToggle(itemText).check();
    await expect(this.todoToggle(itemText)).toBeChecked();
  }

  async assertSelectedFilter(name, expectedUrl) {
    await expect(this.page).toHaveURL(expectedUrl);
    await expect(this.filterLink(name)).toHaveClass(/selected/);
  }
}

module.exports = { TodoPage };