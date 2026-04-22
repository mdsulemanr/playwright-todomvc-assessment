const { expect } = require('@playwright/test');
const { routes } = require('../test-data/routes');

class TodoPage {
  constructor(page) {
    this.page = page;

    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoCount = page.getByTestId('todo-count');
    this.todoItems = page.getByTestId('todo-item');
  }

  async goto() {
    await this.page.goto(routes.all);
    await this.page.evaluate(() => localStorage.clear());
    await this.page.reload();

    await expect(this.page).toHaveURL(routes.all);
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

  async assertItemsLeft(count) {
    const text = count === 1 ? 'item left' : 'items left';
    await expect(this.todoCount).toHaveText(`${count} ${text}`);
  }

  async assertTotalItems(count) {
    await expect(this.todoItems).toHaveCount(count);
  }

  async assertSelectedFilter(name, url) {
    await expect(this.page).toHaveURL(url);
    await expect(this.filterLink(name)).toHaveClass(/selected/);
  }
}

module.exports = { TodoPage };